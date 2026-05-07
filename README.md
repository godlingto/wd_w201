# 📝 WD_TodoApp: 할 일 관리 앱

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

> **"AI가 코드를 만들어도, 최종 판단은 개발자가 한다."**

Vanilla JavaScript로 만든 Todo(할 일 관리) 앱입니다.  
프론트엔드 입문자가 **바이브 코딩(Vibe Coding)** 방식으로 AI와 함께 입력 UI와 카드 리스트 UI를 구현하는 실습 프로젝트입니다.

---

## 1. 프로젝트 소개

이 프로젝트는 AI 코딩 어시스턴트(Cursor + Claude API)를 활용하여  
처음부터 끝까지 대화하듯 개발하는 **바이브 코딩 방식**을 경험하는 실습입니다.

- 코드를 바로 작성하는 대신, **설계 → 구현 → 검토 → 개선** 순서로 진행
- AI가 생성한 코드를 그대로 쓰지 않고, 직접 읽고 이해한 뒤 수정 요청
- 새로고침해도 데이터가 유지되도록 `localStorage` 연동까지 완성

```
wd_w201/
├── index.html   # 화면 마크업 + Tailwind CDN 연결
├── app.js       # 모든 Todo 로직 (CRUD + localStorage)
├── style.css    # 커스텀 보조 스타일
├── PROMPT.md    # AI와 주고받은 프롬프트 기록
├── TEST.md      # localStorage 연동 테스트 케이스
└── README.md    # 프로젝트 문서 (현재 파일)
```

---

## 2. 학습 목표

| # | 목표 |
|---|------|
| 1 | HTML / CSS / JavaScript 파일을 분리해서 구조적으로 작성하기 |
| 2 | 배열과 객체로 데이터를 관리하고, 화면에 동적으로 렌더링하기 |
| 3 | `localStorage`를 이용해 새로고침 후에도 데이터 유지하기 |
| 4 | 함수를 최소 단위로 분리하고, 변수명을 의미 있게 짓는 습관 기르기 |
| 5 | AI가 만든 코드를 읽고 이해하며, 직접 개선 요청을 작성하는 능력 기르기 |

---

## 3. 기술 스택

