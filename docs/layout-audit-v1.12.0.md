# Superwork 키보드 레이아웃 평가

2026년 12월 9일 평가 · 12월 13일 K5 배치 갱신 · 12월 14일 VIA 갱신 · Keychron K5 Pro 108키 ANSI · Kanata v1.12.0 · 이력 비교 기준 `ce2999e`

## 평가 결론

**12월 9일 ANSI 60%와 TKL의 설계 평가는 모두 91.00/100점이었다.** 12월 13일에는 점수 재산정 없이 [K5 단축키와 검증 결과](k5-pro-shortcuts-2026-12-13.md)를 갱신했다. 기준 도면의 ANSI 60%는 물리 키 61개로 숫자패드를 제외한 표준 ANSI 키코드 **87/87개**에 접근한다. TKL도 **87/87개**다. 키보드 마우스는 풀사이즈 숫자패드 전용이다. [현재 실행 설정][1] · [ANSI 폼팩터 도면 원본][33]

### 배점과 판정

각 평가 영역은 25점이다. 숫자패드 고유 코드에 배정한 5점은 이식성 채점에서 제외하고 나머지 20점을 25점으로 환산했다. ANSI 60%와 TKL의 표준 키코드 접근 범위와 네 영역의 배점을 같은 기준으로 대조했다.

| 평가 영역 | ANSI 60% | ANSI TKL | 배점 근거 |
| --- | ---: | ---: | --- |
| 폼팩터 간 기능 이식성 | **25.00** | **25.00** | 문자·제어·수식키 5(62/62), F열·탐색·시스템키 5(25/25), K5 상단 기능 5(4/4), 음량 조절·음소거 5(3/3). |
| 인체공학·인지공학 | **22** | **22** | 편집·탐색 5, 손가락 부하 분산 4, 엄지·Ctrl 접근 5, 니모닉·학습 4, 빠른 연타 4. 공백 직후 탐색과 괄호 직후 Shift 홀드를 새 누름으로 판정한다. |
| 프로그래밍·명령줄 | **22** | **22** | 괄호·색인 5, 탐색·디버깅 5, 기호·경로 5, 터미널 클립보드 3, Vim·SSH 4. 물리 백틱과 백슬래시는 Base에서 바로 쓸 수 있다. |
| 영문·한글 글쓰기 | **22** | **22** | 영문 5, 두벌식 자모·Shift 5, 공백·퇴고 4, Windows 101키 종류 1의 한/영·한자 5, Linux 입력기 전환 3. 기준 도면에는 오른쪽 Alt와 오른쪽 Ctrl이 모두 있다. |
| **합계** | **91.00** | **91.00** | 재설계 기준인 80점을 충족한다. |

종전 85점 산정은 미디어 기능의 종류에 1/5점을 주고 이를 이식성에 반영했다. 현재 Kanata 설정의 음량 감소·증가·음소거는 풀사이즈·TKL·ANSI 60%에서 모두 같은 콤보로 사용한다. 지원하는 미디어 기능 세 가지를 모두 옮길 수 있으므로 이식성은 `(5 + 5 + 5 + 5) ÷ 20 × 25 = 25`점이다. 이 평가에서 풀사이즈 숫자패드 마우스는 전용 기능이다. [현재 실행 설정][1]

90점에서 더해진 1점은 재누름 판정 개선에 해당한다. 사용자는 연속 공백·괄호를 넣는 재누름 제스처나 오른쪽 Alt·Ctrl 코드를 유지하는 제스처를 사용하지 않는다. 그 전제에서 공백 뒤 SpaceFn과 괄호 뒤 Shift 홀드를 바로 이어 쓸 수 있게 되어 빠른 연타 항목을 3점에서 4점으로 올렸다. 이 점수는 배치와 판정 규칙에 대한 설계 평가다.

Tab·B·P·백슬래시 네 자리의 배치 비교에서는 니모닉·운지 40점, 프로그래밍 사용 빈도 30점, 일반 글쓰기 사용 빈도 30점으로 채점했다. 좌상단이 Esc인 60%를 가정하면 최종안이 82.2/100점으로 가장 높았다. 위 91점은 좌상단 백틱을 포함한 기준 도면에서 전체 레이아웃을 평가한 결과다.

채점표는 Esc를 제어 키에 포함하므로 표준 키코드를 62개와 25개로 나눈다. 일반 Ctrl 단축키나 Ctrl+실물 마우스를 가로채는 배치는 점수와 별도로 탈락 조건이다. 실제 커서 정밀도와 타건 오차율은 각각 실물 측정 항목이다.

## 1. ANSI 60% 기준 도면과 키코드 지원 범위

![ANSI 폼팩터 도면. 60%는 백틱과 양쪽 Ctrl을 포함한 흰색 물리 키 61개다.](../assets/ANSI_104_Keyboard_Layout_Diagram_with_Form_Factor.svg)

도면 제작자는 Rumudiez이며 원본 SVG를 사용했다. [Wikimedia Commons 원본][33] · [CC BY-SA 3.0][37]

평가 기준은 도면에서 **흰색으로 표시된 US ANSI 61키**다. 왼쪽 위는 물리 백틱·틸드 자리이며, 맨 아래 오른쪽에는 **Alt · Super · Meta · Ctrl** 네 자리가 모두 있다. 두 `Super` 자리는 Kanata의 좌우 `lmet`·`rmet`, 오른쪽 `Super`와 `Ctrl` 사이의 `Meta` 자리는 이 프로젝트의 `menu` 물리 위치에 대응시켰다. Menu 출력 경로도 `SpaceFn+Tab`으로 확인했다. [실행 설정][1]

