// ─────────────────────────────────────────
// 1. 전역 상태 (데이터)
// ─────────────────────────────────────────

/**
 * Todo 아이템 하나의 구조
 * {
 *   id  : number  - 고유 식별자 (Date.now() 사용)
 *   text: string  - 할 일 내용
 *   done: boolean - 완료 여부
 * }
 */
let todos = []; // 전체 Todo 목록을 담는 배열


// ─────────────────────────────────────────
// 2. DOM 요소 가져오기
// ─────────────────────────────────────────
const todoInput   = document.getElementById('todo-input');   // 텍스트 입력창
const addBtn      = document.getElementById('add-btn');       // 추가 버튼
const todoList    = document.getElementById('todo-list');     // 목록 컨테이너 <ul>
const todoSummary = document.getElementById('todo-summary');  // 하단 요약


// ─────────────────────────────────────────
// 3. 핵심 함수
// ─────────────────────────────────────────

/**
 * addTodo()
 * - 입력창에서 텍스트를 읽어 새로운 Todo 객체를 만들고
 *   todos 배열에 추가한 뒤 화면을 다시 그립니다.
 */
function addTodo() {
  const text = todoInput.value.trim(); // 앞뒤 공백 제거

  // 빈 문자열이면 추가하지 않음
  if (text === '') {
    todoInput.focus();
    return;
  }

  // 새 Todo 객체 생성
  const newTodo = {
    id  : Date.now(), // 현재 시각(ms)을 고유 ID로 사용
    text: text,
    done: false,
  };

  todos.push(newTodo);  // 배열 끝에 추가
  todoInput.value = ''; // 입력창 초기화
  todoInput.focus();    // 입력창에 포커스 유지

  renderTodos(); // 화면 업데이트
}

// ─────────────────────────────────────────

/**
 * renderTodos()
 * - todos 배열 전체를 읽어 #todo-list 안에 HTML로 그립니다.
 * - 완료된 항목에는 취소선 스타일을 적용합니다.
 * - 하단 요약(총/완료/미완료 개수)도 함께 업데이트합니다.
 */
function renderTodos() {
  // 기존 목록 초기화
  todoList.innerHTML = '';

  // todos 배열이 비어 있을 때 안내 문구 표시
  if (todos.length === 0) {
    todoList.innerHTML = `
      <li class="py-6 text-center text-gray-300 text-sm select-none">
        할 일을 추가해 보세요! 🎉
      </li>`;
    todoSummary.textContent = '';
    return;
  }

  // 각 Todo 항목을 <li> 로 만들어 목록에 추가
  todos.forEach(function (todo) {
    const li = document.createElement('li');
    li.className = 'flex items-center justify-between py-3 gap-3';

    // 완료 여부에 따라 텍스트 스타일 변경
    const textClass = todo.done
      ? 'flex-1 text-sm line-through text-gray-300'
      : 'flex-1 text-sm text-gray-700';

    li.innerHTML = `
      <input
        type="checkbox"
        class="w-4 h-4 accent-blue-500 cursor-pointer"
        ${todo.done ? 'checked' : ''}
        onchange="toggleTodo(${todo.id})"
      />
      <span class="${textClass}">${escapeHtml(todo.text)}</span>
      <button
        class="text-red-300 hover:text-red-500 text-xs font-medium transition-colors"
        onclick="deleteTodo(${todo.id})"
      >
        삭제
      </button>
    `;

    todoList.appendChild(li);
  });

  // 요약 정보 업데이트
  const total    = todos.length;
  const done     = todos.filter(function (t) { return t.done; }).length;
  const remaining = total - done;

  todoSummary.textContent =
    `총 ${total}개 | ✅ 완료 ${done}개 | ⏳ 미완료 ${remaining}개`;
}

// ─────────────────────────────────────────

/**
 * toggleTodo(id)
 * - 해당 id를 가진 Todo의 done 값을 반전(true ↔ false)시킵니다.
 * @param {number} id - 대상 Todo의 고유 ID
 */
function toggleTodo(id) {
  todos = todos.map(function (todo) {
    if (todo.id === id) {
      // done 값을 반전한 새 객체 반환
      return { id: todo.id, text: todo.text, done: !todo.done };
    }
    return todo; // 나머지는 그대로 반환
  });

  renderTodos(); // 화면 업데이트
}

// ─────────────────────────────────────────

/**
 * deleteTodo(id)
 * - 해당 id를 가진 Todo를 배열에서 제거합니다.
 * @param {number} id - 삭제할 Todo의 고유 ID
 */
function deleteTodo(id) {
  // filter: id가 일치하지 않는 항목만 남김 → 해당 항목 제거 효과
  todos = todos.filter(function (todo) {
    return todo.id !== id;
  });

  renderTodos(); // 화면 업데이트
}


// ─────────────────────────────────────────
// 4. 보조 함수
// ─────────────────────────────────────────

/**
 * escapeHtml(text)
 * - 사용자 입력에 포함될 수 있는 HTML 특수문자를 안전하게 변환합니다.
 *   (XSS 방지를 위한 기초 처리)
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
  return text
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#039;');
}


// ─────────────────────────────────────────
// 5. 이벤트 연결
// ─────────────────────────────────────────

// 추가 버튼 클릭 → addTodo()
addBtn.addEventListener('click', addTodo);

// Enter 키 입력 → addTodo()
todoInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    addTodo();
  }
});


// ─────────────────────────────────────────
// 6. 초기 실행
// ─────────────────────────────────────────
renderTodos(); // 페이지 로드 시 빈 목록 상태로 화면 초기화
