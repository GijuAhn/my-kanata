# K5 Pro의 탭 전환과 왼손 단축키 점검

2026년 12월 13일 · 12월 14일 VIA 갱신 · 12월 15일 Launcher 추가 · Keychron K5 Pro ANSI 108키 · Kanata 1.12.0 · Windows / Linux

[Kanata와 독립 VIA 설계 비교](#kanata와-독립-via-요약) · [VIA 파일 선택](#via-파일-선택) · [Launcher 설치와 도면](k5-pro-launcher.md) · [검증 기록](#검증-기록)

**왼손으로만 작업할 때 가장 먼저 점검할 조합은 Ctrl+Shift+백틱이다.** VS Code의 새 터미널과 Excel의 일반 서식에 쓰인다. 이전 Ctrl+Shift+Tab보다 왼쪽 가장자리를 한 줄 더 거슬러 올라간다. 두 손이 자유로우면 오른쪽 Ctrl·Alt 홀드로 수식키를 넘길 수 있다. 이번에는 이들 단축키의 위치를 바꾸지 않았다.

## 확정한 세 자리

두 구현 모두 SpaceFn+N/M과 단독 Insert의 기능이 같다. 아래 표의 **수식키 + 물리 Insert** 동작은 Kanata에만 적용된다.

| 물리 입력 | Kanata에서 보내는 키 | 사용 예 |
| --- | --- | --- |
| SpaceFn + N | **Negative Move Tab** · Ctrl+Shift+Tab | Chrome 이전 탭, IDE 전환기의 역방향 |
| SpaceFn + M | **Move Tab** · Ctrl+Tab | Chrome 다음 탭, VS Code에서 직전 편집기로 복귀 |
| Insert 단독 | Home을 누르고 뗀 뒤 Shift+End | 편집기가 정하는 Home 위치부터 줄 끝까지 선택 |
| 수식키 + Insert | 활성 수식키를 유지한 Insert | Ctrl+Insert 복사, Shift+Insert 붙여넣기 |

[Base 도면](../assets/superwork-base.svg) · [SpaceFn 도면](../assets/superwork-spacefn.svg) · [실행 설정](../src/kanata.kbd)

- N과 M은 탭을 전환하는 단축키를 보낸다. [Chrome](https://support.google.com/chrome/answer/157179?hl=ko)은 기본적으로 탭 순서, [VS Code](https://code.visualstudio.com/docs/editing/getting-started/userinterface)는 편집기 사용 이력을 따른다. **Move Tab은 탭 전환을 기억하는 이름**이다. 열린 탭의 배치 순서는 그대로다.
- SpaceFn만 잡고 N/M을 각각 눌렀다 떼면 매번 Ctrl도 해제된다. 물리 Caps Lock까지 잡으면 Ctrl을 계속 누른 채 N/M으로 전환기 안에서 앞뒤로 이동할 수 있다. 둘 중 어느 키를 먼저 잡아도 된다. T는 Tab이므로 같은 자세로 Ctrl+Tab이 된다.
- 물리 Caps Lock과 SpaceFn을 잡고 U/O를 누르면 Ctrl+PgUp/PgDn이 된다. K5에서는 SpaceFn을 놓고 오른쪽 Ctrl을 홀드한 뒤 물리 PgUp/PgDn으로도 입력할 수 있다. [Excel](https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel)에서 N/M은 통합 문서 창, Ctrl+PgUp/PgDn은 시트를 바꾼다.
- K5 Pro에서 등호와 빼기는 Base 숫자열에서 입력한다. Shift를 더하면 더하기와 밑줄이다. 기존 M·쉼표·마침표의 음량 콤보는 Kanata의 Base에만 남는다. [Silakka54](silakka54-superwork.md#sign과-spacefn)도 SpaceFn+N/M으로 탭을 전환하며, S를 홀드한 Sign에서는 F로 `-`, V로 `_`, 물리 8로 `+`, O로 `=`를 입력한다.
- [Kanata의 fork](https://jtroo.github.io/config-1.12.0.html#fork)는 물리 Insert 위치에만 적용한다. Ctrl·Shift·Alt·Win 중 하나가 이미 활성 상태면 원래 조합을 보낸다. SpaceFn+Y는 Insert, C/V와 F14/F15는 복사·붙여넣기를 그대로 보낸다.
- **SpaceFn+G로 줄을 선택하기 전에는 Ctrl을 놓는다.** G의 기존 매크로는 Ctrl이 내려가 있으면 Ctrl+Home과 Ctrl+Shift+End를 보낸다. 편집기에서 문서 전체가 선택될 수 있다. 들여쓰기나 자동 줄바꿈에 따른 Home의 도착점도 앱마다 다르다.

## 왼손 운지의 비교 기준

오른손이 마우스에 있을 때의 **물리 Caps Lock + 왼쪽 Shift + Tab**을 기준으로 삼았다. Caps Lock은 Ctrl이며 사용자는 이 세 키를 왼손으로 동시에 잡을 때 손목을 크게 돌려야 한다고 설명했다. 새 N 경로의 효과와 구분하기 위해 수정 전 자세를 기준으로 고정했다.

평소 왼엄지로 SpaceFn을 누르고 왼새끼로 Caps Lock을 잡는 조건을 적용했다. 같은 세로줄에 세 손가락이 몰리는지, 수식키를 유지하며 검지가 얼마나 멀리 가는지, 왼손만으로 쓸 수 있는 대안이 있는지 순서대로 살폈다. 오른손을 쓸 수 있을 때의 대안은 따로 적었다.

조사 범위를 정하기 위해 VS Code의 [Windows](https://github.com/microsoft/vscode-docs/blob/4a7b499a600f8cce47dc8703749005c84cf3d8f6/build/keybindings/doc.keybindings.win.json)와 [Linux](https://github.com/microsoft/vscode-docs/blob/4a7b499a600f8cce47dc8703749005c84cf3d8f6/build/keybindings/doc.keybindings.linux.json) 기본 키 목록에서 단일 단계 Ctrl+Shift 조합을 추렸다. 대상은 영문자·숫자·백틱·Tab·Space·Esc·F키로 한정했다. 같은 키에 걸린 여러 명령을 합치면 Windows 36개, Linux 35개다. 이 중 왼손 구역을 QWERT·ASDFG·ZXCVB, 숫자 1–5, 백틱·Tab·Space·Esc와 F1–F5로 잡으면 두 환경을 합쳐 **23개**가 남는다. 이 중 23개 모두 물리 Caps Lock + 왼쪽 Shift와 오른쪽 수식키 홀드 두 순서에서 목표 키가 출력됐다. 아래는 이 조합들 중 대표 작업과 Windows·Excel·IntelliJ의 추가 사례다.

| 기준 대비 | 단축키와 대표 작업 | 판단 근거와 대안 |
| --- | --- | --- |
| **더 심각** | Ctrl+Shift+백틱 · VS Code 새 터미널, Excel 일반 서식 | Tab 위의 백틱까지 세 손가락이 왼쪽 끝에 몰린다. Shift에서 목표 키까지 1.76u → 2.65u. 오른쪽 수식키 두 개를 홀드하고 왼손으로 백틱을 누른다. |
| **더 심각** | Ctrl+Shift+F5 · VS Code 디버깅 재시작 | 왼쪽 Shift에서 F5까지 6.88u다. 숫자열 5로 줄여도 Caps·Shift·SpaceFn·5 네 키를 한 손으로 잡는다. 두 손일 때는 오른쪽 수식키 홀드와 물리 F5가 간단하다. |
| **더 심각한 작업별 사례** | Ctrl+Alt+Shift+T · IntelliJ IDEA의 Refactor This | 왼쪽에 Ctrl·Shift·Alt를 모으고 검지를 T로 뻗어야 한다. 오른손이 Ctrl·Shift를 맡으면 왼손은 Alt와 T만 누르면 된다. 리팩터링을 자주 하는 경우에 해당한다. |
| **비슷한 부담** | Ctrl+Shift+T · 닫은 브라우저 탭과 VS Code 편집기 복원, IntelliJ 테스트 이동 | 세로로 몰리지는 않지만 Caps와 Shift를 고정한 채 T까지 검지를 뻗는다. Caps에서 T까지 5.20u다. 두 손으로는 Caps + 오른쪽 Shift + T가 된다. 이때 SpaceFn을 누르면 T가 Tab으로 바뀐다. |
| **비슷한 부담** | Ctrl+Shift+B · [Visual Studio 솔루션 빌드](https://learn.microsoft.com/en-us/visualstudio/ide/default-keyboard-shortcuts-in-visual-studio?view=visualstudio), VS Code 빌드 | B를 왼손으로 누르면 Caps에서 5.94u 떨어진 아랫줄까지 검지를 뻗는다. B를 오른손으로 누르는 습관이라면 부담은 낮아진다. |
| **비슷한 부담** | Ctrl+Shift+1 · Excel 숫자 서식, Ctrl+Shift+A · IntelliJ 작업 검색 | 1은 Shift에서 2.61u 떨어져 있지만 백틱보다 오른쪽에 있다. 평소 A를 담당하는 왼약지로 이미 Shift를 잡으면 A에는 다른 손가락이 필요하다. |
| **양호** | Ctrl+Shift+S · VS Code 다른 이름으로 저장, Ctrl+Shift+R · Chrome 캐시 무시 새로고침 | 세 번째 손가락을 S 또는 R에 놓을 공간이 있다. 왼쪽 Shift에서 각각 2.29u, 4.24u 떨어져 있고 Ctrl+Shift+Tab의 세로 정렬을 피한다. |
| **양호** | Ctrl+Shift+F · 프로젝트 검색, Ctrl+Shift+V · Google Docs 서식 없이 붙여넣기 | F는 검지 기준점이고 V는 F에서 0.99u다. 두 수식키를 왼손에 고정하는 부담은 남지만 세 번째 손가락을 바깥쪽으로 꺾을 이유가 적다. |
| **양호, 시간 조건 있음** | Ctrl+Shift+Space · VS Code 매개변수 힌트, Excel 영역 선택 | 왼엄지로 Space를 짧게 탭한다. 24ms 예시는 Space가 나왔고, 185ms 홀드 예시는 SpaceFn이 열려 Space가 나가지 않았다. |
| **양호, 대체 경로 있음** | Ctrl+Shift+Esc · Windows 작업 관리자 | 직접 누르면 Shift에서 Esc까지 3.63u다. 기존 SpaceFn+Esc가 세 키를 두 키로 줄이므로 추가 배치의 실익이 작다. |
| **양호, 대체 경로 있음** | Ctrl+Shift+←/→ · 단어 선택 | 오른엄지로 SpaceFn을 잡고 오른쪽 Shift와 쉼표·마침표로 선택할 수 있다. 이 경로를 유지했다. |
| **양호, 대체 경로 있음** | Ctrl+Shift+Tab · 이전 탭 | K5의 새 SpaceFn+N으로 왼쪽 수식키를 잡을 필요가 없어졌다. Ctrl+Tab은 SpaceFn+M이다. |

일반 Ctrl+C/V/S/Z와 Alt+Tab에는 왼쪽 수식키가 하나만 필요하다. Ctrl+Shift+P는 P를 오른손으로 누르는 두 손 작업에서 부담이 분산되고 VS Code에서는 F1도 명령 팔레트를 연다. 오른손이 마우스에 고정된 상황과 양손이 문자 영역에 놓인 상황을 구별했다.

**두 손을 쓸 때의 공통 해법.** Kanata의 Base에서 오른쪽 Alt는 홀드하면 왼쪽 Shift, 오른쪽 Ctrl은 홀드하면 왼쪽 Ctrl이다. 두 키의 판정 기준은 각 150ms다. 두 번째 키까지 누른 뒤 185ms 기다린 시험에서 누름 순서에 관계없이 백틱·1·5·T·A·F5에 Ctrl과 Shift가 함께 적용됐다. 30ms 만에 T를 누르고 두 키도 바로 놓은 시험에서는 오른쪽 Alt·Ctrl 탭으로 판정됐다. 두 키는 도면상 3.75u 떨어져 있다. 이 자세가 손에 맞는지는 실물 확인이 필요하다. SpaceFn부터 열면 물리 오른쪽 Ctrl은 Scroll Lock이다.

**평가의 한계.** 거리는 [K5 Base SVG](../assets/superwork-base.svg)의 키 사각형 중심 사이 직선거리를 J와 K의 중심 간격 64로 나눈 값이다. 손목 회전각·관절 부담·개인별 빈도를 측정한 값은 아니다. 거리가 짧아도 같은 손가락이 맡는 세 자리를 동시에 눌러야 한다면 불편할 수 있다. 특정 앱의 명령을 반복 사용하는 직무를 가정했고, 단축키 전반에 대한 사용 빈도 순위를 부여하지 않았다.

기본 단축키는 [VS Code Windows](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.win.json)와 [Linux](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.linux.json), [IntelliJ IDEA](https://www.jetbrains.com/help/idea/reference-keymap-win-default.html), [Excel](https://support.microsoft.com/en-us/accessibility/excel/keyboard-shortcuts-in-excel), [Chrome](https://support.google.com/chrome/answer/157179?hl=ko), [Google Docs](https://support.google.com/docs/answer/179738?hl=en), [Word](https://support.microsoft.com/en-us/accessibility/word/keyboard-shortcuts-in-word), [Windows](https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows)에서 확인했다.

## VIA 파일 선택

**Keychron Launcher를 쓰는 경우** [전용 키맵과 M0](k5-pro-launcher.md)을 각각 가져온다. Win의 Base 2에서 Space 홀드와 물리 Fn이 모두 3번을 연다. Fn+F3/F4는 내 컴퓨터·계산기, Fn+F10/F11/F12는 음소거·음량 감소·증가다. 물리 Insert의 M0 제약과 C/V/Y 대안은 표준 VIA와 같다. 아래 파일과 비교표는 **표준 VIA Save + Load** 기준이다.

두 파일은 K5 Pro ANSI RGB용이다. 가져오면 레이어 슬롯 4개와 매크로 슬롯 16개를 덮어쓰므로 현재 설정을 먼저 백업한다. 물리 스위치는 [기본 레이어 0 또는 2를 선택](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/k5_pro.c#L65-L74)한다.

| 파일 | Mac 위치 | Win/Linux 위치 | 빈 슬롯 |
| --- | --- | --- | --- |
| [기본 겸용](../src/keychron-k5-pro-ansi-rgb.layout.json) | 독립형 Base 0, SpaceFn 1 | **Kanata용** 2번에서 원래 코드 108개 전송 | 3번 |
| [Win 독립형](../src/keychron-k5-pro-ansi-rgb-win.layout.json) | 독립형 Base 0, SpaceFn 3 | **독립형 Base 2, SpaceFn 3** | 1번 |

**표준 VIA로 Windows/Linux 독립형을 구성하려면 Win 독립형 파일과 Win 스위치를 사용한다.** VIA 사용이 허용된 PC에서 키맵과 매크로를 [키보드의 비휘발성 메모리](https://docs.qmk.fm/faq_keymap)에 저장한다. VIA와 Kanata를 종료한 뒤 키보드를 다시 연결해 메모장 등에서 단독 동작을 확인한다. 기존 펌웨어에 설정을 기록하는 작업이므로 별도 펌웨어를 설치할 필요가 없다. 이미 겸용 파일을 사용하는 경우 Mac 위치에서도 같은 독립형 기능을 쓸 수 있다.

### Kanata와 독립 VIA 요약

**두 구현 모두 Base 위에 기능 레이어는 SpaceFn 하나만 둔다.** Base의 물리 Caps Lock과 왼쪽 Ctrl은 모두 순수 Left Ctrl이다. SpaceFn을 먼저 열면 Caps Lock 자리는 Ctrl을 유지하고 물리 왼쪽 Ctrl은 Caps Lock으로 바뀐다. 두 환경에서 같은 운지를 쓰려면 Ctrl 조합에 물리 Caps Lock을 사용한다.

| 구분 | K5 Pro Kanata | K5 Pro 독립 VIA |
| --- | --- | --- |
| 실행 위치 | PC의 Kanata가 원본 키코드를 변환 | 키보드에 저장한 키맵과 매크로로 동작 |
| 물리 Insert | 단독 줄 선택. `fork`가 활성 Ctrl·Shift·Alt·Win을 감지하면 Insert 전송 | **수식키와 관계없이 줄 선택 매크로 M0 실행** |
| 왼쪽 Ctrl 또는 Caps Lock + Insert | `Ctrl+Insert` 전송 | 문서 전체가 선택될 수 있음. 복사는 **SpaceFn+C 또는 F14** |
| Shift + Insert | `Shift+Insert` 전송 | 선택 영역이 바뀔 수 있음. 붙여넣기는 **SpaceFn+V 또는 F15** |
| Space 홀드 | 150ms. 공백 직후에도 새로 판정 | 펌웨어가 판정. 기존 v1.02 재생에서는 200ms, 빠른 재누름은 공백이 될 수 있음 |
| 양쪽 Shift / 오른쪽 Alt·Ctrl | Shift는 다른 키를 누르면 홀드로 판정. 오른쪽 Alt·Ctrl은 탭·홀드 | Shift는 Space Cadet, 오른쪽 Alt·Ctrl은 Mod-Tap |
| 음량 감소 / 증가 / 음소거 | Base의 M+쉼표 / M+마침표 / 쉼표+마침표 | SpaceFn과 물리 Print Screen / Scroll Lock / Pause |
| SpaceFn의 물리 F1–F12 / F13–F16 | Base의 기능키 / 편집키 상속 | 조명·NKRO / 블루투스·배터리 제어 |
| 숫자패드 마우스 | 설정 파일에서 이동 가속과 휠 반복 조정 | 같은 11자리에서 펌웨어의 마우스 설정 적용 |

**공통 입력**으로 SpaceFn+N/M은 이전·다음 탭 전환, SpaceFn+G는 줄 선택, SpaceFn+Y는 원래 Insert다. SpaceFn+C/V와 Base의 F14/F15는 물리 Insert를 거치지 않고 각각 `Ctrl+Insert`와 `Shift+Insert`를 직접 보낸다.

[단독 기능으로 대조](layout-audit-v1.12.0.md#k5용-via-파일)하면 Base는 108/108자리, SpaceFn은 89/108자리가 같다. 차이 19자리는 물리 F열 12개, 숫자패드 위 4개, 음량 조작 3개다. 이 수치는 수식키 조합과 입력 타이밍을 제외한다.

### 독립 VIA 사용 시 주의점

독립형에서는 Kanata를 끈다. 세 독립형 경로의 Base에서 물리 Caps Lock과 왼쪽 Ctrl은 [`KC_LCTL`](https://docs.qmk.fm/keycodes_basic)을 직접 보낸다. 두 키에 탭·홀드 판정이나 레이어 전환이 없다. 물리 Insert에는 각 Base가 직접 `MACRO(0)`을 지정하고 SpaceFn은 이를 상속한다. **겸용 파일의 Win 위치**는 Kanata 입력용이므로 원래 Caps Lock과 Insert 코드를 보낸다.

**숫자패드 위의 △와 □**는 Base에서 각각 F14 자리의 복사, F15 자리의 붙여넣기다. SpaceFn을 놓고 사용한다. SpaceFn을 계속 잡고 있을 때는 C/V로 복사·붙여넣기한다.

| 목적 | 권장 입력 | 피해야 할 입력과 이유 |
| --- | --- | --- |
| 한 줄 선택 | 수식키를 모두 뗀 뒤 Insert 또는 SpaceFn+G | Ctrl을 잡고 M0을 실행하면 Ctrl+Home과 Ctrl+Shift+End가 전송돼 문서 전체가 선택될 수 있다. |
| 복사 | 수식키를 뗀 뒤 **SpaceFn+C 또는 F14** | 왼쪽 Ctrl, Caps Lock, 오른쪽 Ctrl 홀드 중 어느 경로로 Ctrl을 잡아도 물리 Insert는 M0을 실행한다. |
| 붙여넣기 | 수식키를 뗀 뒤 **SpaceFn+V 또는 F15** | 물리 Shift+Insert는 Shift+Home, Shift+End를 보낸다. Shift를 빠르게 떼면 문자까지 입력돼 선택 영역을 덮어쓸 수 있다. |
| 원래 Insert 조합 | SpaceFn+Y에 필요한 수식키 추가 | Alt·Win을 잡아도 물리 Insert는 M0을 실행한다. 오른쪽 Alt 홀드는 왼쪽 Shift다. |
| Ctrl과 SpaceFn 함께 쓰기 | 물리 Caps Lock을 잡고 SpaceFn+T로 Ctrl+Tab, U/O로 Ctrl+PgUp/PgDn | SpaceFn부터 연 뒤 물리 왼쪽 Ctrl을 누르면 Caps Lock이 전환된다. |

**Base에서 왼쪽 Ctrl과 Caps Lock은 하나만 잡는다.** 같은 Left Ctrl 상태를 공유하므로 두 키를 겹쳐 잡고 한쪽만 놓으면 Ctrl이 풀릴 수 있다. [Keychron의 수식키 등록·해제](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/action.c#L934-L993) · [수식키 상태 관리](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/action_util.c#L361-L372)

**이전 설정의 v1.02 펌웨어 재생 기록**을 아래에 남긴다. Shift와 Space의 키 배정은 유지했다. Caps Lock이 포함된 시간 측정은 Ctrl 보조 레이어를 제거하기 전의 결과다.

- **Shift를 오래 잡아도 물리 Insert로 붙여넣을 수 없다.** Shift를 누르고 15ms 간격으로 Insert 누름 → Insert 해제 → Shift 해제를 재생했다. M0 뒤에 왼쪽 Shift는 숫자 9, 오른쪽 Shift는 Shift+0(미국식 배열에서 닫는 괄호)이 추가됐다. Shift를 먼저 200ms 넘게 잡은 경우에도 줄 선택 매크로는 실행됐다. M0이 누른 왼쪽 Shift를 해제하므로 왼쪽 Shift를 계속 잡아도 뒤따르는 글자에 Shift가 빠질 수 있다. [VIA 매크로 처리](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/via.c#L178-L188) · [Space Cadet 처리 순서](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/quantum.c#L317-L368)
- **공백 직후에는 잠시 간격을 두고 SpaceFn을 연다.** Space를 누른 시각을 0ms로 두고 Caps Lock을 30–130ms, T를 85–115ms에 눌렀다. Space를 160·199ms에 놓으면 공백과 Ctrl+T, 200·220ms에 놓으면 Ctrl+Tab이었다. 별도로 공백 탭을 끝낸 뒤 40·80·160ms 만에 Space를 다시 누르고 230ms 후 T를 치면 추가 공백과 T가 나왔다. 재누름 간격 210ms에서는 Tab이 나왔다. 펌웨어 버전마다 달라질 수 있다.

## 검증 기록

### 12월 15일 Keychron Launcher

[전용 검사](../test/keychron-launcher.mjs)로 첨부 키맵의 504칸 중 Base 3칸과 SpaceFn 7칸만 변경됐는지 확인한다. Mac 0·1번과 Win 기기 기능 19자리는 보존한다. 매크로는 M0만 사용한다. [검증 범위와 기기 재확인 방법](k5-pro-launcher.md#재연결-후-검사)

### 12월 14일 독립 VIA

직전 커밋 `8885257`와 비교해 두 파일의 1,008칸 중 9칸이 바뀌었다. 매크로 16개씩과 나머지 999칸은 그대로다.

| 파일 | 변경한 칸 | 확인 결과 |
| --- | ---: | --- |
| 기본 겸용 | 3 | Base 0의 Caps Lock·왼쪽 Ctrl을 `KC_LCTL`로 복원하고 3번의 Insert를 비웠다. 2번 원본 키코드 108개는 동일하다. |
| Win 독립형 | 6 | Base 0과 2에서 각각 Caps Lock·왼쪽 Ctrl을 복원하고 1번의 Insert를 비웠다. 2번의 Insert에 M0을 직접 지정해 두 Base가 일치한다. |

두 파일을 [VIA 변환기](https://github.com/the-via/app/blob/c176f892207ce8b7b4ea056ca3b2aa3f93f34004/src/utils/advanced-keys.ts)와 [프로토콜 12 사전](https://github.com/the-via/app/blob/c176f892207ce8b7b4ea056ca3b2aa3f93f34004/src/utils/key-to-byte/v12.ts)으로 변환했다. Left Ctrl은 `0x00E0`, M0은 `0x7700`, N/M은 `0x032B`와 `0x012B`다. 두 파일 모두 레이어 수식키가 없다. 비운 슬롯마다 물리 키 108개는 `KC_TRNS`, 비장착 18칸은 `KC_NO`다. 보조 레이어 도입 전인 `7217e9d`의 겸용 파일과는 SpaceFn+N/M 두 자리만 다르다.

별도로 변환한 키코드와 Keychron의 수식키 처리 규칙을 이용해 **Ctrl+영문자 312건**을 모의 검사했다. 독립형 3경로 × Ctrl 2자리 × 26자 × 해제 순서 2가지다. 두 키 중 어느 쪽을 먼저 놓아도 최종적으로 눌린 키가 남지 않았다. 물리 Ctrl+Insert는 Ctrl+Home과 Ctrl+Shift+End, SpaceFn+C/V는 Ctrl+Insert와 Shift+Insert로 구분됐다. 이 검사는 키의 누름·해제 순서를 다루며 실제 입력 지연과 펌웨어의 탭·홀드 시간 판정은 포함하지 않는다.

### Kanata 회귀 비교

비교 기준은 `7217e9d9920d692f9cb11402dca9fdf6bad756b0`다. 변경 전 설정과 현재 설정을 동일한 [고정 Kanata WASM](../test/layout-regression.mjs)에서 실행해 키가 눌리고 떼어진 순서와 시간 기록까지 대조했다.

| 비교 입력 | 전체 | 동일 | 의도한 변경 |
| --- | ---: | ---: | ---: |
| Base 108키 탭·홀드 | 216 | 216 | 0 |
| SpaceFn에서 Space를 제외한 107키 탭·홀드 | 214 | 210 | 4 |
| Base와 물리 수식키 9자리 | 963 | 954 | 9 |
| SpaceFn과 수식키 9자리, 두 누름 순서 | 1,908 | 1,856 | 52 |
| 일반 입력 35키의 서로 다른 두 키 겹침 | 1,190 | 1,190 | 0 |
| **합계** | **4,491** | **4,426** | **65** |

달라진 입력은 SpaceFn+N/M과 수식키를 누른 물리 Insert에 한정됐다. 별도로 단독 Insert, N/M 연속 전환과 Ctrl 유지, Fn+G/Y/T, F14/F15, Ctrl 타이밍, 음량 콤보, 마우스·드래그, 60%와 TKL의 87개 코드 도달을 검사했다. 두 SVG의 물리 순서와 변경 레이블을 검사하고 1480×398로 렌더링해 확인했다.

### 이전 펌웨어 재생 범위

위 [Shift와 Space 시간 사례](#독립-via-사용-시-주의점)는 12월 13일 설정으로 [Keychron 배포 페이지](https://www.keychron.com/pages/firmware-and-json-files-of-the-keychron-qmk-k-pro-and-k-max-series-keyboards)의 [K5 Pro ANSI RGB v1.02, 2023-10-09](https://cdn.shopify.com/s/files/1/0059/0630/1017/files/k5_pro_ansi_rgb_v1.02_20231009.bin?v=1696840779)를 ARM 에뮬레이터에서 실행해 확인했다. SHA-256은 `c38723204119d312463f048f46aa18493e016caaf494c252b3f6a044f2c59fb6`이다. 겸용 Mac과 독립형 Mac·Win의 키맵과 매크로를 가상 메모리에 넣고 키 이벤트 사이에 1ms 단위로 시간을 진행시켜 USB 전송 직전의 키 보고서를 비교했다. [공개 소스의 탭 판정 옵션](https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/config.h#L93-L94)만으로 배포판의 타이밍을 단정할 수 없다. 12월 14일 설정의 실물 타건, 재연결 후 저장 상태, USB·블루투스 전송과 앱·IME 결과는 미확인이다.

### 회귀 검사 실행

아래 명령으로 Kanata 설정과 입력, VIA 키맵과 도면을 검사한다. VIA 프로토콜 변환과 수식키 모의 검사는 별도로 수행했다. Node.js 20 이상과 고정된 시뮬레이터 두 파일을 내려받을 네트워크가 필요하다. `--compare`는 `7217e9d` 커밋이 있는 Git 작업 폴더에서 사용하며, 생략하면 현재 설정의 회귀 검사만 수행한다.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --check --cfg .\src\kanata.kbd
node --check test/layout-regression.mjs
node test/layout-regression.mjs --compare
node test/keychron-launcher.mjs
```