흰색 61키에 연회색 Esc·F열·시스템·탐색·방향키 26개를 더하면 TKL 87키다. 숫자패드 17개를 더하면 도면의 풀사이즈 ANSI 104키가 된다. K5 Pro는 표준 104키에 F13–F16 위치 네 개를 더한 108키다. 아래 `Fn`은 Space를 홀드한 상태다. [ANSI 폼팩터 도면][33] · [Kanata 키 이름][4]

| 60%에 별도 물리 키가 없는 기능 | 키코드 수 | ANSI 60% 입력 경로 |
| --- | ---: | --- |
| Esc | 1 | `Fn+E` |
| F1–F12 | 12 | `Fn+1`부터 `Fn+0`, `Fn+-`, `Fn+=`까지 순서대로 |
| Print Screen / SysRq, Scroll Lock, Pause / Break | 3 | `Fn+P`, `Fn+오른쪽 Ctrl`, `Fn+B` |
| Insert, Home, Page Up, Delete, End, Page Down | 6 | `Fn+Y/H/U/D/;/O` |
| 방향키 ↑ ← ↓ → | 4 | `Fn+I/J/K/L` |
| **26개 중 도달 가능한 키코드** | **26/26** | 전부 SpaceFn에서 사용 가능 |

60%에 있는 61개 자리의 표준 키코드도 모두 제공한다. Base의 물리 백틱·백슬래시는 바로 입력하고, Shift를 더하면 각각 틸드와 파이프가 된다. Caps Lock 기능은 `Fn+왼쪽 Ctrl`, SpaceFn 상태의 왼쪽 Ctrl은 물리 Caps Lock, 오른쪽 Ctrl은 Base에서 물리 오른쪽 Ctrl을 탭해 얻는다. 따라서 Base와 SpaceFn을 합쳐 채점 대상은 **87/87개**다. [실행 설정][1]

Kanata의 `prtsc`는 Windows에서 Print Screen(`VK_SNAPSHOT`), Linux에서 `KEY_SYSRQ`로 매핑된다. Linux에서 Magic SysRq 명령의 실제 실행 여부는 커널 설정과 허용 정책에 달려 있다. [Kanata 키 이름][4] · [Windows 키코드][31] · [Linux SysRq][32]

### 숫자패드와 K5의 추가 키

- **숫자패드 전용 17개**가 빠진다. Num Lock, KP0–KP9, KP 덧셈·뺄셈·곱셈·나눗셈, KP 소수점, KP Enter다. 이 항목은 합산 점수에서 제외했다.
- **F13, F14, F15, F16 원래 코드**는 Kanata를 켠 K5에서도 편집 동작으로 바뀐다. 60%에서는 전체 선택 `Ctrl+A`, 복사 `Fn+C`, 붙여넣기 `Fn+V`, Backspace `Fn+F`로 네 동작을 모두 쓴다. 수식키 없이 물리 Insert를 누르면 `Fn+G`와 같은 줄 선택이다. Kanata의 `@sins`는 Ctrl·Shift·Alt·Win이 활성화된 물리 Insert만 `ins`로 보낸다. `Fn+Y`로 Insert 자체를 보낼 수 있다.
- **마우스 동작**은 설정상 K5 숫자패드에서 11개, TKL과 60%에서 각각 0개다.
- **Windows 보안 화면**은 OS가 인정하는 보안 주의 시퀀스가 필요하다. 60%가 `Fn+D`로 Delete를 내고 Ctrl+Alt+Delete 키 조합을 만들 수 있더라도, 그 출력만으로 보안 화면 진입은 검증되지 않는다. [Microsoft SAS 문서][5]

## 2. 손 이동, 손가락 분담, 학습 비용

**가장 큰 이점은 편집 도중 오른손이 문자 구역에 머무는 것이다.** `Fn+H`로 줄 처음에 간 뒤 `L` 세 번, `F`로 한 글자를 지우면 Space 홀드를 포함해 물리 키 누름이 6회다. 일반 배열의 Home → 오른쪽 방향키 세 번 → Backspace는 5회지만 오른손이 독립된 탐색 블록으로 이동한다. 반대로 줄 선택 후 복사는 `Fn`을 유지한 채 `G, C`를 눌러 3회에 끝난다. 같은 `Home, Shift+End, Ctrl+Insert`를 직접 치면 5회다. 손 이동 감소와 누름 수 감소가 언제 각각 생기는지 보여 주는 두 사례다. 일상 타이핑 연구에서도 일정한 손가락 배정과 전체 손 이동의 최소화가 높은 성능과 연관됐다. [Feit 외, CHI 2016][6]

