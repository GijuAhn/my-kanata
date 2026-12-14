"""Run 'python tools/guard.py install' once per clone (Python 3.9+).

The local pre-commit and pre-push hooks inspect Git objects, not working
files. Keep private exports under assets/private/ and publish only sanitized
maps. Never print content, file names or the user's macro values.
"""
import io
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import zipfile

# All objects reachable from this sanitized revision were audited. Do not trust
# arbitrary tracking branches or the previous remote tip as a safe baseline.
AUDITED = "8885257240392c25068b37741bb191fb2298a2de"
LIMIT = 128 * 1024 * 1024
BLOCK = "Blocked by my-kanata. "
os.environ["GIT_NO_REPLACE_OBJECTS"] = "1"


def git(*args, data=None):
    return subprocess.run(["git", *args], input=data, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, check=True).stdout


def refuse(reason):
    raise SystemExit(BLOCK + reason)


def local_values():
    # Optional extra coverage for plain text copied from an ignored local
    # Launcher backup. Never save the input or its fingerprints in the repo.
    for path in Path("assets").glob("Keymap-K5 Pro*/macro.json"):
        if path.is_symlink() or path.parent.is_symlink() or not path.is_file():
            continue
        slots = json.loads(path.read_bytes()).get("macro", [])
        for slot in slots:
            keys = "".join(event[1][:1] for event in slot if event[0] == 2)
            if len(keys) >= 8:
                yield keys.lower()
                yield from re.findall(r"\w{8,}", keys.lower())


def check_name(name, values):
    name = name.lower()
    if any(key in name for key in values):
        refuse("File name matches a private macro value.")
    if (name == "private" or name.startswith("macro") and name.endswith(".json")
            or name.endswith((".p12", ".pfx")) or name == ".env"
            or name.startswith(".env.") and name != ".env.example"):
        refuse("Private export or credential file. Keep it outside version control.")


# Shared maps use editing/navigation keys. Plain text and recorded typing are
# private, including Vial text actions, VIA strings and Launcher key events.
PRINTABLE = re.compile(r"\bKC_(?:[A-Z0-9]|P[0-9]|KP_?[0-9]|COMM|DOT|MINS|EQL|SLSH|SCLN|QUOT|GRV|BSLS|LBRC|RBRC)\b", re.I)
VIA_ACTIONS = re.compile(r"(?:\{[+\-]?(?:KC_\w+(?:,\s*KC_\w+)*|\d+)\})*")
SECRETS = re.compile(
    r"-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|"
    r"\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|AKIA[A-Z0-9]{16}|"
    r"sk-(?:proj-)?[\w-]{32,})\b|"
    r"""(?i:["']?(?:사번|행번|직원번호|사원번호|비밀번호|비번|employee[_ -]?id|password|passwd|api[_-]?key|access[_-]?token)["']?[ \t]*[:=][ \t]*["']?[\w!@#$%+./-]{6,})"""
)


def check_json(value):
    if isinstance(value, dict):
        for key, child in value.items():
            if key.lower() in ("macro", "macros") and isinstance(child, list):
                for slot in child:
                    if not slot:
                        continue
                    if isinstance(slot, str):
                        unsafe = not VIA_ACTIONS.fullmatch(slot) or PRINTABLE.search(slot)
                    else:
                        unsafe = PRINTABLE.search(str(slot)) or any(
                            action and action[0] in ("text", 1) for action in slot)
                    if unsafe:
                        refuse("Keyboard macro contains text or printable key events.")
            check_json(child)
    elif isinstance(value, list):
        for item in value:
            check_json(item)


def check_content(data, values, budget, depth=0):
    if data.startswith((b"PK\x03\x04", b"PK\x05\x06")):
        if depth >= 3:
            refuse("Archive nesting exceeds the inspection limit.")
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            for item in archive.infolist():
                for part in Path(item.filename).parts:
                    check_name(part, values)
                budget[0] -= item.file_size
                if budget[0] < 0 or item.flag_bits & 1:
                    refuse("Archive cannot be inspected safely.")
                check_content(archive.read(item), values, budget, depth + 1)
        return
    if data.startswith((b"\xff\xfe", b"\xfe\xff")):
        text = data.decode("utf-16")
    else:
        if b"\0" in data[:8192]:
            lowered = data.lower()
            if any(key.encode() in lowered for key in values):
                refuse("Content matches a private keyboard macro.")
            return
        text = data.decode("utf-8-sig", errors="replace")
    lowered = text.lower()
    if SECRETS.search(text) or any(key in lowered for key in values):
        refuse("Possible personal identifier, credential or private macro value.")
    if text.lstrip().startswith(("{", "[")):
        try:
            parsed = json.loads(text)
        except json.JSONDecodeError:
            if re.search(r'"macros?"\s*:', text, re.I):
                refuse("Cannot safely parse a keyboard macro export.")
        else:
            check_json(parsed)


