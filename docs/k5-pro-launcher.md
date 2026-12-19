# K5 Pro Superwork · Keychron Launcher

2026년 12월 15일 · **K5 Pro ANSI RGB 108키** · USB `3434:0250` · Windows/Linux 독립형

**Win 위치에서 물리 Fn 또는 Space 홀드로 같은 3번 레이어를 연다.** Mac 위치에서는 첨부본의 0·1번 레이어를 쓴다. 이 버전은 물리 Fn과 미디어 기능을 유지한다. Kanata를 함께 실행하면 입력이 두 번 변환될 수 있다.

## 설치와 복원

**두 파일을 한 쌍으로 사용한다.** 키맵만 적용한 상태에서 Insert나 Fn+G를 누르면 기기에 기존에 저장돼 있던 M0이 실행된다. **매크로 저장 시 M1–M15가 모두 비워진다.** 기존 매크로가 필요하면 먼저 별도 백업을 확인한다.

| 순서 | [Keychron Launcher][launcher] 화면 | 파일과 기록 범위 |
| --- | --- | --- |
| 1 | **Keymap**에서 가져오기 | [k5-pro-superwork-keymap.json](../src/keychron-launcher/k5-pro-superwork-keymap.json) · 네 레이어 전체 |
| 2 | **Macro**에서 **M0** 선택 → 가져오기 → **저장** | [k5-pro-line-selection.json](../src/keychron-launcher/k5-pro-line-selection.json) · M0 줄 선택, 나머지 15칸 공란 |