| 손가락·학습 기준 | 평가 |
| --- | --- |
| 강한 손가락과 엄지 | 오른손 검지·중지·약지가 J/K/L, 중지가 I를 담당한다. 왼손 중지·검지의 D/F에 Delete/Backspace가 있다. 사용자는 왼엄지로 Space를 누른다. SpaceFn의 탐색·백틱은 오른손으로 입력하고, D/F 편집에는 왼엄지와 왼손 중지·검지를 함께 쓴다. |
| 새끼손가락과 실제 운지 | 사용자는 왼새끼로 Caps 위치의 Ctrl을, 왼약지로 A를 누른다. 전체 선택은 한 손의 서로 다른 손가락 두 개로 이미 해결된다. 대괄호를 Q/W에서 치면 오른새끼의 이동을 왼새끼·약지가 나눠 맡는다. End의 `;`와 양쪽 Shift의 괄호 탭에는 여전히 새끼손가락을 쓴다. |
| 니모닉 | H–Home, B–Break, P–Print Screen, Z/X/C/V의 편집 위치, 숫자열의 F1–F12, IJKL의 역T 모양은 회상이 쉽다. Backslash와 Backtick은 이름의 앞부분을 공유하며 `Fn+/`는 방향이 반대인 백슬래시다. `Fn+N`은 Negative Move Tab(`Ctrl+Shift+Tab`), `Fn+M`은 Move Tab(`Ctrl+Tab`)이다. Y–Insert는 따로 익혀야 한다. Vim에서는 같은 J/K/L이 기본층과 SpaceFn에서 다른 방향을 뜻한다. |
| 숫자 입력과 포인터 | K5의 숫자패드에서는 오른손 한 위치로 연속 숫자와 연산자를 입력한다. SpaceFn을 잡으면 같은 숫자패드에서 오른엄지에 좌버튼을, 나머지 손가락에 방향 조작을 맡길 수 있다. 탐색에는 물리 방향키 또는 SpaceFn의 IJKL을 쓴다. |
| 시간 의존성 | 기본 Space는 `tap-hold 0 150`이다. 공백 직후에도 새 Space 누름을 150ms 유지해야 SpaceFn이 켜진다. 양쪽 Shift를 겹쳐 누르면 다음 키의 눌림이 먼저 누른 Shift를 홀드로 판정할 수 있다. |

**문자 타이핑에서 생기는 부하**는 영문·한글 문장과 아래 네 코드 예시로 따로 계산했다. 두벌식 음절은 실제 영문 키 위치로 풀고 겹모음·겹받침도 해당 키 수로 셌다. 사용자의 A는 왼약지, 나머지는 통상 터치타이핑 배정을 썼다. 공백·기호·수식키를 제외한 **글자 키 누름**만의 결과다.

| 예시 | 글자 키 누름 | 검지·중지 합계 | 새끼손가락 합계 |
| --- | ---: | ---: | ---: |
| Please review the revised report and email the final draft. | 49 | 35 (71.4%) | 2 |
| 회의 자료를 검토하고 수정한 보고서를 이메일로 보냈습니다. | 60 | 42 (70.0%) | 4 |
| 아래 C·Java·JavaScript·Python 예시 합계 | 83 | 56 (67.5%) | 3 |

같은 운지의 일반 QWERTY·두벌식도 위 문자 집계는 정확히 같다. 따라서 Superwork가 개선하는 부분은 **입력한 글자를 찾아가고, 고치고, 선택하는 동작**이다. 장시간 피로, 누름 힘, 개인별 오타율은 실물에서 측정할 항목이다. 손 분담은 사용자가 Space에 왼엄지를 쓰는 운지를 기준으로 했다.

## 3. 프로그래밍과 Windows·Linux 명령줄

