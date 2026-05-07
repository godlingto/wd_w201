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
