# Silakka54용 Superwork

K5 Pro Superwork의 QWERTY·두벌식과 SpaceFn을 Vial 기반 Silakka54에 옮겼다. 두 키보드 모두 **SpaceFn+N/M으로 탭을 전환**한다. Silakka54에서 **S를 홀드하면 Digit 숫자패드 1–8 자리가 해당 숫자의 Shift 기호**가 된다. 오른손 다섯 열의 양 끝은 네 쌍의 괄호다. 왼손 검지로 F에서 `-`, 바로 아래 V에서 `_`를 입력한다.

[Vial 키맵](../src/silakka54-superwork.vil) · [6개 레이어 도면](../assets/silakka54-superwork.svg) · [K5 Superwork 설정](../src/kanata.kbd) · [K5 탭 전환과 앱별 동작](k5-pro-shortcuts-2026-12-13.md#확정한-세-자리)

## 왼손 홈열로 레이어 열기

| Base 키 | 탭 | 150ms 홀드 | 주요 동작 |
| --- | --- | --- | --- |
| `A` | `A` / ㅁ | **A**ction | 마우스 이동·휠·클릭 |
| `S` | `S` / ㄴ | **S**ign | 코딩 기호 |
| `D` | `D` / ㅇ | **D**igit | 숫자와 연산 |
| `F` | `F` / ㄹ | **F**unction | F1–F12 |
| 왼손 엄지 1 | Space | SpaceFn | 오른손 탐색과 양손 편집 |

왼손 홈열의 네 글자가 레이어 이름의 첫 글자다. Miryoku의 반대손 조작 원칙을 적용해 오른손으로 주로 조작한다. Sign에서 빼기와 밑줄은 왼손 약지로 S를 잡고 같은 손 검지로 입력한다. [Miryoku 설계 원칙](https://github.com/manna-harbour/miryoku/blob/master/docs/reference/readme.org)

| 왼손 3 | 왼손 2 | 왼손 1 | 오른손 1 | 오른손 2 | 오른손 3 |
| --- | --- | --- | --- | --- | --- |
| Win | Alt | Space 탭 / SpaceFn 홀드 | Enter | 한/영 | 한자 |

왼쪽 엄지는 Windows의 Win–Alt–Space 순서다. 오른쪽 Alt·Ctrl은 한국어 101키 종류 1에서 한/영과 한자다. 두 키와 `Tab`·`G`는 Base에서 누르는 순간 입력된다. Backspace는 오른쪽 위 끝에 있어 눌러서 반복할 수 있다. 왼쪽 Ctrl은 Superwork의 Caps 자리에 있고, 양쪽 Shift는 탭하면 괄호가 되는 Space Cadet이다. [Microsoft 한국어 IME](https://learn.microsoft.com/en-us/globalization/input/korean-ime) · [QMK Space Cadet](https://docs.qmk.fm/features/space_cadet)

Vial의 레이어 탭 `LT`로 열고 진입 키를 떼면 Base로 돌아온다. 다른 레이어를 열려면 먼저 잡고 있던 키를 놓는다. 모든 활성 레이어에서 진입 키 자리에 일반 키나 해당 레이어의 편집 기능을 명시했다. 예를 들어 SpaceFn의 `A/S/D/F`는 Alt·Space·Delete·Backspace이고, Digit을 연 상태의 `F`는 글자 `F`다. 이 규칙으로 SpaceFn의 편집 동작과 오른손 패드의 출력을 예측할 수 있다. [Vial 레이어 동작](https://get.vial.today/manual/layers.html)

## 오른손의 공통 Digit·Sign·Function 배열

| 오른손 물리 키 | `D` 홀드 · Digit | `S` 홀드 · Sign | `F` 홀드 · Function |
| --- | --- | --- | --- |
| `7 / 8 / 9` | `=`, `/`, `*` | `:`, `+`, `\` | **F10 / F11 / F12** |
| `U / I / O` | 7 / 8 / 9 | `&`, `*`, `=` | F7 / F8 / F9 |
| `J / K / L` | 4 / **5** / 6 | `$`, `%`, `^` | F4 / **F5** / F6 |
| `M` / 쉼표 / 마침표 | 1 / 2 / 3 | `!`, `@`, `#` | F1 / F2 / F3 |
| 오른손 엄지 2 | 0 | 한/영 상속 | 한/영 상속 |

숫자패드 1–9와 F1–F9는 아홉 자리가 모두 같다. 중앙 `K`는 Digit에서 5, Sign에서 `%`, Function에서 F5다. F10–F12는 같은 세 열 위에 연결해 12개가 검지·중지·약지의 4×3 블록 안에 들어간다.

Function을 연 뒤 왼손으로 수정키를 잡고 오른손으로 F키를 친다. 왼손 Ctrl과 오른손 `K`는 Ctrl+F5, 왼쪽 엄지 Alt와 오른손 `J`는 Alt+F4다. 왼손 `Q`에 Ctrl+Shift를 배정해 새끼손가락 하나로 둘을 잡을 수 있다. `Q`와 오른손 `8`은 Ctrl+Shift+F11이며, 왼쪽 엄지 Alt를 추가하면 세 수정키를 함께 쓴다.

Digit 숫자열의 `6/7/8/9/0`은 **Num Lock / 등호 / 나눗셈 / 곱셈 / 뺄셈**이다. 등호는 일반 `=`라 Shift를 곁들이면 `+`다. `P`와 `;`는 숫자패드 전용 `+`, 오른손 엄지 2번은 `KP0`, 따옴표는 `KP Enter`, 슬래시는 `KP .`다. 오른손 엄지 1번은 일반 Enter다. Digit의 `Y/H/N`은 Esc·Tab·Delete다. [K5 Superwork 숫자패드 설정](../src/kanata.kbd)

## Sign과 SpaceFn

| 물리 입력 | 동작 | Vial 키코드 | 니모닉 |
| --- | --- | --- | --- |
| SpaceFn+N | 이전 탭 · `Ctrl+Shift+Tab` | `C_S(KC_TAB)` | **Negative Move Tab** |
| SpaceFn+M | 다음 탭 · `Ctrl+Tab` | `LCTL(KC_TAB)` | **Move Tab** |

왼쪽 엄지 1로 SpaceFn을 연 뒤 오른손으로 N 또는 M을 누른다. 각 키가 수식키까지 함께 보낸다. 앱에 따라 탭 순서 또는 최근 사용 이력을 따른다. Ctrl을 계속 누른 채 전환하려면 왼쪽 Ctrl도 잡는다. 이때 T는 Ctrl+Tab, U/O는 Ctrl+Page Up/Down이다.

### S를 홀드한 기호 입력

Space를 놓고 왼손 약지로 `S`를 150ms 이상 잡는다. **왼손 검지의 홈 위치 F가 빼기, 바로 아래 V가 밑줄**이다. `->`는 S를 계속 잡고 왼손 F, 오른손 슬래시 순으로 누른다. `_`는 V만 눌러 입력하며 Shift를 추가할 필요가 없다.

| 물리 키 | Sign 출력 | Vial 키코드 | SpaceFn에서의 동작 |
| --- | --- | --- | --- |
| `F` | `-` | `KC_MINUS` | Backspace |
| `V` | `_` | `LSFT(KC_MINUS)` | 붙여넣기 · Shift+Insert |
| `8` | `+` | `LSFT(KC_EQUAL)` | 음량 증가 |
| `O` | `=` | `KC_EQUAL` | Page Down |

Base에서 F를 먼저 홀드하면 Function이 열린다. 빼기를 입력할 때는 **S를 먼저 홀드**한다. S를 놓으면 F의 탭·홀드와 일반 V 입력으로 돌아온다. 일반 글쓰기 중 `sf`나 `sv`를 입력할 때는 S를 150ms 전에 놓는다.

오른손의 **물리 8**은 더하기, **Digit 8 위치인 I**는 별표다. Digit 1–8의 기호와 괄호 네 쌍은 그대로다. Digit 0인 오른손 엄지 2는 Base의 한/영을 상속한다.

```text
물리 키                       Sign 출력
6  7  8  9  0  Backspace      (  :  +  \  )  Backspace
Y  U  I  O  P  \              [  &  *  =  ]  `
H  J  K  L  ;  '              {  $  %  ^  }  Delete
N  M  ,  .  /  Shift          <  !  @  #  >  Shift
```

네 줄 모두 **검지 쪽에서 열고 새끼손가락 쪽에서 닫는다**. `6/0`은 소괄호, `Y/P`는 대괄호, `H`와 세미콜론은 중괄호, `N`과 슬래시는 꺾쇠다. 소괄호는 홈열에서 맨 윗줄로 옮겨 손을 더 뻗게 된다. 소괄호만 필요하면 Base에서 왼쪽·오른쪽 Shift를 짧게 눌러 `(`와 `)`를 입력할 수 있다.

Sign에서 Shift 없이 직접 입력하는 기호는 왼손 2개와 오른손 21개로 총 23개다. 각 기호에 전용 자리가 하나씩 있다. `Shift+F`로도 밑줄을, `Shift+O`로도 더하기를 입력할 수 있다.

| 물리 키 | Sign | Shift를 더한 Sign |
| --- | --- | --- |
| `O` | `=` | `+` |
| `F` | `-` | `_` |
| `9` | `\` | 파이프 |
| `\` | 백틱 | `~` |

`S`를 유지한 채 아래 순서로 누른다. 화살표는 항상 맨 아래 오른쪽의 닫는 꺾쇠로 끝나고, 비교·대입 연산자는 O의 등호로 끝난다.

| 출력 | 물리 키 순서 | 운지 |
| --- | --- | --- |
| `->` | `F → /` | 왼손 검지 → 오른손 새끼 |
| `=>` | `O → /` | 오른손 약지 → 새끼 |
| `!=` / `<=` / `>=` | `M → O` / `N → O` / `/ → O` | 오른손 검지 또는 새끼 → 약지 |
| `-=` | `F → O` | 왼손 검지 → 오른손 약지 |
| `+=` | `8 → O` | 오른손 중지 → 약지 |

### SpaceFn과 편집 동작

- 왼손 엄지 1로 SpaceFn을 연다. `I/J/K/L`은 방향키, `U/O`는 페이지 이동, `H/;`는 Home·End다. `D/F/G`는 Delete·Backspace·한 줄 선택, `Z/X/C/V`는 실행 취소·잘라내기·복사·붙여넣기다. 복사·붙여넣기는 Superwork의 Ctrl+Insert와 Shift+Insert를 보낸다.
- `SpaceFn+Q/W`는 Superwork 자리의 `[]`다. Shift를 더하면 `{}`다.
- `SpaceFn+1/2/3/4`는 오른쪽 Win / 전체 선택 / 이전 앱 / 다음 앱, `SpaceFn+6`은 Caps Lock, `SpaceFn+7/8/9`는 음량 감소 / 증가 / 음소거, `SpaceFn+0`은 Scroll Lock이다. `SpaceFn+Tab`은 Menu, `SpaceFn+P/B/Esc`는 Print Screen / Pause / 작업 관리자다. 공백 반복은 `SpaceFn+S`다.
- Ctrl+Alt+Delete를 보낼 때는 왼쪽 Ctrl과 엄지 Alt를 잡고 `S`로 Sign을 연 뒤 오른쪽 끝의 따옴표 자리를 누른다.

## Action과 숫자패드의 대응

`A`를 홀드하면 오른손으로 아래 11개 동작을 조작한다. 오른손 엄지 2번을 잡은 채 `I/J/K/L`을 누르면 왼쪽 버튼 드래그다. 숫자패드의 세로로 긴 `+`에 대응하는 `P`와 `;`는 모두 오른쪽 클릭이다. [K5 Superwork 설정](../src/kanata.kbd) · [Silakka54 Mouse Keys 설정](https://github.com/Squalius-cephalus/silakka54/blob/e346ee1/firmware/keyboard.json)

| 숫자패드 | Silakka54 물리 키 | Action 출력 |
| --- | --- | --- |
| `7 / 8 / 9` | `U / I / O` | 휠 위 / 포인터 위 / 휠 아래 |
| `4 / 5 / 6` | `J / K / L` | 포인터 왼쪽 / 아래 / 오른쪽 |
| `1 / 2 / 3` | `M` / 쉼표 / 마침표 | 뒤로 / 가운데 클릭 / 앞으로 |
| `0` | 오른손 엄지 2번 | 왼쪽 클릭 |
| `+` | `P` 또는 `;` | 오른쪽 클릭 |

## 겹쳐 누를 때의 판정

초기 설계에서는 Silakka54 v1.4 공개 시점의 Vial QMK 판정 코드 `1638f5da`로 일반 입력 709개와 Sign 입력 30개를 재생했다. Sign에서는 좌우 Shift와 기호 키의 조합을 확인했다. 아래 시각은 재생에 사용한 값이다. 키 스캔·USB 지연과 Windows 두벌식 조합은 실물 검증 항목이다. [Vial QMK 판정 코드](https://github.com/vial-kb/vial-qmk/blob/1638f5da2bc312b2be3df3a275ccd381ff0c735f/quantum/action_tapping.c) · [QMK Space Cadet](https://docs.qmk.fm/features/space_cadet)

- `A/S/D/F`는 150ms 전에 떼면 글자를 전송한다. 528개 겹친 입력 순서에서 짧은 탭들의 누름 순서가 유지됐다. `D↓ K↓ K↑ D↑`에서 `D`를 95ms에 떼면 두벌식 `아`에 해당하는 `D`와 `K`가 그때 순서대로 전송된다.
- `Ctrl+A/S/D/F`는 Ctrl을 먼저 누른 뒤 150ms 전에 대상 키를 떼면 단축키로 전달된다. Ctrl을 먼저 떼는 경우도 포함해 확인했다. 대상 키를 150ms 이상 누르면 해당 레이어가 열린다. `Alt+Tab`은 Tab을 **누르는 순간** 전송된다.
- `D`를 165ms까지 잡은 위 `아` 예시에서 150ms 설정은 `KP5`를 보냈고, 180ms 설정은 `D`와 `K`를 보냈다. 180ms는 150–179ms의 탭을 살리고 의도한 레이어 진입을 30ms 늦춘다. 150ms는 K5 Superwork의 SpaceFn과 맞춘 공통 기준값이다. [K5 Superwork 설정](../src/kanata.kbd) · [QMK Tapping Term](https://docs.qmk.fm/tap_hold#tapping-term)
- `Quick Tap Term`과 `Flow Tap Term`은 0이다. `Permissive Hold`, `Hold On Other Key Press`, `Retro Tapping`, `Chordal Hold`는 꺼 두었다. 다음 글자가 겹쳐 눌려도 홀드를 앞당기지 않으며, 공백을 탭한 직후 SpaceFn을 다시 잡을 수 있다. [QMK 탭·홀드 판정](https://docs.qmk.fm/tap_hold#tap-or-hold-decision-modes)

**기존 조합의 주의점**도 그대로다. 두벌식 ‘우’를 칠 때 D를 150ms 이상 잡은 채 N을 겹쳐 누르면 Digit의 Delete가 나갈 수 있다. `SpaceFn+G`로 줄을 선택할 때는 먼저 수식키를 놓는다. Ctrl이 남아 있으면 문서 전체가 선택될 수 있고, SpaceFn을 연 뒤 Shift와 G를 짧게 조합하면 숫자 9 또는 닫는 괄호가 추가될 수 있다.

## 100점 평가

| 평가 항목 | 배점 | 현재안 | 측정 기준 |
| --- | ---: | ---: | --- |
| 레이어 접근 | 20 | 20 | Base 한 단계 5, 왼손 홀드·오른손 주 조작 5, 홈열 네 이름 4, 활성 레이어의 전환 차단 5, 판정 설정 1 |
| 학습 이식성 | 14 | 14 | 기본 자리 12/12, K5와 공유하는 SpaceFn 경로 34/34, Digit과 Sign의 위치 대응 8/8, 기존 F 수정키 자리 |
| 엄지 | 12 | 12 | 양쪽 1번, Win·Alt·한/영의 위치, 직접 반복 가능한 Backspace |
| F키·숫자패드 | 16 | 16 | 오른손 4×3 F 블록, 1–9 위치 대응, 왼손 수정키 조합 84/84, 숫자패드 제어키 |
| 코딩·글쓰기 | 12 | 10.58 | 기본 출력, 탭·홀드 글자 비율, 단축키 즉시 입력, 오른손 기호 23/25개, 양 끝의 괄호 4/4쌍, 교대 운지 7/7개, 이동 비용 |
| Superwork 기능 | 8 | 8 | ANSI 기본 출력 87/87, 편집·음량, 마우스 11개 |
| Vial 파일 | 8 | 8 | UID·매트릭스·8개 슬롯, 동적 항목과 한 줄 선택 매크로 |
| 실물 | 10 | 미채점 | 손가락 도달성, 타건 시점, 한국어 IME, 드래그 |
| **합계** | **100** | **88.58** | 오프라인 배점 90점 |

`A/S/D/F` 도입으로 왼손 홀드·오른손 주 조작 경로는 4개에서 5개, 숫자와 F키가 일치하는 자리는 0개에서 9개가 됐다. C·JavaScript·Java·Python·한영 글쓰기 예시에서는 글자 키 602타 중 113타가 탭·홀드 판정을 거친다. `S/G`를 쓰던 설계는 46타였다. `Alt+Tab`은 누름 즉시 전송되며, `Ctrl+A/S/D/F`의 대상 키는 탭을 뗄 때 전송된다.

Sign의 학습 이식성 3점은 Digit 1–8과의 대응으로 계산한다. 코딩·글쓰기 중 반대손 조작 3점은 S를 잡은 손의 반대편에서 입력할 수 있는 기호의 비율로 계산한다. Shift 조합을 포함한 25종 중 빼기와 밑줄을 제외한 23종이 오른손에 있다. 이전에는 한 기호라도 왼손에 있으면 이 3점 전체를 잃었다. 기준이 달라 이전 총점과 직접 비교하기 어렵다.

괄호 네 쌍과 위 연산자 일곱 개 모두 서로 다른 손가락으로 이어 입력할 수 있다. 이동 비용 계산은 좌우 손가락을 구별한다. 홈열에서 벗어난 행 수에 안쪽 열 1, 바깥 여섯째 열 0.5, 추가 Shift 1, 같은 손가락의 다른 키로 이동할 때 2를 더한다. 예시별 기호 한 타당 비용을 구한 뒤 다섯 값을 평균한다.

왼손 F·V와 숫자패드 대응, 괄호를 고정하고 `7·8·9·O`의 `: + \ =`를 바꿔 놓은 24개 중 14개가 일곱 연산자의 교대 운지를 만족했다. 확정 배치의 예시 이동 비용은 1.6914다. 물리 7과 8을 교환하면 표본 최솟값인 1.6811이 나온다. 검사에서는 이 값을 비교용으로만 쓰고 물리 7의 콜론과 8의 더하기를 별도로 검증한다. 비용은 실측 입력 속도와 다르다.

## Sign 변경 검증

[Vial 0.7.5의 저장·복원 코드](https://github.com/vial-kb/vial-gui/blob/v0.7.5/src/main/python/protocol/keyboard_comm.py#L369-L440)로 가상 장치에 키맵을 불러와 다시 저장하고 이전 배치로 복원했다. 8개 레이어 432자리 중 Sign의 F(`0x002D`), V(`0x022D`), 물리 8(`0x022E`)만 바뀌었다. 나머지 429자리와 UID, 빈 칸, 설정 26개, 매크로는 동일했다. 도면의 324개 키코드와 Sign의 기호·색상·Digit 위치 표시를 대조했다.

- Vial QMK의 탭·홀드 판정 코드를 사용한 모의 입력에서 Base와 다섯 레이어의 319개 입력을 비교했다. 316개가 같고 Sign의 세 자리만 달라졌다. SpaceFn의 F·V·8은 각각 Backspace·붙여넣기·음량 증가를 유지했다.
- 직접 입력 기호 23개를 순서대로 누른 조합 529건과 서로 다른 두 키를 겹쳐 누르고 해제 순서를 바꾼 1,012건을 검사했다. 좌우 Shift를 더한 뒤 등호를 입력한 46건과 세 키의 150ms 경계 및 해제 순서 42건도 통과했다.
- ASDF와 다른 글자의 짧은 겹침 600건, SpaceFn+N/M과 Ctrl 조합 및 해제 순서 112건, F키 단독·수식키 조합 96건을 재검사했다. 실물에서의 피로도와 한국어 IME 동작은 별도 확인 대상이다.

## 이전 변경 이력 · SpaceFn 탭 전환

SpaceFn의 오른쪽 행은 바깥쪽부터 저장된다. 0부터 세면 레이어 1의 8행 5열이 N(`0x032B`), 8행 4열이 M(`0x012B`)이다. 당시 변경된 입력은 319개 중 두 자리였다. 이후 Sign을 재배치한 뒤에도 두 탭 단축키와 Digit의 N(Delete), SpaceFn에서 상속하는 양쪽 Shift, 150ms 홀드 설정을 유지했다.

아래 명령은 저장된 키맵·도면·평가 기준을 검사한다. 모의 입력 재생은 별도로 수행했다.

```powershell
node test/silakka54-layout.mjs
```

## Vial에 적용

1. Vial에서 장치를 선택한 뒤 **File → Save current layout**으로 현재 배치를 저장한다.
2. **File → Load saved layout**에서 `silakka54-superwork.vil`을 연다. Silakka54 백업의 UID `4FD0485797A5D097`, 10×6 매트릭스, Vial 프로토콜 6, 레이어 슬롯 8개를 사용했다. 불러오기는 레이어·Vial 설정·매크로를 포함한 백업 항목을 덮어쓴다. [Silakka54 Vial 구성](https://github.com/Squalius-cephalus/silakka54/blob/e346ee1/firmware/keymaps/vial/config.h) · [Vial 복원 동작](https://github.com/vial-kb/vial-gui/blob/v0.7.5/src/main/python/protocol/keyboard_comm.py)
3. Kanata를 종료하고 브라우저에서 탭을 세 개 연 뒤 가운데 탭에서 SpaceFn+N으로 이전 탭, SpaceFn+M으로 원래 탭에 돌아오는지 확인한다. Space를 놓고 편집기에서 N/M은 일반 글자, S를 홀드한 N/M은 `<`와 `!`가 되는지 확인한다.
4. 영문 입력 상태에서 S를 홀드하고 `F V 8 O`로 `-_+=`를 입력한다. `F /`로 `->`, `O /`로 `=>`, `F O`로 `-=`, `8 O`로 `+=`를 확인한다. 이어 `M , . J K L U I`로 `!@#$%^&*`, `6 0 Y P H ; N /`로 `()[]{}<>`를 확인한다. S를 놓은 뒤 F, V, 8을 짧게 누르면 `fv8`이 입력된다.
5. Win+E, 한/영 직후의 첫 글자, Ctrl+A/S/D/F와 Alt+Tab을 확인한다. 이어 `D+K`의 5와 `F+K`의 F5, 왼쪽 Ctrl을 곁들인 Ctrl+F5, 두 우클릭 자리와 드래그, 공백 탭 직후 SpaceFn 재진입을 확인한다. 기존 배치는 처음 저장한 `.vil`로 복원할 수 있다. [Silakka54 공식 Vial 안내](https://github.com/Squalius-cephalus/silakka54/wiki/Firmware-Update)