| 작업 | 효율이 나는 경로 | 남는 비용 |
| --- | --- | --- |
| C · 포인터, 배열, 조건문 | `()`는 두 Shift 탭, `[]`는 기본 키 또는 `Fn+Q/W`, `{}`는 Shift를 더해 입력한다. `=`와 `-`는 Base 숫자열에 있고 Shift를 더하면 `+`와 `_`가 된다. | 비트 OR는 물리 Shift+백슬래시 두 키로 입력한다. `->`와 `&&`에는 기본 기호·Shift 조합을 쓰며, 괄호 두 개는 겹치지 않게 탭해야 한다. |
| Java · 메서드·중첩 블록·IDE | 호출 괄호와 배열 편집, `Fn+F/D` 정정, `Fn+H/;` 줄 경계가 유용하다. F5/F10/F11/F12에 숫자열로 접근해 IDE 단축키를 재사용할 수 있다. | 꺾쇠와 중괄호는 Shift를 쓴다. `Fn+Shift+Q/W`로 중괄호 한 쌍을 치면 4회, 기본 `Shift+[ ]`는 3회다. 익숙한 쪽을 고를 수 있다. |
| JavaScript · 템플릿과 논리식 | 도면의 60%·TKL·K5에서 좌상단 물리 백틱으로 템플릿을 열고 닫는다. 논리 OR는 Shift를 유지하고 물리 백슬래시를 두 번 친다. | `Fn+\`로 오른손에서 백틱을 입력하고, Shift를 더하면 틸드가 된다. 좌상단 키가 Esc인 60%에서는 이 경로로 백틱·틸드를 입력할 수 있다. |
| Python · 들여쓰기와 인덱싱 | 물리 Tab과 `Fn+T`, `Fn+R`의 Enter, `Fn+Q/W` 인덱스, `Fn+F` 정정이 유용하다. | 콜론·밑줄은 기존 Shift 조합이다. 공백으로 들여쓰는 편집기에서는 Tab 확장 설정과 공백 탭 후 재홀드 동작이 실제 편의성을 좌우한다. |
| Windows Terminal · PowerShell | 물리 `Ctrl+C`로 명령을 중단할 수 있다. `Fn+C/V`는 Ctrl+Insert/Shift+Insert를 보내며 Windows Terminal의 기본 복사·붙여넣기와 맞는다. | 복사는 선택 영역이 필요하다. 경로 구분자는 물리 백슬래시나 `Fn+/`, 파이프는 여기에 Shift를 더한다. |
| Linux Bash · SSH | Bash의 기본 Emacs 편집에서 `Ctrl+A/E`로 행 양끝, `Alt+B/F`로 단어 이동이 가능하다. `ssh -p 2222 user@host`의 일반 키와 원격 중단용 Ctrl+C가 보존된다. | 기본 Readline에서 물리 Ctrl+U는 커서부터 줄 시작까지, Ctrl+K는 줄 끝까지 지우고 Ctrl+L은 화면을 지운다. `Fn+,/.`의 Ctrl+방향키는 터미널·Readline 바인딩에 의존한다. SSH의 붙여넣기는 로컬 터미널이 처리한다. GNOME Terminal의 기본 복사·붙여넣기는 Ctrl+Shift+C/V이며, `Fn+Z`의 Ctrl+Z는 셸 작업을 중지할 수 있다. |
| Vim · 로컬 및 원격 | 일반 모드의 `hjkl`, `w/b`, `0/$`와 `:wq`를 그대로 사용한다. 삽입 모드에서 일반 모드로 돌아가는 Esc는 `Fn+E` 또는 `Ctrl+[`로 접근한다. | 일반 모드의 소문자 `j`는 아래로, `Fn+J`는 왼쪽으로 움직인다. 터미널의 복사와 Vim의 레지스터 복사 `y`는 적용 대상도 다르다. |

문자 집계에는 아래 네 예시를 사용했다. 터미널 평가는 각 제품이 정의하는 단축키를 기준으로 했다. [Windows Terminal][7] · [GNOME Terminal][8] · [Bash Readline][9] · [Vim 이동 명령][10]

```text
if (p && p->len) { sum += a[i]; }
if (items[i] != null) { list.add(items[i]); }
const key = `${obj.id}`; ok = a || b;
def pick(xs): return xs[0] if xs else None
```

**문자와 음량.** 원격 Kanata의 `M+,` / `M+.` / `,+.`를 적용했다. 조합 창은 20ms이고 일반 키 입력 이후 100ms 동안 감지를 건너뛴다. SpaceFn에서는 콤보가 비활성이다. 잠시 쉰 뒤 두 키를 우연히 20ms 안에 겹쳐 치면 음량을 바꿀 수 있으며, 이 타이밍은 원격과 같다. [Kanata 콤보][11] · [원격 설정][29]

## 4. 영문 보고서·이메일과 두벌식 한글

- **영문 글쓰기.** 영문 26자, 양쪽 Shift, 구두점 위치를 그대로 배운 사람이 바로 쓸 수 있다. 대문자는 Shift를 잡고 글자를 누르면 된다. 보고서에서 한 줄을 고치는 경우 `Fn+G`의 `Home → Shift+End`와 `Fn+F`가 유용하다. 자동 줄바꿈이나 들여쓰기 인식 Home을 쓰는 편집기에서는 줄 선택의 시작점·끝점이 달라질 수 있다.
- **두벌식과 혼합 문서.** 자모 위치가 보존된다. 예를 들어 Shift+Q는 두벌식의 ㅃ 입력에 쓰는 조합으로 엔진에서 확인했다. 된소리·ㅒ·ㅖ를 입력할 때도 Shift를 글자가 눌릴 때까지 잡는다. 오른쪽 Alt를 짧게 눌러 영문 제품명을 삽입하고 다시 한글로 돌아오는 경로와, 한글 단어를 조합한 뒤 오른쪽 Ctrl로 한자 후보를 여는 경로가 있다.
- **한/영과 한자.** 도면의 ANSI 60%에 있는 오른쪽 Alt와 오른쪽 Ctrl을 사용한다. Windows 한국어 101키 종류 1에서는 Base의 오른쪽 Alt 탭이 한/영, 오른쪽 Ctrl 탭이 한자다. 설정은 각각 `ralt`와 `rctl`을 보내며 홀드 동작은 왼쪽 Shift와 왼쪽 Ctrl이다. 운영체제와 입력기가 이 키코드를 해석한다. [프로젝트의 종류 1 전제][2] · [Microsoft 한국어 IME][12]
- **Linux 한글 입력.** XKB에는 `korean:ralt_hangul`과 `korean:rctrl_hanja`가 있다. 해당 옵션과 한글 입력기(예: IBus Hangul)의 키 설정이 일치해야 같은 제스처를 쓸 수 있다. 검수는 편집기에 `보고서 API 수정`을 입력해 두 번의 언어 전환을 확인하고, `한국`을 입력해 한자 후보에서 `韓國`을 선택하는 것까지 포함한다. [XKB의 한글·한자 키 옵션][13]
- **띄어쓰기 후 바로 고칠 때.** Space를 탭한 직후 다시 눌러 150ms 유지하면 SpaceFn이 켜진다. 이어서 H를 누르면 Home이다. 연속 공백이 필요할 때는 SpaceFn을 유지한 채 `S`를 길게 누른다. [v1.12.0 탭·홀드 규칙][14]

## 5. 이전 기준 대비 변경 감사

이력 비교 기준은 이전 배포 커밋 `ce2999ebde3e515e871638905998904022d1eaa8`다. 이전 작업 사본에서 변경했던 입력과 현재 상태를 모두 기록했다. [비교 기준 설정][29]

| 항목 | 직전 로컬 변경 | 현재 처리 |
| --- | --- | --- |
| 기본층 음량 감소·증가·음소거 | `defchordsv2`와 `chords-v2-min-idle 100`을 없애고 마우스층 쉼표·마침표·슬래시로 옮겼다. | 원격 기본층의 `M+,` / `M+.` / `,+.` 3개와 20ms · 100ms · `all-released`를 복원했다. SpaceFn에서는 음량 콤보가 꺼진다. |
| `SpaceFn+물리 Tab` | Tab 상속 대신 마우스층 진입에 사용했다가 Tab으로 복구했다. | 요청에 따라 Menu를 배치했다. 기본 Tab과 `SpaceFn+T`는 Tab이다. |
| `SpaceFn+/` · Menu | 슬래시 자리에 백슬래시를 두고 Menu를 마우스층 M으로 옮겼다가 Menu를 슬래시 자리로 복구했다. | `SpaceFn+/`는 백슬래시, Menu는 `SpaceFn+Tab`이다. |
| `SpaceFn+작은따옴표` | 작은따옴표를 마우스층 진입으로 지정했다. | 원격과 같은 투명 키로 복원했다. Base의 작은따옴표와 Shift+작은따옴표를 상속한다. |
| Caps Lock · Scroll Lock | `SpaceFn+오른쪽 Ctrl`이 Caps Lock을 보냈고, 왼쪽 Shift를 더하면 `defoverrides`가 Scroll Lock으로 바꿨다. | `SpaceFn+왼쪽 Ctrl`은 `caps`, `SpaceFn+오른쪽 Ctrl`은 `slck`다. 두 키를 직접 매핑하고 `defoverrides` 블록을 삭제했다. |
| 공용 탭·홀드 재누름 | `tap-repress-timeout`이 150ms여서 빠른 재누름에서 탭 동작을 유지했다. | Space, 양쪽 Shift, 오른쪽 Alt·Ctrl이 공용 `tap-repress-timeout 0`과 `hold-timeout 150`을 사용한다. |
| 백틱 · Pause/Break · Print Screen | 직전 배치는 `SpaceFn+B`에 백틱, `SpaceFn+P`에 Pause, `SpaceFn+\`에 Print Screen을 뒀다. | `SpaceFn+B`는 `break`, `SpaceFn+P`는 `prtsc`, `SpaceFn+\`는 백틱(`` ` ``)을 보낸다. |
| 포인터와 VIA 장치 제어 | 포인터 6동작을 전용 마우스층에서 SpaceFn의 물리 방향키·End·PgDn으로 옮겼다. | 물리 방향키·End·PgDn에 Base 상속을 복원하고, 마우스 동작은 SpaceFn 숫자패드 11곳에 둔다. VIA 장치 제어는 SpaceFn의 물리 F열과 숫자패드 위 추가 키에 있다. |