1. 설정이 허용된 PC에서 Kanata와 다른 키보드 설정 도구를 종료한다. 키보드를 **Win / Cable**로 두고 USB 데이터 케이블로 연결한다. [공식 연결 안내](https://www.keychron.com/blogs/news/how-to-use-launcher-to-program-your-keyboard)에 따라 K5 Pro ANSI RGB를 선택한다.
2. **현재 Keymap과 Macro를 각각 내보내 저장소 밖에 비공개로 보관한다.** 모델·배열·ID, 4개 레이어와 16개 슬롯을 확인한다. 모델이 다르거나 Launcher가 파일을 거부하면 ID나 체크섬을 고쳐 강제 적용하지 않는다.
3. 위 표 순서대로 적용한다. [Keymap](https://www.keychron.com/blogs/news/how-to-remap-a-key-on-launcher)은 가져오기가 끝날 때까지 기다린다. [Macro](https://www.keychron.com/blogs/news/how-to-create-a-macro-on-launcher)는 M0의 Home → Shift+End와 빈 M1–M15를 확인하고, 반복 옵션이 보이면 끈 상태로 **저장**한다. 두 단계가 끝날 때까지 Insert, Fn+G와 변경 대상 키를 누르거나 케이블을 뽑지 않는다.
4. Launcher를 닫고 전원을 분리한 뒤 다시 연결한다. 새로 읽은 두 파일과 실제 동작을 [아래 순서](#재연결-후-검사)로 검사한다. 기록 도중 중단되거나 결과가 다르면 사용을 멈추고 **같은 기기에서 백업한 두 파일**을 각각 복원한 뒤 재확인한다.

표준 VIA의 [겸용](../src/keychron-k5-pro-ansi-rgb.layout.json)과 [Win 독립형](../src/keychron-k5-pro-ansi-rgb-win.layout.json)은 VIA의 Save + Load에서 사용한다. Launcher 파일과 포맷이 다르며 나중에 불러온 키맵이 앞선 설정을 덮어쓴다. 펌웨어 업데이트는 이 절차에 포함되지 않는다.

## Win 도면

![Launcher Base 2. 물리 Fn은 레이어 3을 열고 Insert는 줄 선택 M0을 실행한다.](../assets/k5-pro-launcher-base.svg)

![Launcher SpaceFn 3. 청록은 기기와 미디어 19자리, 삼각형은 Base 상속, 회색은 숫자패드의 마우스 11자리다.](../assets/k5-pro-launcher-spacefn.svg)

### 첨부 키맵에서 변경한 10자리

`20260712 superwork` 첨부 키맵을 기준으로 **Base 3칸과 SpaceFn 7칸**만 변경했다. 504칸 중 나머지 494칸은 첨부본과 같다. 행과 열은 0부터 센다.

| 레이어 | 물리 키 | 행, 열 | 첨부본 | 확정 기능 | 코드 |
| --- | --- | --- | --- | --- | --- |
| 2 | Print Screen | 0, 14 | M1 | Print Screen | `0x0046` |
| 2 | Scroll Lock | 0, 15 | M2 | Scroll Lock | `0x0047` |
| 2 | Pause | 0, 16 | M3 | Pause / Break | `0x0048` |
| 3 | Tab | 2, 0 | 상속 | Menu | `0x0065` |
| 3 | `\` | 2, 13 | 상속 | 백틱 | `0x0035` |
| 3 | N | 4, 7 | `=` | Ctrl+Shift+Tab · Negative Move Tab | `0x032B` |
| 3 | M | 4, 8 | `-` | Ctrl+Tab · Move Tab | `0x012B` |
| 3 | `/` | 4, 11 | Menu | 백슬래시 | `0x0031` |
| 3 | 왼쪽 Ctrl | 5, 0 | 상속 | Caps Lock | `0x0039` |
| 3 | 오른쪽 Ctrl | 5, 13 | Caps Lock | Scroll Lock | `0x0047` |

### 기기 기능 19자리

아래는 **Win 3번 레이어**에서 물리 키를 눌렀을 때의 동작이다. [K5 Pro 공장 키맵][stock]에서 F3·F4는 [Win+Tab과 Win+E][win]다. 이 파일은 첨부본의 [`KC_MY_COMPUTER`와 `KC_CALCULATOR`][codes]를 유지한다. 소비자 제어 키에 반응하는 앱과 화면 밝기 제어 지원은 운영체제와 장치에 따라 달라진다.

| 물리 키 | Win 공장 기본 | Launcher 확정본 | 코드 순서 |
| --- | --- | --- | --- |
| F1 / F2 | 화면 밝기 감소 / 증가 | 동일 | `00BE / 00BD` |
| **F3 / F4** | 작업 보기 / 파일 탐색기 | **내 컴퓨터 / 계산기** | `00B3 / 00B2` |
| F5 / F6 | 키보드 조명 어둡게 / 밝게 | 동일 | `7828 / 7827` |
| F7 / F8 / F9 | 이전 곡 / 재생·일시정지 / 다음 곡 | 동일 | `00AC / 00AE / 00AB` |
| F10 / F11 / F12 | 음소거 / 음량 감소 / 증가 | 동일 | `00A8 / 00AA / 00A9` |
| Print Screen / Scroll Lock / Pause | 상속 / 상속 / 조명 켜기·끄기 | Win 키 잠금 전환 / 조명 켜기·끄기 / 다음 효과 | `700B / 7820 / 7821` |
| 숫자패드 위 ○ / △ / □ / × | 상속 | BT 1 / 2 / 3 / 배터리 | `7E0B / 7E0C / 7E0D / 7E0E` |

- **기능키**는 Base의 F1–F12 또는 Fn과 숫자열 `1 2 3 4 5 6 7 8 9 0 - =`로 보낸다. Fn+Print Screen은 Windows 키를 비활성화하거나 복구한다. 화면 잠금 단축키와 구분한다.
- **블루투스**에서 ○·△·□는 짧게 눌러 연결 대상을 바꾼다. 길게 누르면 페어링으로 진입할 수 있다. 배터리 표시는 USB 전원이 없는 블루투스 모드에서 확인한다. [기기 처리 조건][bt]
- **Mac 0·1번**은 첨부본 그대로다. Mac Base의 F3/F4는 Mission Control/Launchpad이고 Fn과 함께 누르면 F3/F4를 보낸다. Mac Fn+N은 NKRO 전환, Fn+Q/A·W/S·E/D·R/F·T/G는 조명 효과·밝기·색상·채도·속도 조절이다. Win에서는 이 문자 자리를 Superwork에 사용한다.

## Kanata와의 차이

| 항목 | K5 Pro Kanata | 이번 Launcher 파일 |
| --- | --- | --- |
| 기능 레이어 | Space 홀드. 오른쪽 Win 옆은 Menu | Space 홀드 `LT(3,KC_SPC)` 또는 물리 Fn `MO(3)`. Menu는 Fn+Tab |
| 물리 Insert | 단독 줄 선택, 활성 수식키가 있으면 원래 Insert 전송 | **항상 M0**. Fn+Insert도 Base의 M0 상속 |
| 탭·홀드 | Space 홀드 150ms, 빠른 재누름을 새로 판정 | 펌웨어의 Layer-Tap, Space Cadet, Mod-Tap 판정. 공백 직후 빠른 홀드는 공백이 반복될 수 있음 |
| 음량 | Base의 M+쉼표, M+마침표, 쉼표+마침표 | Fn+F11, Fn+F12, Fn+F10 순서 |
| 숫자패드 마우스 | Kanata의 이동·휠 설정 | 같은 11자리에서 펌웨어의 속도·반복 설정 사용 |

- **Base의 왼쪽 Ctrl과 Caps Lock은 순수 Left Ctrl**이다. Ctrl 보조 레이어는 없다. Fn을 먼저 누른 뒤 Ctrl이 필요하면 물리 Caps Lock을 사용한다. Fn+Caps Lock+T는 Ctrl+Tab이다. 두 레이어 키는 각각 단독으로 사용한다.
- **줄 선택은 수식키를 놓고** Insert 또는 Fn+G로 실행한다. Ctrl을 누른 채 M0을 실행하면 Ctrl+Home과 Ctrl+Shift+End로 문서 전체가 선택될 수 있다. Shift도 선택 영역에 영향을 준다. 복사·붙여넣기는 **Fn+C/V** 또는 Base의 **△/□**, 원래 Insert는 **Fn+Y**를 사용한다. [기존 독립형의 주의점](k5-pro-shortcuts-2026-12-13.md#독립-via-사용-시-주의점)
- [Kanata](../src/kanata.kbd)의 기본 동작과 비교하면 **Base 107/108, SpaceFn 88/108**이 같은 위치다. 두 레이어에서 물리 Fn 한 자리, SpaceFn에서 추가로 기기 기능 19자리가 다르다. 단독 Insert를 줄 선택으로 집계했고, 수식키 조건·타이밍·앱 반응까지 같다는 의미는 없다.

## 재연결 후 검사

저장소 루트에서 Node.js 20 이상으로 실행한다. 첫 명령은 배포본을 검사한다. 두 번째 명령에는 **전원을 다시 연결한 뒤 Launcher에서 새로 내보낸 키맵과 매크로** 경로를 순서대로 넣는다. 검사는 오프라인에서 실행되며 키보드에 쓰거나 개인 파일 내용을 출력하지 않는다.

```powershell
node test/keychron-launcher.mjs
node test/keychron-launcher.mjs --verify "C:\Backup\after-keymap.json" "C:\Backup\after-macros.json"
```

두 번째 명령의 마지막 줄이 **PASS**인지 확인한다. 검사기는 ID·체크섬·504칸과 16개 슬롯의 이벤트를 비교한다. 기기가 다시 생성하는 표시명과 1ms 값의 숫자·문자열 차이는 허용한다. 매크로 반복 설정과 실제 타건은 아래에서 별도로 확인한다.

| 확인 환경 | 확인할 동작 |
| --- | --- |
| Win, Kanata 종료 | Base Print Screen·Scroll Lock·Pause를 키 검사기에서 확인한다. Caps Lock과 왼쪽 Ctrl이 각각 Ctrl로 즉시 동작하는지 확인한다. |
| 빈 편집기와 브라우저 탭 두 개 | 물리 Fn과 Space 홀드를 각각 사용해 Tab·백슬래시·슬래시·N/M·좌우 Ctrl 7자리를 위 표와 대조한다. 누른 키를 모두 놓고 일반 글자가 입력되는지 확인한다. |
| 여러 줄의 테스트 문서 | 수식키를 놓고 Insert와 Fn+G가 각각 한 번만 줄을 선택하는지, Fn+C/V·Y와 Fn+Caps Lock+T가 동작하는지 확인한다. |
| USB 및 블루투스 | F1–F12, Win 키 잠금, 조명, 숫자패드 마우스를 확인한다. 잠금은 다시 해제한다. 연결 전환과 배터리는 위 블루투스 조건에서 확인한다. Mac 위치도 원래 기능을 확인한 뒤 Win으로 돌아온다. |

## 검증 기록

- [오프라인 검사](../test/keychron-launcher.mjs)는 변경 10칸을 역으로 복원해 첨부 키맵 배열의 SHA-256과 대조한다. 기기별 원본 매크로 파일은 읽지 않는다. 키맵은 `id=875823696`, `version="1.0.0"`, 레이어마다 6×21칸 중 108키와 비장착 18칸이다. 이 버전 문자열은 파일 형식에 쓰이며 설치된 펌웨어 버전 판정에는 쓸 수 없다.
- [Keymap 가져오기][mapjs]의 `MD5`는 `JSON.stringify(keymap)`, [Macro 가져오기][macrojs]의 `md5`는 `JSON.stringify(macro) + "875823696"`의 소문자 MD5다. 파일 전체의 해시와 구분한다. M0의 키 누름·해제 6개와 1ms 지연 5개만 허용하며 배포본의 16개 이름은 모두 비워 두었다.
- **제작 시 별도 검사**에서 [공식 키 위치][matrix] 108개와 [VIA 12 키코드][via]를 대조했다. 당시 Launcher의 가져오기·저장 함수와 전송 코드(`main.90ad3005c22267e4.js`)를 모의 장치에서 실행해 504개 키 전송값, [레이어 상속][layers]을 적용한 432자리, 매크로 54바이트를 확인했다. M0은 Home 누름·해제 → 왼쪽 Shift 누름 → End 누름·해제 → Shift 해제 순서로 종료됐다. M1–M15에는 이벤트가 없었다. 모델 ID 오류, 체크섬 불일치, 매크로 공간 부족과 읽기 결과 변조도 검사했다.
- 전송 코드의 파일명은 배포마다 달라질 수 있다. 현재 파일은 [Launcher][launcher]의 페이지 소스에서 `main.*.js`를 참조하는 `script` 태그로 확인한다.
- **실물 확인은 남아 있다.** 이 결과는 [공개 펌웨어의 저장 방식][firmware]과 [매크로 해석 규칙][send]을 대조한 시뮬레이션이다. 이 키맵으로 실제 펌웨어 바이너리 실행, 기기 기록·전원 재연결, USB·블루투스 전송이나 앱별 출력까지 검증하지 않았다.

[stock]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/keymap.c#L52-L58
[win]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/k5_pro.c#L47-L52
[codes]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/keycodes.h#L269-L270
[bt]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/k5_pro.c#L130-L148
[matrix]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/info.json
[via]: https://github.com/the-via/app/blob/c176f892207ce8b7b4ea056ca3b2aa3f93f34004/src/utils/key-to-byte/v12.ts
[layers]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/action_layer.c
[firmware]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/via.c#L369-L420
[send]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/dynamic_keymap.c#L303
[mapjs]: https://launcher.keychron.com/147.8579ae25d72cd65b.js
[macrojs]: https://launcher.keychron.com/144.ff23c614c19d89bb.js
[launcher]: https://launcher.keychron.com/