| 기술 | 용도 |
|------|------|
| HTML5 | 화면 구조(마크업) |
| CSS3 | 커스텀 보조 스타일 (애니메이션, hover 효과) |
| Vanilla JavaScript | Todo CRUD 로직, DOM 조작, localStorage 연동 |
| [Tailwind CSS CDN](https://tailwindcss.com) | 유틸리티 기반 UI 스타일링 |
| Cursor + Claude API | AI 코딩 어시스턴트 (바이브 코딩 환경) |
| Git | 버전 관리 및 작업 이력 기록 |

---

## 4. 실행 방법

별도의 설치나 빌드가 **필요 없습니다.** 파일을 브라우저에서 바로 열면 됩니다.

```bash
# 방법 1: 탐색기/파인더에서 index.html 더블클릭

# 방법 2: 터미널에서 실행 (macOS)
open index.html

# 방법 3: VS Code에서 Live Server 확장 설치 후 "Go Live" 클릭
```

> ⚠️ Tailwind CDN을 사용하므로 **인터넷 연결**이 필요합니다.

---

## 5. 주요 기능

### ✏️ Todo 추가
- 입력창에 텍스트를 입력하고 **추가 버튼** 클릭 또는 **Enter** 키 입력
- 빈 값(공백)은 추가되지 않음

### ☑️ 완료 토글
- 체크박스 클릭 시 완료 ↔ 미완료 상태 전환
- 완료된 항목은 **취소선**으로 표시

### 🗑️ Todo 삭제
- 각 항목 우측의 **삭제 버튼**으로 개별 항목 제거

### 💾 새로고침 후 데이터 유지 (localStorage)
- 모든 변경사항이 `localStorage`에 자동 저장
- 페이지를 새로고침해도 목록이 그대로 복원

### 📊 하단 요약
- `총 N개 | ✅ 완료 N개 | ⏳ 미완료 N개` 실시간 표시

### 🛡️ XSS 방지
- 사용자 입력의 HTML 특수문자를 자동으로 이스케이프 처리

---

## 6. 사용한 프롬프트 기록

AI와 총 **4번의 주요 대화**를 통해 완성했습니다.

### 1차 — 설계 요청
> "Vanilla JavaScript로 Todo 앱을 만들려고 합니다.  
> 코드를 바로 작성하지 말고, 화면 구조, 데이터 구조, 필요한 함수 목록을 먼저 설계해 주세요.  
> 조건: 초보자 기준 / HTML·CSS·JS 파일 기준 / Tailwind CDN 사용 / addTodo, renderTodos, toggleTodo, deleteTodo 포함"

### 2차 — 구현 요청
> Plan Mode → Act Mode 전환 후 설계 내용 그대로 구현 진행

### 3차 — Git 기록 요청
> "진행 내용을 git에 기록해 주세요. (프롬프트 포함)"

### 4차 — 리팩토링 요청
> "변수명을 최대한 명확하게 하며, 함수는 최소한의 단위로 나눠서 사용합니다.  
> 페이지를 새로고침 해도 데이터가 지속될 수 있게 합니다. (localStorage 이용)"

> 📄 전체 프롬프트 상세 내용은 [PROMPT.md](./PROMPT.md) 참고

---

## 7. AI 생성 결과 검토 기준

AI가 코드를 생성한 후, 아래 기준으로 직접 검토했습니다.

| 검토 항목 | 확인 내용 |
|-----------|-----------|
| **가독성** | 변수명과 함수명만 봐도 역할이 바로 이해되는가? |
| **함수 크기** | 하나의 함수가 하나의 역할만 하는가? |
| **데이터 흐름** | 데이터 변경 → 저장 → 화면 업데이트 순서가 일관되는가? |
| **예외 처리** | 빈 입력, 없는 데이터 등 엣지 케이스를 처리하는가? |
| **보안** | 사용자 입력을 그대로 HTML에 넣지 않는가? (XSS 방지) |
| **주석** | 초보자가 읽어도 이해할 수 있는 주석이 있는가? |

> 💡 **AI가 코드를 만들어도, 최종 판단은 개발자가 한다.**  
> AI가 생성한 코드가 완벽해 보여도 반드시 직접 읽고 이해해야 합니다.  
> 이해하지 못한 코드는 내 코드가 아닙니다.

---

## 8. 수정 요청 내용

초기 AI 생성 코드에서 다음 사항을 직접 수정 요청했습니다.

### 변수명 명확화
| 기존 | 변경 후 | 이유 |
|------|---------|------|
| `todos` | `todoItemList` | 배열 + Todo 항목 목록임을 명확히 |
| `text` | `trimmedInputText` | 공백 제거된 입력값임을 명확히 |
| `newTodo` | `newTodoItem` | Todo 항목 객체임을 강조 |
| `total` | `totalCount` | 숫자(개수)임을 명확히 |
| `done` | `completedCount` | 완료된 개수임을 명확히 |
| `li` | `listElement` | DOM 요소임을 명확히 |

### 함수 최소 단위 분리
기존의 `addTodo()`, `renderTodos()` 함수 안에 뭉쳐 있던 로직을 역할별로 분리했습니다.

```
addTodo()  →  getInputText() + isInputEmpty() + createTodoItem() + clearInput()
renderTodos()  →  renderEmptyMessage() + createTodoListElement() + renderSummary()
```

### localStorage 연동 추가
- `loadTodosFromStorage()` : 페이지 로드 시 저장된 데이터 복원
- `saveTodosToStorage()` : 데이터 변경 시마다 자동 저장

---

## 9. 배운 점

1. **설계 먼저, 코드 나중** — AI에게 바로 코드를 요청하는 것보다 설계를 먼저 받으면 훨씬 이해하기 쉬운 구조가 나온다.

2. **변수명이 문서다** — `t`, `d`, `li` 같은 짧은 이름보다 `trimmedInputText`, `listElement` 처럼 역할을 담은 이름이 주석 없이도 코드를 읽히게 만든다.

3. **하나의 함수는 하나의 일만** — 함수를 작게 쪼갤수록 어디서 문제가 생겼는지 찾기 쉽고, 나중에 수정도 쉬워진다.

4. **localStorage는 문자열만 저장한다** — 배열과 객체는 `JSON.stringify()`로 변환해서 저장하고, 꺼낼 때는 `JSON.parse()`로 복원해야 한다.

5. **AI를 사용하는 법도 실력이다** — 좋은 프롬프트를 쓸수록 좋은 코드가 나온다. "더 명확하게", "더 작게 분리해서" 같은 구체적인 요청이 AI를 잘 활용하는 핵심이다.

---

## 10. 3줄 보고서

1. Vanilla JS와 Tailwind CDN만으로 Todo 앱의 추가·완료·삭제·localStorage 저장 기능을 모두 구현했다.
2. AI가 생성한 초기 코드를 검토하여 변수명 명확화, 함수 최소 단위 분리, localStorage 연동을 직접 요청하고 개선했다.
3. "AI가 코드를 만들어도, 최종 판단은 개발자가 한다"는 원칙 아래 코드를 이해하고 검토하는 습관을 기를 수 있었다.

---

## 11. 향후 개선 사항

| 기능 | 설명 |
|------|------|
| ✏️ 항목 수정 | 기존 Todo 텍스트를 클릭하면 편집 모드로 전환 |
| 🔍 필터 | 전체 / 미완료 / 완료 항목만 보기 |
| 🗑️ 완료 항목 전체 삭제 | 완료된 항목을 한 번에 제거 |
| ☀️ 다크 모드 | 라이트/다크 테마 전환 기능 |
| 📱 반응형 개선 | 모바일 화면에서도 더 보기 좋게 |
| 🔢 드래그 앤 드롭 | 항목 순서를 드래그로 변경 |
| 🔔 마감일 | 날짜 설정 및 D-day 표시 |

---

<details>
<summary>📁 커밋 히스토리</summary>

| 커밋 | 내용 |
|------|------|
| `268ef93` | feat: Vanilla JS Todo 앱 초기 구현 |
| `9085e19` | refactor: 변수명 명확화, 함수 최소 단위 분리, localStorage 연동 |
| `6e9f01d` | docs: localStorage 연동 테스트 계획 추가 (TEST.md) |

</details>

---

> 이 프로젝트는 **웹 개발 입문 실습(WD_w201)** 과정의 일부입니다.