**음량 삭제 원인.** 이전 변경에서는 보통의 VIA 설정 파일에 두 키 동시 입력을 등록할 수 없다는 제약을 기준으로 두 구현의 손동작을 맞췄다. 그 과정에서 이미 자주 사용한다고 명시한 Kanata 콤보를 기본값에서 제거하고 README의 선택 예제로 밀었다. 호환성을 위해 기존 동작을 바꾸는 결정에 사용자 승인이 없었다. 이제 Kanata는 원격 콤보를 사용하고, 독립 실행 VIA는 SpaceFn에서 직접 미디어 코드를 보낸다. [QMK 콤보][25]

물리 백틱·Pause·Print Screen은 Base에서 각각 백틱 리터럴(`` ` ``), `pause`, `prtsc`를 사용한다. 세 물리 키의 SpaceFn 칸은 모두 `▽`로 Base를 상속한다. `sasq`는 네 글자 형식에 맞춘 내부 별칭이며, `SpaceFn+물리 Delete`에서 `@sasq`로 참조해 `C-A-del`을 보낸다. [현재 실행 설정][1] · [K5 SpaceFn 도면](../assets/superwork-spacefn.svg)

**이전 기준 대비 매핑 차이.** [`ce2999e`][29]와 [현재 설정][1]의 Base와 SpaceFn은 각각 108자리다. 같은 키코드를 가리키는 이름과 별칭을 제외하면 Base는 **물리 Insert 1자리**가 달라졌다. 단독 줄 선택은 유지하고 Ctrl·Shift·Alt·Win이 활성화되면 원래 Insert 조합을 보낸다. SpaceFn에서 직접 바뀐 곳은 **Tab, 백슬래시, N, M, 슬래시, 왼쪽 Ctrl, 오른쪽 Ctrl 7자리**다. 이 중 [12월 13일 변경](k5-pro-shortcuts-2026-12-13.md)으로 N은 `Ctrl+Shift+Tab`, M은 `Ctrl+Tab`을 보낸다. 물리 Insert는 SpaceFn에서도 Base를 상속한다. 기존 Scroll Lock 재정의를 제거하고 다섯 탭·홀드 키의 공용 재누름 시간을 150ms에서 0ms로 바꿨다. 탭·홀드 출력 키코드와 음량 콤보는 동일하다.

같은 ANSI 61키 도면으로 이전 설정도 검토했다. 두 설정 모두 표준 키코드 **87/87개**를 제공한다. Scroll Lock의 경로는 이전의 `Fn+왼쪽 Shift+오른쪽 Ctrl`에서 현재의 `Fn+오른쪽 Ctrl`로 짧아졌다. [현재 설정][1] · [비교 기준 설정][29]

## 6. SpaceFn 포인터 조작과 VIA 구현

SpaceFn을 누른 상태에서 K5 숫자패드 `8/4/5/6`은 상·좌·하·우, `7/9`는 휠 위·아래, `0/+/2/1/3`은 좌·우·가운데·뒤로·앞으로 버튼이다. 물리 방향키·End·PgDn은 SpaceFn에서도 Base의 탐색 키를 상속한다. `I/J/K/L`과 `;`·`O`는 문자 영역에서 같은 탐색 기능을 제공한다. [K5 SpaceFn 도면](../assets/superwork-spacefn.svg)

K5 숫자패드에서는 왼엄지로 Space를 누른 채 오른엄지로 넓은 `0`의 왼쪽을 잡고, 검지 `4`, 중지 `8`·`5`, 약지 `6`으로 방향을 조작하는 운지를 쓸 수 있다. 시뮬레이터에서 좌버튼 누름, 네 방향 이동, 좌버튼 해제 순서를 확인했다. 이 운지의 편안함은 실물 검증 항목이다. [Kanata 마우스 버튼][19]

### K5용 VIA 파일

**Keychron Launcher용**은 [전용 키맵과 M0, 도면](k5-pro-launcher.md)을 사용한다. Mac 0·1번은 첨부본을 유지하고 Win에서 물리 Fn과 Space 홀드가 Base 2 위의 3번 레이어를 연다. 음소거·음량 감소·증가는 Fn+F10/F11/F12다. 아래 두 파일과 비교표는 **표준 VIA** 기준이다.

[기본 VIA 파일][18]은 6×21 행렬과 VID/PID `3434:0250`에 맞춘다. Mac 위치에서 Base 0과 SpaceFn 1을 쓰고, Win 위치의 2번은 Kanata에 원래 코드 108개를 보낸다. 3번은 비워 둔다. [Win 독립형](../src/keychron-k5-pro-ansi-rgb-win.layout.json)은 Win에서 Base 2, Mac에서 Base 0을 쓰고 양쪽이 SpaceFn 3을 공유한다. 1번은 비워 둔다. 이 파일은 양쪽에서 Kanata를 끄고 사용한다. 불러오기 전 네 레이어와 매크로 16개를 백업한다. [QMK 레이어][20] · [K5 보드 정의][21] · [VIA 저장·불러오기][22] · [K5 스위치 구현][23]

| 기능 | Kanata 1.12.0 | K5 독립 VIA |
| --- | --- | --- |
| SpaceFn과 마우스 | Space 재누름 0ms, 홀드 150ms, SpaceFn 숫자패드 11곳에서 마우스 조작 | `LT(1,KC_SPC)` 또는 `LT(3,KC_SPC)`, 같은 숫자패드 위치에 QMK Mouse Keys |
| Pause/Break, 백슬래시, 백틱 | `Fn+B`는 `break`, `Fn+/`는 백슬래시, `Fn+\`는 백틱(`` ` ``) | 같은 위치에 `KC_PAUS`, `KC_BSLS`, `KC_GRV` |
| 작은따옴표와 Menu | 작은따옴표는 Base 상속, `Fn+Tab`은 Menu | 따옴표는 `KC_TRNS`, Tab 자리는 `KC_APP` |
| Print Screen | Base의 물리 Print Screen과 `Fn+P`의 `prtsc` | 같은 위치의 `KC_PSCR` |
| Caps Lock, Scroll Lock | `Fn+왼쪽 Ctrl`은 `caps`, `Fn+오른쪽 Ctrl`은 `slck` | 같은 위치의 `KC_CAPS`, `KC_SLCK`. 물리 Caps Lock 자리는 SpaceFn에서도 Base의 왼쪽 Ctrl을 상속한다. |
| Ctrl+Alt+Delete 키 조합 | `Fn+물리 Delete`의 `@sasq`가 `C-A-del`을 보낸다. | `Fn+물리 Delete`의 `C(A(KC_DEL))` |
| 음량 감소·증가·음소거 | 기본층의 세 콤보 | SpaceFn에서 물리 Print Screen / Scroll Lock / Pause. 동시 눌림 자체를 재현하려면 QMK Combo 설정이 필요하다. |
| 탭 전환 | `Fn+N/M`은 `C-S-tab` / `C-tab` | 세 독립형 경로 모두 `C(S(KC_TAB))` / `C(KC_TAB)` |
| Base의 물리 Caps Lock·왼쪽 Ctrl | 모두 `lctl` | 모두 `KC_LCTL`. 두 키에 탭·홀드나 레이어 전환이 없다. |
| 물리 Insert | 단독 줄 선택, 활성 수식키가 있으면 원래 Insert 조합 | 모든 Base에서 `MACRO(0)`. SpaceFn도 같은 매크로를 상속한다. |
| 개인 배치 | Shift 탭 괄호, Num Lock 등호, 오른쪽 Alt/Ctrl 탭·홀드 | 같은 기능을 Space Cadet·등호·Mod-Tap으로 구현한다. 탭 시간과 커서 가속은 펌웨어 설정을 따른다. [QMK Space Cadet][26] |

