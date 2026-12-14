"""Exercise both hooks with fabricated values and a disposable file-only remote."""
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import zipfile

ROOT = Path(__file__).resolve().parents[1]
VIAL = json.dumps({"macro": [[], [["text", "private specimen"]]]})
LAUNCHER = json.dumps({"macro": [[], [[2, "A", "KC_A"], [3, "A", "KC_A"]]]})
CLEAN = json.dumps({"macro": [[["tap", "KC_HOME"]], [], []]})


class GuardTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.work = self.root / "work"
        self.work.mkdir()
        self.remote = self.root / "remote.git"
        self.env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
        self.env.update(GIT_ALLOW_PROTOCOL="file", GIT_CONFIG_GLOBAL=os.devnull,
                        GIT_CONFIG_NOSYSTEM="1")
        self.git("init", "-q", "-b", "main")
        self.git("init", "-q", "--bare", str(self.remote))
        self.git("config", "user.name", "Guard Test")
        self.git("config", "user.email", "guard@example.invalid")
        self.git("remote", "add", "origin", str(self.remote))
        self.install()
        self.write(".gitignore", (ROOT / ".gitignore").read_bytes())

    def install(self):
        subprocess.run([sys.executable, "-I", "-B", str(ROOT / "tools" / "guard.py"), "install"],
                       cwd=self.work, env=self.env, check=True, stdout=subprocess.DEVNULL)

    def git(self, *args, blocked=False):
        process = subprocess.run(["git", *args], cwd=self.work, env=self.env,
                                 stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if blocked:
            self.assertNotEqual(process.returncode, 0)
            self.assertIn(b"Blocked by my-kanata.", process.stderr)
            self.assertNotIn(b"private specimen", process.stderr)
        else:
            self.assertEqual(process.returncode, 0, process.stderr)
        return process.stdout

    def write(self, name, data):
        path = self.work / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data if isinstance(data, bytes) else data.encode())

    def test_staged_snapshot_and_renamed_exports(self):
        self.install()
        self.write("exports/macro (1).json", LAUNCHER)
        self.write("exports/MACRO.JSON", LAUNCHER)
        self.git("add", ".")
        self.assertEqual(self.git("ls-files"), b".gitignore\n")
        self.write("raw.vil", CLEAN)
        self.git("add", "raw.vil")
        self.git("commit", "-qm", "safe navigation")
        self.write("raw.vil", VIAL)
        self.git("add", "raw.vil")
        self.write("raw.vil", CLEAN)
        self.git("commit", "-qm", "staged backup", blocked=True)
        self.git("add", "raw.vil")
        self.git("add", "-f", "exports/MACRO.JSON")
        self.git("commit", "-qm", "forced addition", blocked=True)
        self.git("rm", "--cached", "-q", "exports/MACRO.JSON")
        archive = io.BytesIO()
        with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as out:
            out.writestr("copy.txt", VIAL)
        samples = {"vial": VIAL, "launcher": LAUNCHER, "via": json.dumps({"macros": ["private specimen"]}),
                   "utf16": VIAL.encode("utf-16"), "zip": archive.getvalue(),
                   "credential": "password" + "=private specimen"}
        for case, data in samples.items():
            with self.subTest(case=case):
                self.write("copy.bin", data)
                self.git("add", "copy.bin")
                self.git("commit", "-qm", "renamed", blocked=True)

    def test_local_match_and_safe_macro(self):
        sample = "example" + "string"
        events = [[2, c, "KC_" + c.upper()] for c in sample]
        self.write("assets/Keymap-K5 Pro example/macro.json", json.dumps({"macro": [events]}))
        self.write("public.json", json.dumps({"macro": [[[2, "Home", "KC_HOME"]]]}))
        self.git("add", ".")
        self.git("commit", "-qm", "safe navigation")
        self.write("notes.md", "Copy of " + sample)
        self.git("add", "notes.md")
        self.git("commit", "-qm", "copied macro value", blocked=True)

    def test_intermediate_commit_new_branch_tag_and_safe_push(self):
        self.write("board.vil", CLEAN)
        self.git("add", ".")
        self.git("commit", "-qm", "safe")
        self.git("push", "origin", "main")
        clean = self.git("rev-parse", "HEAD").strip()
        self.git("switch", "-qc", "other")
        self.write("board.vil", VIAL)
        self.git("add", "board.vil")
        self.git("commit", "-qm", "simulated historical leak", "--no-verify")
        self.write("board.vil", CLEAN)
        self.git("add", "board.vil")
        self.git("commit", "-qm", "clean tip")
        self.git("tag", "-a", "backup", "-m", "test")
        for update in ("other:main", "other", "refs/tags/backup"):
            self.git("push", "origin", update, blocked=True)
        self.assertEqual(self.git("ls-remote", "--refs", "origin").strip(), clean + b"\trefs/heads/main")
        self.git("switch", "-q", "main")
        self.git("commit", "--allow-empty", "-qm", "safe update")
        self.git("push", "origin", "main")


if __name__ == "__main__":
    unittest.main()
