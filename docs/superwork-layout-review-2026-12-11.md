# Superwork 키보드 레이아웃 통합 평가

2026년 12월 11일 최초 평가 · 12월 13일 실사용 운지 및 K5 단축키 반영 · Keychron K5 Pro ANSI 108키 · Kanata v1.12.0 · 영문 QWERTY / 한글 두벌식

## 1. 종합 판정

**단축키 변경 전 평가 점수는 90.2 / 100점**이다. N/M 및 물리 Insert 변경 후에는 별도로 재채점하지 않았다. 사용자가 왼손 엄지로 SpaceFn을 잡고 왼손 새끼손가락으로 물리 Caps Lock의 Ctrl을 쓰는 조건에서 타이밍을 제외한 점수다. 타이밍까지 포함한 종합점수는 **86.75 / 100점**이다. [전체 채점표](#2-평가-설계와-채점) · [타이밍 제외 산식](#9-타이밍-제외-조건의-재평가)

**물리 Caps Lock은 두 레이어에서 같은 Ctrl 자리다.** 사용자는 왼손 엄지로 Space를 누른 채 물리 왼쪽 Ctrl에 닿으려면 손목을 일부러 꺾어야 해서, SpaceFn에서 Ctrl이 필요할 때 거의 항상 물리 Caps Lock을 쓴다고 설명했다. 이 운지에서는 Ctrl을 누르는 손가락과 위치를 그대로 두고 오른손으로 글자 입력과 탐색을 오갈 수 있다. [실행 설정](../src/kanata.kbd#L20-L38) · [사용자 운지 기록](layout-audit-v1.12.0.md#2-손-이동-손가락-분담-학습-비용)

- 줄 복사는 5회에서 3회, 그 텍스트를 다음 줄 끝에 붙여넣는 작업은 9회에서 6회로 줄었다. 오른쪽으로 한 칸만 이동할 때는 물리 방향키가 1회, SpaceFn 경로가 2회다. 비교한 편집 과제 여섯 건에서 눌림은 30회에서 28회, 분리된 탐색 블록을 쓰는 구간은 7회에서 0회로 바뀌었다. 과제와 계산법은 [3절](#3-편집-탐색-개발-과제에서의-비용)에 적었다.
- 타이밍을 제외하면 **줄 선택 범위의 일관성**이 첫 개선 과제다. 물리 Caps Lock으로 Ctrl을 누른 채 SpaceFn의 G를 치면 매크로가 Ctrl을 이어받아 선택 범위가 문서 전체로 넓어질 수 있다. 이번 점수는 현행 줄 선택 동작을 반영했다. [5절의 재현 결과](#5-입력-판정과-조합-재현)
- 타이밍을 포함하면 SpaceFn 진입과 괄호 탭도 영향을 준다. Space를 일찍 놓으면 의도한 방향키가 공백과 글자로 출력될 수 있고, 양쪽 Shift를 겹치면 여는 괄호가 빠졌다. [8절의 개선 우선순위](#8-개선-우선순위와-최종-판단)

최초 평가 기준은 `7217e9d9920d692f9cb11402dca9fdf6bad756b0`다. [현재 설정](../src/kanata.kbd)에서 `Fn+N`은 **Negative Move Tab**(`Ctrl+Shift+Tab`), `Fn+M`은 **Move Tab**(`Ctrl+Tab`)이다. 물리 Insert 단독은 줄 선택이며 수식키를 누르면 원래 Insert 조합을 보낸다. [12월 13일 운지 비교와 검증](k5-pro-shortcuts-2026-12-13.md)에서 변경 전후의 차이를 확인할 수 있다.

## 2. 평가 설계와 채점

주 평가 대상은 K5 Pro의 108개 물리 입력을 받는 Kanata 프로필이다. 비교 기준은 같은 ANSI 물리 배열에서 표준 키코드를 그대로 보내는 QWERTY·두벌식이다. Windows의 일반 편집기·IDE·터미널을 주요 사용 환경으로 잡았다. Linux 앱의 기본 바인딩과 ANSI TKL·60%는 해당 입력 경로를 대조했다. 60%는 좌상단 백틱과 오른쪽 Ctrl을 포함한 프로젝트의 ANSI 61키 기준이다. 사용자가 밝혔던 왼엄지 Space 운지와 왼쪽 Ctrl의 일반 동작을 중시하는 조건을 적용했다. VIA와 Silakka54는 별도 프로필이다. [기준 도면](../assets/ANSI_104_Keyboard_Layout_Diagram_with_Form_Factor.svg) · [프로젝트의 기존 평가](layout-audit-v1.12.0.md) · [실행 프로필](../README.md#run-on-windows)

이 절은 타이밍을 포함한 채점표다. 세부 등급은 0부터 4까지다. 배점에 등급을 곱하고 4로 나눴다. **4**는 해당 요구를 충분히 충족하며 최적화 항목에서는 명확한 이점까지 보여 준다. **3**은 유효한 주 경로가 있고 반복 사용에서 고려할 제약이나 트레이드오프가 있다. **2**는 일부만 충족해 일상적으로 우회가 필요하다. **1**은 제한적 경로만, **0**은 해당 경로가 없다. 한 가지 문제는 원인에 해당하는 항목에만 감점했다. 예를 들어 Shift 탭 유실은 입력 판정에, 중괄호 경로의 추가 누름은 기호 효율에 반영했다.

| 평가 영역 | 배점 | 득점 | 판단 기준 |
| --- | ---: | ---: | --- |
| 편집·탐색·개발 동작 | 22 | **22** | 지속 편집에서의 배치와 명령 접근성 |
| 문자·기호·한영 입력 | 18 | **16.5** | 기본 입력 보존, 코드 구두점, 입력기 전환 경로 |
| 입력 판정과 조합의 일관성 | 30 | **23.75** | 겹침·누름 순서·버퍼링·수식키 상태에 대한 예측 가능성 |
| 운지와 학습 | 16 | **12** | 양손 분업, 홈 포지션, 키를 떠올리기 쉬운 정도 |
| 표준 코드와 앱 호환성 | 14 | **12.5** | 폼팩터별 키코드와 실제 명령의 의미 |
| **합계** | **100** | **86.75** | **타이밍을 포함한 종합점수** |

| 세부 기준 | 배점 | 등급 | 득점 | 판정 근거 |
| --- | ---: | ---: | ---: | --- |
| 방향·줄·단어·페이지 이동 및 선택 | 10 | 4 | 10 | IJKL과 인접 키에 모였으며 Shift 선택이 된다. K5의 직접 경로도 쓸 수 있다. |
| 편집 명령의 묶음 실행 | 8 | 4 | 8 | G/C/V와 D/F를 같은 진입에서 사용한다. 줄 선택·복사·붙여넣기에 구체적인 누름 절감이 있다. |
| IDE·기능키 접근 | 4 | 4 | 4 | F1–F12 숫자열 대응과 Shift·Ctrl 조합이 60%에도 이어진다. |
| QWERTY·두벌식 기본 경로 | 8 | 4 | 8 | 표준 물리 입력으로 US ANSI의 출력 가능 ASCII 95개를 만들었다. 영문과 두벌식 자모 스트림도 일치했다. |
| 프로그래밍 기호의 입력 비용 | 6 | 3 | 4.5 | 소괄호와 일부 도달 거리가 개선된다. 대괄호·중괄호·연산자의 독립 입력은 원래 키가 더 적은 누름을 요구한다. |
| 한/영·한자 키코드 | 4 | 4 | 4 | 대상 Windows IME에서 쓰는 오른쪽 Alt와 오른쪽 Ctrl의 탭 코드를 각각 낸다. |
| Space 탭과 SpaceFn 진입 | 8 | 3 | 6 | 열린 레이어에서 연속 사용은 안정적이다. 진입이 확정되기 전에 누른 키는 보류되며, Space를 일찍 떼면 공백과 Base 문자가 출력된다. |
| Shift 탭과 일반 Shift | 5 | 3 | 3.75 | 일반 Shift 조합은 빠르게 성립한다. 괄호 탭은 다음 키와 겹칠 때 Shift로 전환된다. |
| Ctrl의 레이어 전후 일관성 | 5 | 4 | 5 | 물리 Caps Lock은 Base와 SpaceFn에서 모두 왼쪽 Ctrl을 보낸다. Base의 물리 왼쪽 Ctrl도 일반 단축키에 그대로 쓸 수 있다. |
| 오른쪽 Alt·Ctrl의 빠른 조합 | 4 | 3 | 3 | 전환용 탭이 있다. 새 Shift·Ctrl 기능은 150ms 홀드가 필요해 빠른 수식키 운지에 진입 비용이 있다. |
| 줄 선택 매크로의 이벤트 순서 | 5 | 3 | 3.75 | 일반 순차 입력은 동작한다. 활성 수식키가 남거나 다음 키와 매우 짧게 겹치면 출력 조합이 달라진다. |
| 음량 콤보와 텍스트의 공존 | 3 | 3 | 2.25 | 20ms와 100ms 조건으로 오발을 억제한다. 조건을 벗어난 음량 시도는 원래 문자를 보내며, 유휴 뒤 겹친 입력은 콤보가 될 수 있다. |
| 손가락 배정과 손 이동 | 10 | 3 | 7.5 | 엄지와 오른손 탐색의 분업이 좋다. 왼쪽 편집·수식키를 겹칠 때의 동측 부하와 긴 키 도달은 남는다. |
| 회상과 일관성 | 6 | 3 | 4.5 | 역T, 숫자열, Z/X/C/V에 규칙이 있다. Y의 Insert와 대괄호의 창 전환은 위치를 익혀야 한다. N/M의 탭 전환은 이번 채점 이후 변경됐다. |
| 기준 ANSI 키코드의 접근 | 6 | 4 | 6 | K5 표준 104/104, 기준 TKL·60% 87/87에 도달한다. |
| 앱·운영체제의 기능 의미 | 6 | 3 | 4.5 | Windows용 편집·클립보드와 잘 맞는다. 터미널 계열, IME 종류, 줄 경계와 시스템 동작은 환경별 조건이 있다. |
| K5 추가 위치와 숫자패드 | 2 | 4 | 2 | 네 키를 편집에 사용하고 숫자패드에 마우스 11동작을 격리하면서 표준 숫자패드 코드를 제공한다. |

종전 문서의 91점은 60%·TKL을 기준으로 네 영역에 각 25점을 준 결과다. 이번 평가에서는 108키 K5에서의 작업 비용과 실제 이벤트 순서를 함께 반영하고 입력 판정에 30점을 배정했다. 세부 등급을 고정한 채 편집 비중을 늘린 배점 `32/16/26/14/12`에서는 **88.5점**, 빠른 한영 혼용과 조합 안정성을 중시한 배점 `16/20/38/14/12`에서는 **85.6점**이다. 이 범위는 사용 비중을 달리했을 때의 점수 변화다. [기존 평가의 배점](layout-audit-v1.12.0.md#배점과-판정)

## 3. 편집, 탐색, 개발 과제에서의 비용

`Fn`은 물리 Space를 홀드한 상태다. 괄호 안의 키는 해당 수식키나 레이어를 잡은 상태에서 순서대로 누른다. 물리 키를 누르는 순간을 1회로 세며, 유지한 수식키와 SpaceFn은 진입할 때 한 번만 센다. **분리 블록 구간**은 문자·숫자 영역과 별도로 놓인 탐색 블록이나 F열에서 연속으로 키를 쓰는 구간 수다. 그 사이의 수식키는 구간을 나누지 않는다. 이는 손을 옮기는 부담을 비교하는 대리 지표이며 손의 이동 거리나 소요 시간은 실물에서 따로 측정할 항목이다. 손 이동과 타건은 각각의 비용으로 다뤘다. [Card·Moran·Newell의 키 입력 모델](https://iiif.library.cmu.edu/file/Newell_box00072_fld05107_doc0001/Newell_box00072_fld05107_doc0001.pdf) · [Feit 외의 일상 타이핑 연구](https://userinterfaces.aalto.fi/how-we-type/resources/HowWeType_CHI16.pdf)

줄 과제에서는 줄이 화면에서 접히지 않으며 들여쓰기가 없다고 가정했다. 편집기는 Home·End와 두 종류의 클립보드 바인딩을 지원한다. 표의 앞 여섯 행은 서로 독립적으로 시작한다. Superwork 열은 과제당 새 SpaceFn 홀드 한 번을 포함한 경로다. 오른쪽 방향키 등 물리 경로가 제공되는 경우 그대로 선택할 수 있다. [SpaceFn 정의](../src/kanata.kbd#L30-L38) · [VS Code Windows 바인딩](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.win.json)

| 과제 | 표준 ANSI | Superwork | 물리 누름 | 분리 블록 구간 |
| --- | --- | --- | ---: | ---: |
| 오른쪽 한 칸 | `→` | `Fn+L` | 1 → 2 | 1 → 0 |
| 줄 앞 기준으로 세 칸 이동 후 Backspace | `Home, →, →, →, Backspace` | `Fn+(H, L, L, L, F)` | 5 → 6 | 1 → 0 |
| 현재 위치에서 두 줄 위와 왼쪽 한 칸까지 선택 | `Shift+(↑, ↑, ←)` | `Fn+Shift+(I, I, J)` | 4 → 5 | 1 → 0 |
| 왼쪽으로 두 단어 이동 후 다음 한 단어 선택·삭제 | `Ctrl+(←, ←, Shift+→), Backspace` | `Fn+(쉼표, 쉼표, Shift+마침표, F)` | 6 → 6 | 1 → 0 |
| 줄바꿈을 제외한 현재 줄 내용 복사 | `Home, Shift+End, Ctrl+C` | `Fn+(G, C)` | 5 → 3 | 1 → 0 |
| 같은 내용을 다음 줄 끝에 붙여넣기 | `Home, Shift+End, Ctrl+C, ↓, End, Ctrl+V` | `Fn+(G, C, K, 세미콜론, V)` | 9 → 6 | 2 → 0 |
| **편집 여섯 과제의 합** |  |  | **30 → 28** | **7 → 0** |
| 디버거에서 건너뛰기, 두 번 진입, 빠져나오기 | `F10, F11, F11, Shift+F11` | `Fn+(0, -, -, Shift+-)` | 5 → 6 | 1 → 0 |
| 소괄호 한 쌍 | `Shift+(9, 0)` | `왼쪽 Shift 탭, 오른쪽 Shift 탭` | 3 → 2 | 0 → 0 |
| 중괄호 한 쌍 | `Shift+([, ])` | `Fn+오른쪽 Shift+(Q, W)` | 3 → 4 | 0 → 0 |

여섯 과제의 합은 단발 조작과 줄 복사 계열을 동일한 횟수로 실행한 경우다. 줄 복사 계열 두 건에서 5회가 줄고, 나머지 편집 네 건에서는 3회가 늘었다. 작업 시간이 줄어드는 정도는 **한 번 진입해 얼마나 연속으로 처리하는지**와 자주 쓰는 앱에 달려 있다. 물리 K5에서는 F5 한 번이나 Backspace 한 번을 직접 칠 수 있다. 60%에서는 SpaceFn으로 독립 블록을 대체하는 가치가 더 크다. VS Code의 빈 선택 상태 `Ctrl+C`나 `Shift+Alt+↓`처럼 줄 전체를 다루는 앱 명령을 자주 쓰면, 키보드의 줄 선택 매크로가 주는 추가 이득은 줄어든다. [VS Code 기본 키 바인딩](https://code.visualstudio.com/docs/reference/default-keybindings) · [디버거 키 바인딩](https://code.visualstudio.com/docs/debugtest/debugging)

수식키를 모두 떼고 물리 Insert를 누르면 `Fn+G`와 같은 줄 선택이 실행된다. F13–F16 위치의 전체 선택·복사·붙여넣기·Backspace는 각 1회에 실행된다. 숫자패드 또는 오른쪽 블록에 이미 손이 있을 때 가치가 높다. 문자 입력 도중에는 SpaceFn이나 기존 단축키가 더 가까운 경우가 많다. [Base 정의](../src/kanata.kbd#L20-L28)

### 손가락과 기억

| 강점 | 비용이 남는 위치 |
| --- | --- |
| **왼엄지와 오른손 분업.** IJKL은 오른손의 중지·검지·중지·약지에 놓이고, H와 U/O도 인접한다. 커서를 움직인 뒤 바로 이어 타이핑하기 좋다. | 줄 끝의 세미콜론은 오른새끼, 단어 이동의 쉼표·마침표는 아래 행이다. Ctrl·Shift까지 쓰는 선택에서는 수식키를 어느 손으로 잡는지에 따라 부하가 달라진다. |
| **수정 명령의 일관된 묶음.** D/F가 왼중지·검지의 홈 행에 있고 G와 Z/X/C/V를 한 레이어에서 쓴다. 복사와 붙여넣기는 위치가 익숙하다. | 왼엄지로 Space를 잡고 D/F/G나 Z/X/C/V를 누르는 동안 같은 손이 홀드와 연타를 맡는다. 키 코드를 만드는 양손 분업과 반복 홀드에 관한 체감은 개인 운지에 의존한다. |
| **숫자열·형태·이름을 이용한 기억.** 숫자열 F1–F12, IJKL 역T, H–Home, P–Print Screen, B–Break에 더해 N/M은 Negative Move Tab / Move Tab으로 기억한다. | Y–Insert, Tab–Menu와 대괄호의 창 전환은 위치를 익혀야 한다. Vim의 J/K/L 방향 습관과 SpaceFn의 J/K/L은 서로 다른 대응을 쓴다. [Vim 방향 이동](https://vimhelp.org/motion.txt.html#left-right-motions) |
| **틸드의 교차 손 경로.** 왼엄지 Fn과 물리 백슬래시를 사용하면 백틱이 나오고 Shift를 더해 틸드를 칠 수 있다. 좌상단 백틱에도 원래 경로가 있다. | 물리 백슬래시 위치도 오른새끼가 닿는 자리다. 사용자가 불편을 느꼈던 왼쪽 Shift와 좌상단 틸드 조합에는 대안이 생겼다. 손목 부담의 크기는 실물 비교가 필요하다. |

## 4. 프로그래밍 기호와 한영 본문

### 대표 문자열 재생

아래 예문을 표준 키코드 설정과 Superwork에 같은 물리 키 순서로 주입했다. 영문 대소문자와 US ANSI 기호는 숫자열·구두점·Shift의 표준 경로를 썼다. 두벌식은 음절을 자모로 풀고 겹모음·겹받침을 실제 입력 키로 분해했다. 공백과 구두점을 포함하고 Shift는 연속해서 필요한 구간에서 유지했다. 추적한 결과는 **문자와 Shift의 키코드 스트림**이다. Windows IME가 확정한 조합 결과는 별도 검증 항목이다. [Microsoft Korean IME](https://learn.microsoft.com/en-us/globalization/input/korean-ime)

두 입력 간격은 `유지 34ms / 다음 키까지 72ms`와 `유지 63ms / 다음 키까지 48ms`다. 후자는 서로 다른 키를 15ms 겹친다. 같은 키가 연속할 경우에는 직전 키를 뗀 뒤 재입력했다. 여섯 샘플에서 두 간격 모두 기준과 동일한 문자 스트림을 얻었다. 간격은 경로를 재현하기 위해 선택한 합성 입력값이다. US ANSI의 출력 가능 ASCII 95개도 각각 재생했으며, 같은 두 간격의 95자 연속 입력에서도 의도한 문자와 일치했다.

| 종류 | 입력 | 기본 문자 키 + Shift 누름 |
| --- | --- | ---: |
| 영문 | Please check the draft (v2). Then share it with Mia. | 52 + 5 = 57 |
| 두벌식 | 회의록을 꼼꼼히 읽고, 꽤 빠르게 고쳤습니다. 오늘 다시 확인해요. | 78 + 5 = 83 |
| C | `if (buf[i] != 0) { putchar(buf[i]); }` | 37 + 7 = 44 |
| JavaScript | ``const line = `${user.name}: ${items[0] ?? "n/a"}`;`` | 50 + 6 = 56 |
| Python | `return data["items"][i - 1] if 0 <= i < len(data) else None` | 59 + 7 = 66 |
| 셸 | SSH 인자, 홈 경로, 파이프를 포함한 아래 입력 | 51 + 5 = 56 |

```sh
ssh -p 2222 dev@host "grep -n foo ~/app.log | head"
```

소괄호는 표준 Shift+숫자와 Shift 탭 양쪽을 쓸 수 있다. Shift 탭은 손을 숫자열로 보내지 않고 한 쌍을 두 번의 입력으로 끝낸다. `[]`는 Base 두 번, 단독 SpaceFn 경로 세 번이고 `{}`는 Base 세 번, 단독 SpaceFn 경로 네 번이다. 레이어를 이미 홀드했다면 Q/W의 추가 비용은 사라지고 오른새끼가 치던 대괄호를 왼새끼·약지에 나눌 수 있다. `=`·`-`는 Base 숫자열에 있고, 백슬래시는 물리 키와 `Fn+/`에서 쓴다. 숫자열 Shift가 계속 필요한 `!`, `@`, `#` 등과 콜론·밑줄에는 표준 운지를 쓴다. 이 배치의 기호 이득은 **소괄호와 선택 가능한 운지**에 집중된다. 자동 괄호 닫기가 활성화된 편집기에서는 닫는 기호의 직접 입력 횟수 자체가 줄어든다. [Base와 SpaceFn](../src/kanata.kbd#L20-L38)

한글에서 된소리나 Shift가 필요한 모음도 원래 문자 위치 그대로 입력한다. Windows의 한글 101키 종류 1은 오른쪽 Alt와 오른쪽 Ctrl을 각각 한/영과 한자에 쓴다. 두 키를 짧게 누르면 해당 오른쪽 코드를 보내므로 기존 입력 습관을 재사용할 수 있다. 한/영을 전환하고 곧바로 영문 약어·숫자를 섞는 작업의 OS 동작은 해당 IME 설정에 의존한다. 장문의 순수 입력에서 기대할 수 있는 이득은 문자 배정의 변화보다 퇴고할 때의 탐색·삭제 경로에서 나온다. [Microsoft Korean IME](https://learn.microsoft.com/en-us/globalization/input/korean-ime) · [101키 종류별 입력기 설정](https://learn.microsoft.com/ko-kr/answers/questions/4050351/8-1-10)

## 5. 입력 판정과 조합 재현

아래 시간은 고정 리비전의 Kanata WASM에 준 합성 입력과 출력 이벤트의 상대 시각이다. `0/150ms`는 재누름·홀드 설정값이다. 시뮬레이터가 기록한 밀리초는 해당 입력열의 관찰값이며 실물 스캔, USB 전송, Windows나 편집기의 도착 시간은 실측 대상이다. [tap-hold 정의](../src/kanata.kbd#L40-L45) · [동작 별칭](../src/kanata.kbd#L71-L78) · [Kanata v1.12.0 판정 규칙](https://jtroo.github.io/config-1.12.0.html#tap-hold)

### SpaceFn과 공백 입력

- **먼저 누른 키를 버리지 않고 보류한다.** Space를 누른 뒤 100ms에 J를 치고 125ms에 J를 뗀 다음 Space를 200ms까지 잡으면, 시뮬레이터는 약 149ms에 왼쪽 방향키를 냈다. 타깃까지의 간격 100ms 중 일부를 미리 쓸 수 있었다. Space를 110ms에 끝낸 다른 입력열에서는, 65ms에 이미 눌렀던 J가 Space 뒤에 Base의 J로 출력됐다. 레이어 진입 전의 빠른 입력과 실제 공백 타이핑이 같은 물리 제스처를 공유한다.
- **연타보다 새 진입에 비용이 집중된다.** SpaceFn을 연 뒤 J/K/L을 이어 누르면 왼쪽·아래·오른쪽이 순서대로 나왔다. Space를 짧게 탭하고 20ms 뒤 재누른 사례는 공백 한 번과 다음 SpaceFn 입력으로 판정됐다. 공백 연속 입력은 각각 탭하거나 Fn+S 홀드로 수행할 수 있다.
- **Ctrl+Space도 Space의 판정에 참여한다.** 물리 Ctrl을 먼저 잡고 Space를 45ms 탭한 경우 Ctrl+Space가, Ctrl·Shift와 Space를 짧게 조합한 경우 Ctrl+Shift+Space가 출력됐다. Ctrl을 유지하고 Space를 210ms 누른 사례는 Ctrl 이벤트만 내고 SpaceFn으로 진입했다. 사용자가 Space를 길게 누르는 습관이 있다면 VS Code의 자동 완성·매개변수 힌트 호출에도 영향이 있다. [VS Code 단축키](https://code.visualstudio.com/docs/reference/default-keybindings)

Space 별칭만 바꾼 메모리상의 비교에서 다음 결과를 얻었다. `tap-hold-release`는 두 번째 키를 눌렀다 떼는 동작으로 홀드를 조기에 결정하는 옵션이다. 아래 행에서 J 또는 D의 물리 입력과 Space를 놓는 시점은 각 열에서 동일하다. [Kanata tap-hold 변형](https://jtroo.github.io/config-1.12.0.html#tap-hold)

| 합성 입력 | 현행 150ms | 일반 120ms | 일반 90ms | `tap-hold-release` 150ms |
| --- | --- | --- | --- | --- |
| D를 45ms에 누르고, Space를 75ms, D를 85ms에 놓음 | 공백, D | 공백, D | 공백, D | 공백, D |
| D를 60–86ms, Space를 110ms까지 유지 | 공백, D | 공백, D | Delete | Delete |
| D를 60–86ms, Space를 130ms까지 유지 | 공백, D | Delete | Delete | Delete |
| J를 100–125ms, Space를 200ms까지 유지 | ← 약 149ms | ← 약 119ms | ← 약 101ms | ← 약 131ms |

**150ms는 공백 뒤 일반 타이핑을 보호하는 데 근거가 있는 선택이다.** 첫 방향키를 18–48ms 앞당긴 후보들은 일부 공백·문자 입력을 삭제로 바꿨다. 현행에서도 Space를 190ms 유지하고 150ms에 D를 누른 사례에서는 Delete가 나왔다. 실제 위험의 크기는 공백 탭과 레이어 홀드의 지속 시간이 얼마나 겹치는지에 달려 있다.

### Shift, Ctrl, 오른쪽 수식키

| 재현 조건 | 확인한 출력과 의미 |
| --- | --- |
| 두 Shift를 순서대로 탭 | `()`가 나왔다. 왼쪽 Shift를 떼기 전에 오른쪽 Shift를 18ms 뒤 누른 경우 `)`만 나왔다. 왼쪽 Shift가 오른쪽 Shift의 누름을 감지해 일반 Shift로 확정됐기 때문이다. 왼쪽 Shift 탭과 바로 뒤에 올 X가 겹칠 때도 `(x` 대신 Shift+X가 나왔다. |
| Shift를 누르고 곧바로 문자·탐색 | 오른쪽 Shift를 먼저 누르고 20ms 뒤 A를 누르면 Shift+A가 출력됐다. 열린 SpaceFn에서 오른쪽 Shift를 잡고 I를 누르면 Shift+↑가 된다. 적극적인 Shift 판정은 일반 대문자·선택에 유리하다. |
| 물리 Caps Lock과 SpaceFn을 두 순서로 조합 | `물리 Caps Lock → SpaceFn → J`와 `SpaceFn → 물리 Caps Lock → J` 모두 Ctrl+←를 보냈다. I/J/K/L, H/세미콜론, U/O 여덟 키에서 두 순서 모두 의도한 Ctrl 조합을 냈다. |
| 물리 왼쪽 Ctrl의 두 역할 | Base에서 먼저 잡고 Fn+J를 누르면 Ctrl+←가 나온다. SpaceFn을 연 뒤 물리 왼쪽 Ctrl을 누르면 의도대로 Caps Lock이 나온다. SpaceFn에서 물리 오른쪽 Ctrl은 Scroll Lock이다. |
| 오른쪽 Alt/Ctrl을 누르고 50ms 뒤 A, 전체 85ms 이내 해제 | 각각 오른쪽 Alt+A, 오른쪽 Ctrl+A 코드가 나왔다. 170ms까지 선행 홀드한 사례에서는 각각 왼쪽 Shift+A, 왼쪽 Ctrl+A가 나왔다. 짧은 전환 탭에는 적합하고 빠른 홀드 수식키로 사용하려면 일반 Shift나 물리 Caps·왼쪽 Ctrl 경로가 더 즉각적이다. |

Shift 탭 사이의 겹침을 허용하려고 양쪽 별칭을 `tap-hold-except-keys`로 바꾸고 상대 Shift를 예외로 둔 시험도 했다. 겹친 소괄호는 한 쌍이 됐고, 같은 설정에서 일반 왼쪽 Shift+A가 `(a`로 출력됐다. 현행 Shift 판정이 지켜 주는 일반 단축키와 대문자 입력 비용을 보여 주는 비교다. [Kanata tap-hold 변형](https://jtroo.github.io/config-1.12.0.html#tap-hold)

### 줄 선택 매크로와 음량 콤보

| 발견 | 재현과 영향 |
| --- | --- |
| **줄 선택과 물리 Insert의 수식키 처리가 다르다.** | `Fn+G`는 여전히 Home 후 Shift+End다. 물리 Caps Lock을 계속 누르면 Ctrl+Home 후 Ctrl+Shift+End로 문서 전체가 선택될 수 있다. 물리 Insert는 `@sins`에서 Ctrl·Shift·Alt·Win이 활성 상태인 경우 Insert를 그대로 보낸다. 단독으로는 `@line`이 실행된다. 수식키 없이도 VS Code의 Home은 커서 위치에 따라 첫 비공백 열 또는 첫 열로 간다. [매크로 정의](../src/kanata.kbd#L53-L69) · [VS Code 이동·선택 키](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.win.json) · [VS Code Home 구현](https://github.com/microsoft/vscode/blob/main/src/vs/editor/common/cursor/cursorMoveOperations.ts#L286-L304) |
| **매크로 실행 중에 복사 입력이 끼어들 수 있다.** | SpaceFn을 연 뒤 G에서 C까지 눌림 간격을 15ms로 주자 `Home → Shift+End → Ctrl+Insert` 순서였다. 4ms로 겹친 사례에서는 Insert가 End 전에 들어가고 End가 나갈 때 Ctrl과 Shift가 함께 눌려 있었다. 실제 복사·선택 결과는 앱에 따른다. 극단적으로 짧은 간격에서 재현된 보조 위험이며 Ctrl이 이미 눌린 사례는 더 넓은 타이밍 구간에 해당한다. |
| **음량 콤보에는 보호 조건과 문자 폴백이 있다.** | 세 쌍 모두 유휴 뒤 20ms 간격에서 음량 명령이, 21ms 간격에서 원래 문자 키가 나왔다. 선행 일반 키와 첫 콤보 키의 눌림이 99ms 떨어진 시험에서는 문자, 100ms에서는 음량이었다. SpaceFn에서는 이 콤보가 비활성화된다. Ctrl을 250ms 잡고 M과 쉼표를 8ms 간격으로 누른 사례는 음량 감소였다. 일반 키·수식키를 눌렀을 때의 보호 시간은 그 키를 계속 잡고 있어도 경과한다. [콤보 설정](../src/kanata.kbd#L4-L8) · [세 쌍의 정의](../src/kanata.kbd#L47-L51) · [Kanata v1.12.0 콤보 문서](https://jtroo.github.io/config-1.12.0.html#input-chords-v2) |

## 6. 폼팩터·앱 호환

### 키코드 도달 범위

각 물리 키에서 Base 짧은 탭, Base 210ms 홀드, SpaceFn 진입 200ms 뒤 타깃 탭을 재생했다. 출력에서 키다운이 하나인 경로를 모아 표준 설정의 키코드와 대조했다. 괄호나 클립보드 같이 복수 키다운을 내는 명령은 이 집계의 표준 키코드로 세지 않았다. 이번 표는 입력 경로를 보여 준다. 앱에서 키 조합이 갖는 의미와 원래 누르던 자리의 보존 정도는 별도로 평가했다. [ANSI 기준 도면](../assets/ANSI_104_Keyboard_Layout_Diagram_with_Form_Factor.svg) · [회귀 검사](../test/layout-regression.mjs)

| 물리 입력 | 대상 코드 | Base 탭·홀드 | SpaceFn 포함 | 해석 |
| --- | ---: | ---: | ---: | --- |
| K5 Pro 108키 | 표준 104 | 101/104 | **104/104** | 표준 위치와 다른 Caps Lock·Insert·Num Lock은 레이어에서 복구한다. |
| K5 Pro 108키 | 상단 F13–F16 포함 108 | 101/108 | **104/108** | 추가 네 위치의 원래 코드 대신 편집 동작을 보낸다. |
| ANSI TKL 87키 | 표준 비숫자패드 87 | 85/87 | **87/87** | Caps Lock과 Insert를 SpaceFn에서 사용한다. |
| 기준 ANSI 60% 61키 | 표준 비숫자패드 87 | 60/87 | **87/87** | 26개 물리 위치를 대체하고 Caps Lock 코드를 복구한다. |
| 기준 60%에서 Menu 물리 입력만 제외 | 표준 비숫자패드 87 | 59/87 | **87/87** | Fn+Tab으로 Menu에 도달한다. |
| 기준 60%에서 오른쪽 Ctrl 물리 입력만 제외 | 표준 비숫자패드 87 | 59/87 | **85/87** | 펌웨어의 대체 입력이 없을 경우 오른쪽 Ctrl과 Scroll Lock 경로가 빠진다. |
| 기준 60%의 좌상단을 Esc로 치환 | 표준 비숫자패드 87 | 60/87 | **87/87** | Fn+물리 백슬래시가 백틱을 제공한다. |

K5에서는 물리 Num Lock이 `=`, 여기에 Shift를 더하면 `+`를 출력한다. 실제 Num Lock 전환은 Fn+Num Lock이다. 마우스 이동 4방향, 스크롤 2방향, 버튼 5개는 숫자패드의 SpaceFn에서만 켜진다. 회귀 검사에서 버튼을 누른 채 Space를 먼저 떼도 물리 버튼을 떼면 마우스 버튼이 풀렸고, 좌클릭을 유지하며 방향키를 누르는 드래그의 키 이벤트도 확인했다. 커서 정밀도와 이동에 드는 손의 피로는 실물 평가 항목이다. [숫자패드 배치](../README.md#numeric-keypad) · [회귀 검사](../test/layout-regression.mjs)

### 앱과 운영체제의 경계

| 환경 | 적용되는 경로와 조건 |
| --- | --- |
| **VS Code Windows 및 일반 GUI 편집** | VS Code Windows 기본 키 매핑에는 Ctrl+Insert와 Shift+Insert가 있어 Fn+C/V를 사용할 수 있다. 물리 Ctrl+C/V와 Alt+Tab도 Base에서 쓸 수 있다. Fn을 연 뒤 일반 Tab은 T 자리에 있고, 물리 Tab은 Menu가 된다. 물리 대괄호의 Fn 동작은 Alt+Shift+Esc와 Alt+Esc를 보낸다. Windows에서 Alt+Esc는 창을 연 순서대로 순환한다. [VS Code Windows 바인딩](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.win.json) · [Windows 단축키](https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows) · [실행 설정](../src/kanata.kbd) |
| **Windows Terminal** | 기본 Ctrl+Insert는 선택 텍스트 복사, Shift+Insert는 붙여넣기다. 코드상 물리 Ctrl+C는 유지되며 터미널은 선택 상태와 바인딩에 맞춰 처리한다. [Windows Terminal 동작](https://learn.microsoft.com/en-us/windows/terminal/customize-settings/actions#copy) |
| **GNOME Terminal, Bash, SSH와 Vim** | GNOME Terminal의 안내는 Ctrl+Shift+C/V를 기본 경로로 제시한다. 원격 셸에 붙여넣기는 로컬 터미널의 동작이다. Bash의 Readline은 Ctrl+A/E와 Alt+B/F를 줄·단어 이동에 쓸 수 있고, Fn+Z가 보내는 Ctrl+Z는 실행 중인 포그라운드 작업을 중지시킬 수 있다. Vim 일반 모드에서는 `hjkl`과 단어 이동 등 자체 편집 명령이 이미 홈 영역에 모여 있다. [GNOME Terminal 복사와 붙여넣기](https://help.gnome.org/gnome-terminal/txt-copy-paste.html) · [Bash Readline](https://man7.org/linux/man-pages/man1/bash.1.html#READLINE) · [Bash 작업 제어](https://man7.org/linux/man-pages/man1/bash.1.html#JOB_CONTROL) · [Vim 이동](https://vimhelp.org/motion.txt.html) |
| **Linux 한글 입력** | 오른쪽 Alt/Ctrl 탭을 전달하며, XKB에는 우측 Alt를 Hangul, 우측 Ctrl을 Hanja에 연결하는 옵션이 있다. 실제 전환은 데스크톱과 입력기의 설정에 따른다. [XKB 한글·한자 옵션](https://manpages.debian.org/bullseye/xkb-data/xkeyboard-config.7.en.html#Korean_Hangul/Hanja_keys) |
| **시스템 키** | Fn+E는 Escape, Fn+물리 Esc는 Ctrl+Shift+Esc다. Fn+물리 Delete의 판정은 Ctrl+Alt+Delete 키 이벤트까지다. Windows 보안 화면은 보안 주의 시퀀스의 처리에 의존한다. 또한 Kanata의 기본 강제 종료는 리매핑 전의 물리 왼쪽 Ctrl·Space·Esc 조합을 사용한다. [README의 보안 화면 안내](../README.md#windows-security-screen) · [Microsoft SendSAS 문서](https://learn.microsoft.com/en-us/windows/win32/api/sas/nf-sas-sendsas) · [Kanata 강제 종료 조합](https://jtroo.github.io/config-1.12.0.html#force-exit) |

## 7. 검증 결과와 재현

- 번들 WinIOv2 CLI가 `kanata 1.12.0`을 보고했고, `--check`에서 설정이 유효했다. 이 명령은 설정 검증 후 종료했다. [릴리스](https://github.com/jtroo/kanata/releases/tag/v1.12.0)
- Node.js 24.22.1로 [회귀 검사](../test/layout-regression.mjs)를 실행했다. 기존 Ctrl, 음량, 마우스와 60%·TKL 도달 범위에 물리 Insert, 탭 전환과 Ctrl 유지, 두 VIA 프로필과 도면 검사를 추가했다.
- 단축키 변경 전 같은 고정 WASM으로 28개 입력 시나리오의 기대 키다운 순서를 확인했다. 여섯 대표 문자열의 간격별 재생, 물리 입력별 코드 도달 스캔, 홀드 및 콤보의 경계 비교를 별도로 실행했다. 앞의 보고 수치는 시뮬레이터·정적 배치·공개 앱 바인딩에 근거한다. **실물 타건 속도·오타율·피로도, 활성 IME와 각 앱의 이벤트 수신 결과는 실측 항목이다.** [회귀 검사에서 고정한 WASM](../test/layout-regression.mjs#L1-L28)
- 12월 13일에는 같은 엔진으로 물리 Caps Lock과 영문자 26개 조합, 물리 Caps Lock과 SpaceFn의 두 누름 순서로 탐색 키 8개를 조합한 16건, 좌우 Ctrl 자리의 잠금 키 2건을 추가로 확인했다. **44건 모두** 눌림과 해제 순서가 기대한 키 조합과 일치했다. 아래 표에 두 누름 순서와 줄 선택의 대표 입력을 수록했다.

기본 검사 명령은 저장소 루트에서 실행한다.

```powershell
.\src\kanata_windows_tty_winIOv2_x64.exe --check --cfg .\src\kanata.kbd
node test/layout-regression.mjs
```

입력열의 `d:`와 `u:`는 물리 누름·뗌, `t:`는 ms 단위의 경과다. `test/layout-regression.mjs`와 같은 초기화의 `engine.simulate(config, input)`에 아래를 한 줄씩 전달하면 핵심 사례를 재현할 수 있다. 각 행의 첫 `t:250`은 초기 유휴 구간이다.

| 사례 | 시뮬레이터 입력 | 키다운 순서 |
| --- | --- | --- |
| Space를 일찍 해제 | `t:250 d:spc t:65 d:j t:35 u:j t:10 u:spc t:200` | Space, J |
| J를 먼저 눌렀다 뗀 뒤 Space 홀드 | `t:250 d:spc t:100 d:j t:25 u:j t:75 u:spc t:200` | Left |
| 두 Shift 탭이 겹침 | `t:250 d:lsft t:18 d:rsft t:28 u:lsft t:18 u:rsft t:200` | LShift, Kb0 |
| SpaceFn 진입 후 물리 왼쪽 Ctrl | `t:250 d:spc t:195 d:lctl t:15 d:j t:30 u:j t:8 u:lctl t:8 u:spc t:200` | CapsLock, Left |
| 물리 Caps Lock을 먼저 누르고 SpaceFn과 J | `t:250 d:caps t:15 d:spc t:195 d:j t:30 u:j t:8 u:spc t:8 u:caps t:200` | LCtrl, Left |
| SpaceFn을 먼저 열고 물리 Caps Lock과 J | `t:250 d:spc t:195 d:caps t:15 d:j t:30 u:j t:8 u:caps t:8 u:spc t:200` | LCtrl, Left |
| SpaceFn에서 G만 누름 | `t:250 d:spc t:195 d:g t:30 u:g t:8 u:spc t:200` | Home, LShift, End |
| SpaceFn에서 물리 Caps Lock을 잡고 G | `t:250 d:spc t:195 d:caps t:15 d:g t:30 u:g t:8 u:caps t:8 u:spc t:200` | LCtrl, Home, LShift, End |
| Ctrl을 잡은 상태에서 물리 Insert | `t:250 d:lctl t:20 d:ins t:40 u:ins t:10 u:lctl t:200` | LCtrl, Insert |
| 물리 Insert 단독 | `t:250 d:ins t:24 u:ins t:200` | Home, LShift, End |
| SpaceFn에서 N, M | `t:250 d:spc t:195 d:n t:24 u:n t:30 d:m t:24 u:m t:5 u:spc t:200` | LCtrl, LShift, Tab, LCtrl, Tab |
| SpaceFn에서 Caps와 T | `t:250 d:spc t:195 d:caps t:8 d:t t:24 u:t t:5 u:caps u:spc t:200` | LCtrl, Tab |
| G와 C가 4ms 간격으로 겹침 | `t:250 d:spc t:195 d:g t:4 d:c t:25 u:g t:5 u:c u:spc t:200` | Home, LShift, LCtrl, Insert, End |
| 일반 입력 직후 음량 키 쌍 | `t:250 d:a t:24 u:a t:20 d:m t:8 d:, t:22 u:m t:8 u:, t:200` | A, M, Comma |

## 8. 개선 우선순위와 최종 판단

타이밍을 포함한 우선순위는 다음과 같다. 타이밍을 제외한 최종 평가에서는 줄 선택 범위를 우선 과제로 뒀다. [9절의 재평가](#9-타이밍-제외-조건의-재평가)

| 우선순위 | 판단 |
| --- | --- |
| **1. SpaceFn의 진입 판정** | 현행 150ms의 장점은 공백과 다음 글자를 보호하는 데 있다. 홀드 기준의 일괄 단축과 단순 `tap-hold-release` 적용은 이번 비교에서 삭제 오판을 만들었다. 실제 개선 후보는 공백을 유지하면서 단발 탐색 실패가 줄어드는 경우에만 가치가 있다. K5에서는 짧은 단발 탐색을 물리 키로, 연속 편집을 Fn으로 처리할 수 있다. |
| **2. Shift 탭의 겹침** | 괄호를 연달아 칠 때 두 Shift가 겹치면 여는 괄호가 빠질 수 있다. 괄호 입력을 개선할 때는 일반 Shift 조합과 대문자 입력의 정확성도 함께 평가해야 한다. |
| **3. 줄 선택의 의미와 합성 순서** | 평가한 `@line`에 정확한 설명은 **앱이 해석한 Home 위치부터 Shift+End 위치까지 선택**이다. 들여쓰기·줄바꿈·이미 누른 수식키가 중요한 작업에서는 편집기의 줄 선택 명령과 결과를 비교할 가치가 있다. G→C 극단 겹침보다 수식키가 남은 상태의 문서 범위 선택을 우선 점검할 근거가 있다. |

실물 비교를 한다면 같은 키보드·편집기·IME에서 표준 입력과 Superwork 순서를 번갈아 사용하고, 한영 혼용 문장, 단발과 연속 편집, 괄호를 동반한 코딩을 각각 반복하는 편이 적절하다. 작업 완료 시간의 중앙값과 상위 구간, 의도한 내용을 얻기까지의 수정 횟수, 공백·괄호 유실과 의도치 않은 삭제·선택 범위 확대를 함께 기록하면 배치 변경의 실익을 판단할 수 있다.

90점대 후반을 정당화할 변경은 표준 대문자·공백·단축키가 그대로 동작하는 조건에서 단발 탐색과 연속 편집의 오입력을 줄여야 한다. 이를 만족하는 후보가 나올 때까지, 현행 배치의 가장 큰 장점인 **IJKL 탐색과 왼손 편집의 결합**을 설계의 기준으로 삼을 가치가 있다.

## 9. 타이밍 제외 조건의 재평가

2026년 12월 12일 추가 평가 · 12월 13일 Ctrl 운지 반영

**단축키 변경 전 90.2 / 100점.** 12월 12일에는 양쪽 레이어에서 물리 왼쪽 Ctrl을 같은 방식으로 쓴다고 가정해 88.5점을 매겼다. 실제로 사용자가 두 레이어에서 공통으로 쓰는 Ctrl 자리는 물리 Caps Lock이다. 이 자리에서 Ctrl과 SpaceFn을 어느 순서로 누르든 탐색 키 8개가 같은 Ctrl 조합을 냈다. 이에 따라 **Ctrl의 레이어 전후 일관성을 3.75점에서 5점으로 정정했다.** [누름 순서별 검증](#7-검증-결과와-재현)

사용자가 SpaceFn을 모르는 사람과 키보드를 공유할 때도 Base의 물리 왼쪽 Ctrl은 일반 단축키에 쓸 수 있다. SpaceFn을 먼저 열고 물리 왼쪽 Ctrl을 누르는 조합은 Caps Lock을 켜고 끄는 용도다. 사용자 설명에 따라 이 조합은 일반적인 Base 사용에서 드문 동작으로 봤다. [Base와 SpaceFn 정의](../src/kanata.kbd#L20-L38)

### 재산정 기준

탭·홀드·콤보를 의도대로 입력했다고 가정했다. 시간 임계값, 버퍼링, 키 겹침과 매크로 사이의 이벤트 끼어들기를 감점에서 제외했다. SpaceFn을 잡는 엄지 동작, 추가 수식키 누름, 레이어별 기능, 앱에 전달하는 명령의 의미는 그대로 계산했다. [입력 판정 재현](#5-입력-판정과-조합-재현)

Ctrl 항목이 1.25점 올라 타이밍 포함 점수는 85.5점에서 86.75점이 됐다. 줄 선택 매크로는 기존 평가대로 이벤트 끼어들기와 활성 수식키 상속에 2.5점씩 배정했다. 두 항목 모두 4점 만점에 3점으로 평가했다. 이 중 활성 수식키 상속이 최종 평가에 1.875점으로 반영된다. [2절 채점표](#2-평가-설계와-채점)

| 입력 판정 항목 | 전체 배점 / 득점 | 제외 배점 / 득점 | 근거 |
| --- | ---: | ---: | --- |
| Space 탭과 SpaceFn 진입 | 8 / 6 | 8 / 6 | 임계값·보류·진입 실패를 제외했다. SpaceFn을 여는 실제 눌림과 엄지 홀드는 작업 효율·운지에 반영했다. |
| Shift 탭과 일반 Shift | 5 / 3.75 | 5 / 3.75 | 키 겹침에 따른 괄호 유실을 제외했다. 양쪽 Shift에서 괄호를 칠 수 있다는 배치상의 이점은 기호 입력에 반영했다. |
| Ctrl의 레이어 전후 일관성 | 5 / 5 | 0 / 0 | 물리 Caps Lock이 두 레이어에서 같은 Ctrl 역할을 하므로 전액 반영했다. |
| 오른쪽 Alt·Ctrl의 빠른 조합 | 4 / 3 | 4 / 3 | 홀드 판정까지의 대기 비용을 제외했다. 오른쪽 코드의 탭 접근성과 앱 호환성은 기존 항목을 적용했다. |
| 줄 선택 매크로의 이벤트 순서 | 5 / 3.75 | 2.5 / 1.875 | 뒤따르는 키의 끼어들기를 제외했다. 이미 눌린 Ctrl 등이 매크로의 선택 범위를 바꾸는 기능상 제약은 반영했다. |
| 음량 콤보와 텍스트의 공존 | 3 / 2.25 | 3 / 2.25 | 콤보 대기·오발·실패를 제외했다. 오른손 하단에서 두 키로 음량 세 가지를 조작하는 위치와 제스처는 아래에서 평가했다. |
| **합계** | **30 / 23.75** | **22.5 / 16.875** | **7.5점 중 6.875점을 얻었다.** |

편집·문자·운지·기능 네 영역의 소계는 70점 중 63점으로, 100점으로 환산하면 90.0점이다. 여기에 위 표에서 남은 두 항목의 득점 6.875점과 배점 7.5점을 더하면 `(63 + 6.875) ÷ (70 + 7.5) × 100 = 69.875 ÷ 77.5 × 100 = 90.161…`이다. 소수 첫째 자리로 반올림한 **90.2점**을 최종 점수로 삼았다.

90점 기준선은 77.5점 중 69.75점이다. 당시 배치는 이 기준을 **원점수 0.125점** 차이로 넘는다. 줄 선택 매크로 5점을 모두 포함하면 89.7점, 전부 제외하면 90.7점이다. 90점 통과 여부는 이 항목에서 타이밍 비용을 얼마나 덜어 내는지에 민감하다.

### 한영 본문과 프로그래밍 기호

4절의 같은 예문을 대상으로 표준 ANSI는 Shift+숫자열 경로, Superwork는 표준 경로와 소괄호 Shift 탭을 함께 비교했다. 키를 떼는 동작은 누름 수에 넣지 않았으며 Shift가 필요한 연속 구간에서는 홀드를 공유할 수 있다. 소괄호는 Shift가 이미 홀드된 구간과 독립된 구간을 구별해 필요한 누름이 가장 적은 경로를 계산했다. 편집기 자동 괄호 닫기는 두 경우 모두 끈 조건이다.

| 구간 | 표준 ANSI | Superwork | 절감 | 근거 |
| --- | ---: | ---: | ---: | --- |
| 영문 문장 | 57 | 55 | 2 | `(v2)`의 두 소괄호가 각각 Shift 탭 한 번이다. |
| 두벌식 문장 | 83 | 83 | 0 | 자모·된소리·공백 입력 경로가 같다. |
| C | 44 | 40 | 4 | 조건식과 함수 호출의 소괄호 네 개에서 줄었다. |
| JavaScript | 56 | 56 | 0 | 템플릿 리터럴과 인덱스 예문은 기본 경로가 효율적이다. |
| Python | 66 | 64 | 2 | `len(data)`의 소괄호에서 줄었다. |
| 셸 | 56 | 56 | 0 | 물결표·파이프·따옴표에 원래 Shift 경로를 썼다. |
| **합계** | **362** | **354** | **8 (2.2%)** | **수정 동작을 포함하지 않은 동일 예문 여섯 개다.** |

고정 WASM에서 표준 경로와 Shift 탭 경로를 재생해, 각 예문의 출력 문자와 두벌식 자모 입력열이 일치함을 확인했다. 문자열 입력의 눌림 수를 비교한 결과이며, WPM·오타율·피로도는 실물 평가 지표다. [회귀 검사의 엔진 고정 정보](../test/layout-regression.mjs#L1-L28)

타이밍 비용을 제거해도 기호 입력의 강점은 **소괄호와 운지 선택**에 집중된다. 단독 `[]`는 Base 2회, Fn 경로 3회다. 이미 Fn을 잡은 상태에서는 Q/W 두 번으로 오른새끼의 대괄호 입력을 왼손에 나눠 맡길 수 있다. 소괄호가 다른 Shift 기호에 붙으면 표준 경로도 Shift를 한 번만 눌러 공유한다. K5의 `Fn+N/M`은 탭 전환에 쓴다. 예문의 등호와 빼기는 두 버전 모두 Base에서 입력했다. [기호 매핑](../src/kanata.kbd#L30-L38) · [소괄호 별칭](../src/kanata.kbd#L71-L78)

### 작업 효율과 키에 닿는 거리

양손이 글을 쓰던 위치에서 시작하는 경우의 도달 거리를 [K5 Pro 배치 도면](../assets/superwork-base.svg)에서 계산했다. 각 키의 사각형 중심 간 직선거리를 J–K 중심 간격인 1u로 나눴다. 출발점은 통상적인 터치타이핑 운지에서 해당 손가락이 놓이는 홈 키다. 방향키는 왼쪽·위/아래·오른쪽을 오른손 검지·중지·약지로 누르는 경우로 잡았다. 0.00u는 시작 위치와 목표 키가 같다는 뜻이다. 엄지 홀드, 키압, 손목 각도와 실제 손 이동은 별도의 변수다. [Feit 외의 타이핑 동작 연구](https://userinterfaces.aalto.fi/how-we-type/resources/HowWeType_CHI16.pdf)

| 동작 | 기본 경로의 기준 키 → 목표 | 거리 | SpaceFn 경로의 기준 키 → 목표 | 거리 |
| --- | --- | ---: | --- | ---: |
| 왼쪽 | J → 물리 ← | 7.84u | J → J | 0.00u |
| 아래 | K → 물리 ↓ | 7.84u | K → K | 0.00u |
| 위 | K → 물리 ↑ | 7.70u | K → I | 0.90u |
| 오른쪽 | L → 물리 → | 7.84u | L → L | 0.00u |
| Home | J → 물리 Home | 8.82u | J → H | 1.00u |
| Backspace | 세미콜론 → 물리 Backspace | 3.24u | F → F | 0.00u |
| Delete | J → 물리 Delete | 7.70u | D → D | 0.00u |
| 여는 대괄호 | 세미콜론 → 물리 `[` | 1.14u | A → Q | 0.90u |
| 닫는 대괄호 | 세미콜론 → 물리 `]` | 1.95u | S → W | 0.90u |
| F5 | F → 물리 F5 | 3.23u | F → 5 | 1.74u |
| F11 | 세미콜론 → 물리 F11 | 3.53u | 세미콜론 → `-` | 1.74u |

- **문장 사이사이의 교정과 코드 탐색.** 손이 문자 영역에 있을수록 IJKL과 D/F가 유리하다. 방향 이동을 `n`번 연속으로 하면 직접 경로는 `n`회, Fn 경로는 진입 1회를 더한 `n + 1`회다. 오른손이 이미 탐색 블록에 있으면 직접 키에 도달하는 비교 시작점도 달라진다. K5에서 Backspace나 F5를 한 번만 쓰는 경우에는 물리 키 1회가 가장 적다. [과제별 원래 비교](#3-편집-탐색-개발-과제에서의-비용)
- **편집 명령의 값은 조합할 때 커진다.** Windows 바인딩을 기준으로 복사만 하면 Ctrl+C와 Fn+C는 각각 2회다. `Fn+(G, C)`는 줄 범위 선택과 복사를 3회로 묶는다. 이득은 Home과 End가 필요한 작업에서 생긴다. VS Code에서 선택 영역 없이 현재 줄 전체를 복사하는 작업에는 이미 Ctrl+C 경로가 있다. [VS Code 키 바인딩](https://code.visualstudio.com/docs/reference/default-keybindings#_basic-editing)
- **양손 분업의 이득은 동작에 따라 다르다.** 왼엄지로 Fn을 잡고 오른손으로 IJKL을 누르는 경로는 손이 나뉜다. Fn을 잡은 손으로 D/F나 Z/X/C/V를 치면 한 손이 홀드와 수정 명령을 맡는다. Fn과 Shift가 필요한 선택·기호 입력에는 두 키를 잡는 물리적 부담도 남는다. 대괄호 Q/W처럼 부하를 나누는 선택지는 이 맥락에서 가치가 있다.
- **K5 추가 키는 숫자패드 쪽에서 유리하다.** 예를 들어 복사 위치 F14는 세미콜론 중심에서 9.45u, 숫자패드 5 중심에서 2.72u다. 오른손이 숫자패드에 있으면 전용 복사 키를 누를 거리가 짧아진다. 문자 사이의 복사에는 C 자리 단축이 손을 덜 이동시킨다. [K5 배치 도면](../assets/superwork-base.svg)

### 타이밍을 제외한 기능 평가와 개선 우선순위

- **표준 키 접근성과 편집 범위는 강하다.** K5는 표준 104/104, 기준 TKL·60%는 비숫자패드 87/87 코드에 도달한다. 특히 기준 60%에서 탐색 블록과 F열이 없는 자리를 두 번째 층으로 복구한다. 오른쪽 Ctrl을 보내지 않는 60%에서는 오른쪽 Ctrl·Scroll Lock 경로가 빠진다. 오른쪽 Alt·Ctrl의 원래 코드는 탭에 할당돼 있고, 홀드는 각각 왼쪽 Shift·Ctrl이다. 음량 세 기능은 Base에서 오른손 검지·중지·약지 중 두 손가락으로, 마우스 11동작은 K5 숫자패드의 SpaceFn에서 조작한다. [폼팩터 검증](#6-폼팩터앱-호환) · [콤보와 수식키 정의](../src/kanata.kbd#L47-L78)
- **홈 행의 Ctrl 배치는 사용자 운지에 잘 맞는다.** 도면에서 A의 중심을 기준으로 물리 Caps Lock은 같은 행에 1.38u 거리로 놓이고, 물리 왼쪽 Ctrl은 두 행 아래 2.37u 거리에 있다. 이는 키의 위치를 비교한 값이다. 왼손 엄지로 Space를 잡을 때 손목을 꺾는 동작을 피할 수 있다는 판단은 사용자의 경험에 근거한다. [K5 Pro 배치 도면](../assets/superwork-base.svg)
- **첫 개선 과제는 줄 선택 범위의 일관성이다.** `Fn+G`는 Home과 Shift+End를 보낸다. 앞서 단어 이동에 쓴 물리 Caps Lock을 계속 누르고 G를 치면 Ctrl+Home과 Ctrl+Shift+End가 출력된다. VS Code에서는 선택 범위가 문서 전체로 넓어질 수 있다. 수식키를 모두 뗀 상태에서도 들여쓰기에서 Home이 어느 열로 가는지는 편집기가 결정한다. 줄 선택의 재설계는 별도 검토 과제로 남겨 두었다. [매크로 정의](../src/kanata.kbd#L53-L69) · [VS Code Windows 키 바인딩](https://github.com/microsoft/vscode-docs/blob/main/build/keybindings/doc.keybindings.win.json) · [VS Code Home 구현](https://github.com/microsoft/vscode/blob/main/src/vs/editor/common/cursor/cursorMoveOperations.ts#L286-L304)