**VIA 기능 이식 판정.** Kanata와 독립 VIA 모두 Base에서 여는 기능 레이어는 SpaceFn 하나다. 12월 14일 두 VIA 파일에서 물리 Insert 한 자리만 바꾸던 Ctrl 보조 레이어를 제거했다. SpaceFn을 연 뒤 Ctrl을 추가할 때는 물리 Caps Lock을 쓴다. `Fn+Caps Lock+T`는 Ctrl+Tab이다. [K5 VIA 빌드][34] · [VIA 변환기][28]

**독립형의 물리 Insert와 `Fn+G`는 수식키를 놓은 뒤 쓴다.** Ctrl을 잡으면 M0이 Ctrl+Home과 Ctrl+Shift+End를 보내 문서 전체가 선택될 수 있다. Shift와 조합하면 선택 영역이 바뀌고 빠르게 놓을 때 `9` 또는 `)`까지 입력될 수 있다. Alt·Win을 잡아도 M0이 실행된다. **복사는 `Fn+C` 또는 Base F14, 붙여넣기는 `Fn+V` 또는 Base F15**를 쓴다. 원래 Insert는 `Fn+Y`다. [독립형 사용 시 주의점과 펌웨어 재생 기록](k5-pro-shortcuts-2026-12-13.md#독립-via-사용-시-주의점)

**입력 시간.** Kanata의 공용 `tap-repress-timeout`은 0ms이고 `hold-timeout`은 150ms다. K5의 `LT`와 Mod-Tap은 펌웨어의 `TAPPING_TERM`과 `QUICK_TAP_TERM`을 따르며, 순정 VIA 저장 파일은 이 값을 지정할 수 없다. 확인한 K5 펌웨어 소스의 기본 `TAPPING_TERM`은 200ms다. Space Cadet은 누를 때 Shift를 등록하고, Kanata의 Shift `tap-hold-press`는 다른 키의 눌림이나 시간 경과에 따라 홀드를 판정한다. 마우스 반복·가속도 각 엔진의 설정을 따른다. [QMK Quick Tap Term][38] · [K5의 QMK 탭 판정 기본값][35] · [K5의 Space Cadet 구현][36] · [QMK 마우스 키][24]

**위치 비교.** 수식키가 없는 단독 기능 기준으로 Base는 108자리 모두 대응하고, SpaceFn은 89/108자리가 대응한다. 독립 VIA의 나머지 19자리는 조명·NKRO·블루투스·배터리 16자리와 미디어 키 3자리다. F1–F12는 SpaceFn 숫자열에서, Print Screen·Scroll Lock·Pause는 `Fn+P` / `Fn+오른쪽 Ctrl` / `Fn+B`에서 양쪽 모두 쓸 수 있다. 이식성 점수와 60% 목록은 Kanata 실행 설정을 기준으로 한다. [VIA 키맵][18] · [현재 실행 설정][1]

**Kanata를 실행할 수 없는 Windows/Linux 환경**에서는 [Win 독립형](../src/keychron-k5-pro-ansi-rgb-win.layout.json)을 저장하고 Win 위치를 쓴다. 12월 13일 설정의 공개 v1.02 재생에서는 물리 Space·Caps Lock·T 조합 중 Space를 199ms에 놓으면 공백과 Ctrl+T, 200ms에 놓으면 Ctrl+Tab이 나왔다. 장치에 설치된 버전과 실물 동작은 미확인이다. [Kanata와 독립 VIA 요약](k5-pro-shortcuts-2026-12-13.md#kanata와-독립-via-요약)

## 7. 이전 입력 시뮬레이션 기록

아래는 공용 재누름 시간이 150ms였던 당시의 시험 기록이다. Space만 0ms로 둔 별도 비교 결과도 함께 기록했다. [기존 회귀 자료][27] · [공식 시뮬레이터 리비전][15]

| 항목 | 재현 결과 | 설계 판단에 필요한 점 |
| --- | --- | --- |
| 공백 직후 SpaceFn 재진입 | Space 탭 후 60ms에 다시 눌러 205ms 유지한 뒤 H를 치면 공백 반복 입력과 일반 H가 나왔다. | Space에만 탭 직후 재입력 시간을 0으로 둔 모의 시험에서는 H가 Home으로 출력됐다. 그 설정은 Space를 빠르게 두 번 눌러 공백을 반복하는 제스처도 바꾼다. [Kanata 탭·홀드 규칙][14] |
| 괄호 탭 겹침 | 양쪽 Shift를 차례로 누르고 떼면 `()`가 나온다. 두 Shift를 18ms 간격으로 겹쳐 누른 모의 시험에서는 `)`만 출력됐다. | Shift 탭을 빠르게 겹쳐 쓰는 운지에 영향을 준다. |
| Windows의 `Fn+물리 Delete` | `@sasq`(secure attention sequence) 별칭이 Ctrl+Alt+Delete 키 조합을 보낸다. | Windows 보안 화면을 열 때는 물리 Ctrl+Alt+Delete를 사용한다. [Microsoft SAS 문서][5] |

### 현재 재누름 판정

다섯 키는 같은 키를 연속해서 누를 때도 눌림마다 탭과 홀드를 새로 판정한다. 짧게 두 번 누르면 현재 탭 동작이 두 번 나온다. 탭 직후 다시 길게 누르면 Space는 SpaceFn, 양쪽 Shift는 각각의 Shift, 오른쪽 Alt·Ctrl은 왼쪽 Shift·Ctrl로 동작한다. 양쪽 Shift에는 다른 키를 누르는 순간의 홀드 판정도 있다. 빠르게 다시 눌러 유지하는 제스처에 배정돼 있던 공백·괄호 반복과 원래 오른쪽 Alt·Ctrl의 지속 입력은 해제됐다. [현재 실행 설정][1] · [Kanata 탭·홀드 규칙][14]

## 현재 설정의 정합성 검증

- [Launcher 전용 검사](../test/keychron-launcher.mjs)는 첨부 키맵에서 10자리만 바뀌었는지, 16개 매크로 슬롯 중 M0만 채웠는지, [Base](../assets/k5-pro-launcher-base.svg)와 [SpaceFn](../assets/k5-pro-launcher-spacefn.svg) 도면 216자리가 일치하는지 확인한다. [기기별 차이와 재연결 검사](k5-pro-launcher.md)
- 번들 Kanata 1.12.0의 `--check`로 설정 문법을 검증하고, 공식 키 이름과 `defsrc`·Base·SpaceFn의 각 108자리를 대조했다. [릴리스][16] · [공식 키 이름][4]
- `tap-repress-timeout 0`, `hold-timeout 150`과 다섯 별칭의 공용 변수 참조를 정적으로 확인했다. 회귀 자료에는 두 설정값의 확인을 추가했다. [실행 설정][1] · [회귀 자료][27]
- 각 108키 도면의 물리 순서와 Insert·N/M 레이블을 검사한다. VIA 두 파일은 각각 504칸과 매크로 슬롯 16개다. 세 독립형 경로에서 순수 Left Ctrl 두 자리, Insert의 M0, SpaceFn 상속, 복사·붙여넣기와 미사용 슬롯을 확인한다. [VIA 변환기][28] · [회귀 검사][27]
- 기준 도면의 흰색 키를 행별 14·14·13·12·8자리로 세고, 이 61자리에 대응하는 `defsrc`와 두 레이어의 출력 코드를 대조했다. 회귀 자료도 같은 61자리와 표준 출력 87개를 기준으로 삼는다. 이번 판정은 설정 문법과 키코드 경로에 한정한다. [ANSI 폼팩터 도면][33] · [회귀 자료][27]

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --check --cfg .\src\kanata.kbd
node --check test/layout-regression.mjs
node test/keychron-launcher.mjs
node test/layout-regression.mjs
```

[1]: ../src/kanata.kbd
[2]: ../README.md
[4]: https://github.com/jtroo/kanata/blob/v1.12.0/parser/src/keys/mod.rs
[5]: https://learn.microsoft.com/en-us/windows/win32/api/sas/nf-sas-sendsas
[6]: https://userinterfaces.aalto.fi/how-we-type/
[7]: https://learn.microsoft.com/en-us/windows/terminal/customize-settings/key-bindings
[8]: https://help.gnome.org/gnome-terminal/txt-copy-paste.html
[9]: https://man7.org/linux/man-pages/man1/bash.1.html
[10]: https://vimhelp.org/motion.txt.html
[11]: https://jtroo.github.io/config-1.12.0.html#input-chords-v2
[12]: https://learn.microsoft.com/en-us/globalization/input/korean-ime
[13]: https://manpages.debian.org/bullseye/xkb-data/xkeyboard-config.7.en.html#Korean_Hangul/Hanja_keys
[14]: https://jtroo.github.io/config-1.12.0.html#tap-hold
[15]: https://github.com/jtroo/jtroo.github.io/commit/87de4d9bef978110968686d16291cf289c3cd25b
[16]: https://github.com/jtroo/kanata/releases/tag/v1.12.0
[18]: ../src/keychron-k5-pro-ansi-rgb.layout.json
[19]: https://jtroo.github.io/config-1.12.0.html#mouse-buttons
[20]: https://docs.qmk.fm/feature_layers
[21]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/info.json
[22]: https://github.com/the-via/app/blob/75a7275fd4e13b20f6d646583c5b6cbac8a9e92d/src/components/panes/configure-panes/save-load.tsx
[23]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/k5_pro.c
[24]: https://docs.qmk.fm/features/mouse_keys
[25]: https://docs.qmk.fm/features/combo
[26]: https://docs.qmk.fm/features/space_cadet
[27]: ../test/layout-regression.mjs
[28]: https://github.com/the-via/app/blob/75a7275fd4e13b20f6d646583c5b6cbac8a9e92d/src/utils/key.ts
[29]: https://github.com/GijuAhn/my-kanata/blob/ce2999ebde3e515e871638905998904022d1eaa8/src/kanata.kbd
[31]: https://github.com/jtroo/kanata/blob/v1.12.0/parser/src/keys/windows.rs#L1044
[32]: https://docs.kernel.org/admin-guide/sysrq.html
[33]: https://commons.wikimedia.org/wiki/File:ANSI_Keyboard_Layout_Diagram_with_Form_Factor.svg
[34]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/keyboards/keychron/k5_pro/ansi/rgb/keymaps/via/rules.mk
[35]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/action_tapping.h#L20-L27
[36]: https://github.com/Keychron/qmk_firmware/blob/666862cb8123b64a6b96718d739c6203ad99031f/quantum/process_keycode/process_space_cadet.c#L86-L113
[37]: https://creativecommons.org/licenses/by-sa/3.0/
[38]: https://docs.qmk.fm/tap_hold#quick-tap-term
