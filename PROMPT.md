# 프롬프트 기록

## 작업 일시
2026-05-07

## 사용 도구
- Cline (AI 코딩 어시스턴트)
- Vanilla JavaScript + HTML + CSS (Tailwind CDN)

---

## 1차 프롬프트 (설계 요청)

> Vanilla JavaScript로 Todo 앱을 만들려고 합니다.
>
> 코드를 바로 작성하지 말고,  
> 화면 구조, 데이터 구조, 필요한 함수 목록을 먼저 설계해 주세요.
>
> 조건:  
> - 초보자 기준  
> - HTML/CSS/JS 파일 기준 (Tailwind CDN을 사용)
> - addTodo, renderTodos, toggleTodo, deleteTodo 포함

---

## AI 설계 결과 요약

### 파일 구조
```
wd_w201/
├── index.html   # 화면 마크업 + Tailwind CDN
├── style.css    # 커스텀 CSS (보조용)
└── app.js       # 모든 로직 담당
```

### 데이터 구조
```js
// Todo 아이템 1개
{ id: Date.now(), text: "할 일 내용", done: false }

// 전체 목록
let todos = [ ... ];
```

### 함수 목록
| 함수명 | 역할 |
|--------|------|
| `addTodo()` | 입력창 텍스트로 새 Todo 추가 |
| `renderTodos()` | todos 배열을 화면에 렌더링 |
| `toggleTodo(id)` | done 값 반전 (완료 ↔ 미완료) |
| `deleteTodo(id)` | 해당 Todo 삭제 |
| `escapeHtml(text)` | XSS 방지용 특수문자 이스케이프 |

---

## 2차 프롬프트 (구현 요청)

> (Plan Mode → Act Mode 전환 후 구현 진행)

---

## 3차 프롬프트 (git 기록 요청)

> 진행 내용을 git에 기록해 주세요. (프롬프트 포함)

---

## 4차 프롬프트 (리팩토링 요청)

> 변수명을 최대한 명확하게 하며, 함수는 최소한의 단위로 나눠서 사용합니다.  
> 페이지를 새로고침 해도 데이터가 지속될 수 있게 합니다. (localStorage 이용)

---

## 4차 변경 요약

### 변수명 명확화
| 기존 | 변경 후 | 이유 |
|------|---------|------|
| `todos` | `todoItemList` | 배열 + Todo 항목 목록임을 명확히 |
| `text` | `trimmedInputText` | 공백 제거된 입력값임을 명확히 |
| `newTodo` | `newTodoItem` | Todo 항목(객체)임을 강조 |
| `total` | `totalCount` | 숫자(개수)임을 명확히 |
| `done` | `completedCount` | 완료된 개수임을 명확히 |
| `remaining` | `remainingCount` | 미완료 개수임을 명확히 |
| `textClass` | `todoTextClassName` | CSS 클래스명 문자열임을 명확히 |
| `event` | `keyboardEvent` | 키보드 이벤트임을 명확히 |
| `li` | `listElement` | DOM <li> 요소임을 명확히 |

### 함수 분리 (최소 단위)
| 신규 함수 | 역할 |
|-----------|------|
| `loadTodosFromStorage()` | localStorage → todoItemList 복원 |
| `saveTodosToStorage()` | todoItemList → localStorage 저장 |
| `getInputText()` | 입력창 값 읽기 + 공백 제거 |
| `isInputEmpty(text)` | 빈 문자열 여부 확인 |
| `clearInput()` | 입력창 초기화 + 포커스 |
| `createTodoItem(text)` | 새 Todo 객체 생성 |
| `getTodoTextClassName(isDone)` | 완료 여부 → CSS 클래스 반환 |
| `createTodoListElement(todoItem)` | `<li>` DOM 요소 생성 |
| `renderEmptyMessage()` | 빈 목록 안내 문구 표시 |
| `renderSummary()` | 하단 요약(총/완료/미완료) 업데이트 |

### localStorage 연동
- `STORAGE_KEY = 'todoList'` 상수로 키 이름 고정
- addTodo / toggleTodo / deleteTodo 실행 후 `saveTodosToStorage()` 자동 호출
- 페이지 로드 시 `loadTodosFromStorage()` → `renderTodos()` 순서로 데이터 복원