def objects(roots):
    return set(git("rev-list", "--objects", "--no-object-names", "--stdin",
                   data=b"\n".join(roots) + b"\n").splitlines())


def inspect(roots):
    if not roots:
        return
    if git("rev-parse", "--is-shallow-repository").strip() == b"true":
        refuse("Full history is required to verify the push.")
    pending = objects(roots)
    if subprocess.run(["git", "cat-file", "-e", AUDITED + "^{commit}"],
                      stderr=subprocess.DEVNULL).returncode == 0:
        pending -= objects([AUDITED.encode()])
    values = set(local_values())
    with subprocess.Popen(["git", "cat-file", "--batch"], stdin=subprocess.PIPE,
                          stdout=subprocess.PIPE, stderr=subprocess.DEVNULL) as batch:
        try:
            for oid in pending:
                batch.stdin.write(oid + b"\n")
                batch.stdin.flush()
                actual, kind, size = batch.stdout.readline().split()
                if actual != oid or int(size) > LIMIT:
                    refuse("Cannot inspect this Git object safely.")
                data = batch.stdout.read(int(size))
                if len(data) != int(size) or batch.stdout.read(1) != b"\n":
                    refuse("Incomplete Git object.")
                if kind == b"tree":
                    # Each tree entry contains mode, name, NUL, and binary ID.
                    offset = 0
                    while offset < len(data):
                        end = data.index(b"\0", offset)
                        name = data[offset:end].split(b" ", 1)[1]
                        check_name(os.fsdecode(name), values)
                        offset = end + 1 + len(oid) // 2
                else:
                    check_content(data, values, [LIMIT])
        finally:
            batch.stdin.close()
        if batch.wait():
            refuse("Git object inspection failed.")


def install():
    # Install independent copies so switching branches cannot silently remove
    # the guard or run a different script taken from a checkout.
    path = Path(os.fsdecode(git("rev-parse", "--git-path", "hooks").strip())).resolve()
    common = Path(os.fsdecode(git("rev-parse", "--git-common-dir").strip())).resolve()
    if path != common / "hooks":
        refuse("Custom hooks path detected. Preserve existing hooks.")
    path.mkdir(exist_ok=True)
    runner = shlex.quote(Path(sys.executable).as_posix())
    files = {"my-kanata-guard.py": Path(__file__).read_bytes()}
    for event in ("pre-commit", "pre-push"):
        files[event] = (f'#!/bin/sh\n# my-kanata private macro guard\n'
                        f'exec {runner} -I -B "$(dirname "$0")/my-kanata-guard.py" {event}\n').encode()
    for name, data in files.items():
        target = path / name
        if target.is_symlink() or (target.exists() and target.read_bytes() != data):
            refuse("Existing hook detected. No hooks were overwritten.")
    for name, data in files.items():
        target = path / name
        if not target.exists():
            with target.open("xb") as out:
                out.write(data)
        target.chmod(0o755)
    print("Installed my-kanata pre-commit and pre-push guards in this clone.")


def main(mode):
    if mode == "install":
        install()
    elif mode == "pre-commit":
        inspect([git("write-tree").strip()])
    elif mode == "pre-push":
        # Include new branches, annotated tags and every intermediate commit.
        roots = []
        for line in sys.stdin.buffer:
            _, local, _, _ = line.split()
            if local.strip(b"0"):
                roots.append(local)
        inspect(roots)
    else:
        refuse("Expected install, pre-commit or pre-push.")


if __name__ == "__main__":
    try:
        main(sys.argv[1])
    except Exception:
        refuse("Could not complete the privacy check. No data was sent.")
