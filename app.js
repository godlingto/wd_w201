// ─────────────────────────────────────────
// 1. 상수 & 전역 상태
// ─────────────────────────────────────────

/** localStorage에 데이터를 저장할 때 사용하는 키 이름 */
const STORAGE_KEY = 'todoList';

/**
 * Todo 아이템 하나의 구조
 * {
 *   id  : number  - 고유 식별자 (Date.now() 사용)
 *   text: string  - 할 일 내용
 *   done: boolean - 완료 여부
 * }
 */
let todoItemList = []; // 전체 Todo 목록을 담는 배열


// ─────────────────────────────────────────
// 2. DOM 요소 참조
// ─────────────────────────────────────────
const todoTextInput     = document.getElementById('todo-input');   // 텍스트 입력창
const addTodoButton     = document.getElementById('add-btn');       // 추가 버튼
const todoListContainer = document.getElementById('todo-list');     // 목록 컨테이너 <ul>
const todoSummaryArea   = document.getElementById('todo-summary');  // 하단 요약 영역


// ─────────────────────────────────────────
// 3. localStorage 관련 함수
// ─────────────────────────────────────────

/**
 * loadTodosFromStorage()
 * - localStorage에 저장된 JSON 문자열을 읽어
 *   todoItemList 배열로 복원합니다.
 * - 저장된 데이터가 없으면 빈 배열을 사용합니다.
 */
function loadTodosFromStorage() {
  const savedJsonString = localStorage.getItem(STORAGE_KEY);

  // 저장된 값이 없으면 빈 배열 유지
  if (savedJsonString === null) {
    todoItemList = [];
    return;
  }

  // JSON 문자열 → 배열 객체로 변환
  todoItemList = JSON.parse(savedJsonString);
}

/**
 * saveTodosToStorage()
 * - 현재 todoItemList 배열을 JSON 문자열로 변환해
 *   localStorage에 저장합니다.
 * - todos가 변경될 때마다 호출됩니다.
 */
function saveTodosToStorage() {
  const jsonString = JSON.stringify(todoItemList);
  localStorage.setItem(STORAGE_KEY, jsonString);
}


// ─────────────────────────────────────────
// 4. 입력 관련 함수
// ─────────────────────────────────────────

/**
 * getInputText()
 * - 입력창의 현재 값을 읽고 앞뒤 공백을 제거해 반환합니다.
 * @returns {string} 공백이 제거된 입력 텍스트
 */
function getInputText() {
  return todoTextInput.value.trim();
}

/**
 * isInputEmpty(trimmedText)
 * - 공백 제거 후 텍스트가 빈 문자열인지 확인합니다.
 * @param {string} trimmedText - 공백이 제거된 텍스트
 * @returns {boolean} 빈 문자열이면 true, 내용이 있으면 false
 */
function isInputEmpty(trimmedText) {
  return trimmedText === '';
}

/**
 * clearInput()
 * - 입력창의 텍스트를 지우고 커서를 입력창에 위치시킵니다.
 */
function clearInput() {
  todoTextInput.value = '';
  todoTextInput.focus();
}


// ─────────────────────────────────────────
// 5. Todo 데이터 생성 함수
// ─────────────────────────────────────────

/**
 * createTodoItem(todoText)
 * - 입력 텍스트를 받아 새로운 Todo 객체를 만들어 반환합니다.
 * @param {string} todoText - 할 일 내용
 * @returns {{ id: number, text: string, done: boolean }}
 */
function createTodoItem(todoText) {
  return {
    id  : Date.now(), // 현재 시각(ms)을 고유 ID로 사용
    text: todoText,
    done: false,
  };
}


// ─────────────────────────────────────────
// 6. 핵심 CRUD 함수
// ─────────────────────────────────────────

/**
 * addTodo()
 * - 입력창에서 텍스트를 읽어 새로운 Todo를 추가합니다.
 * - 빈 값이면 추가하지 않고 입력창에 포커스만 줍니다.
 */
function addTodo() {
  const trimmedInputText = getInputText();

  if (isInputEmpty(trimmedInputText)) {
    todoTextInput.focus();
    return;
  }

  const newTodoItem = createTodoItem(trimmedInputText);
  todoItemList.push(newTodoItem);

  saveTodosToStorage(); // 변경 내용 저장
  clearInput();         // 입력창 초기화
  renderTodos();        // 화면 업데이트
}

/**
 * toggleTodo(targetTodoId)
 * - 해당 id를 가진 Todo의 done 값을 반전(true ↔ false)시킵니다.
 * @param {number} targetTodoId - 완료 상태를 바꿀 Todo의 ID
 */
function toggleTodo(targetTodoId) {
  todoItemList = todoItemList.map(function (todoItem) {
    if (todoItem.id === targetTodoId) {
      // done 값만 반전한 새 객체를 반환 (기존 객체는 변경하지 않음)
      return { id: todoItem.id, text: todoItem.text, done: !todoItem.done };
    }
    return todoItem; // 대상이 아닌 항목은 그대로 반환
  });

  saveTodosToStorage(); // 변경 내용 저장
  renderTodos();        // 화면 업데이트
}

/**
 * deleteTodo(targetTodoId)
 * - 해당 id를 가진 Todo를 목록에서 제거합니다.
 * @param {number} targetTodoId - 삭제할 Todo의 ID
 */
function deleteTodo(targetTodoId) {
  // 대상 id와 일치하지 않는 항목만 남겨서 새 배열 생성 → 해당 항목 제거 효과
  todoItemList = todoItemList.filter(function (todoItem) {
    return todoItem.id !== targetTodoId;
  });

  saveTodosToStorage(); // 변경 내용 저장
  renderTodos();        // 화면 업데이트
}


// ─────────────────────────────────────────
// 7. 렌더링 관련 함수
// ─────────────────────────────────────────

/**
 * getTodoTextClassName(isDone)
 * - 완료 여부에 따라 적용할 Tailwind CSS 클래스 문자열을 반환합니다.
 * @param {boolean} isDone - true면 완료, false면 미완료
 * @returns {string} Tailwind 클래스 문자열
 */
function getTodoTextClassName(isDone) {
  if (isDone) {
    return 'flex-1 text-sm line-through text-gray-300'; // 완료: 취소선 + 흐린 색
  }
  return 'flex-1 text-sm text-gray-700'; // 미완료: 일반 색
}

/**
 * createTodoListElement(todoItem)
 * - Todo 객체 하나를 받아 화면에 표시할 <li> DOM 요소를 만들어 반환합니다.
 * @param {{ id: number, text: string, done: boolean }} todoItem
 * @returns {HTMLLIElement}
 */
function createTodoListElement(todoItem) {
  const listElement = document.createElement('li');
  listElement.className = 'flex items-center justify-between py-3 gap-3';

  const todoTextClassName = getTodoTextClassName(todoItem.done);

  listElement.innerHTML = `
    <input
      type="checkbox"
      class="w-4 h-4 accent-blue-500 cursor-pointer"
      ${todoItem.done ? 'checked' : ''}
      onchange="toggleTodo(${todoItem.id})"
    />
    <span class="${todoTextClassName}">${escapeHtml(todoItem.text)}</span>
    <button
      class="text-red-300 hover:text-red-500 text-xs font-medium transition-colors"
      onclick="deleteTodo(${todoItem.id})"
    >
      삭제
    </button>
  `;

  return listElement;
}

/**
 * renderEmptyMessage()
 * - todoItemList가 비어 있을 때 안내 문구를 화면에 표시합니다.
 */
function renderEmptyMessage() {
  todoListContainer.innerHTML = `
    <li class="py-6 text-center text-gray-300 text-sm select-none">
      할 일을 추가해 보세요! 🎉
    </li>`;
  todoSummaryArea.textContent = '';
}

/**
 * renderSummary()
 * - 현재 todoItemList를 기준으로 총/완료/미완료 개수를 계산해
 *   하단 요약 영역에 표시합니다.
 */
function renderSummary() {
  const totalCount     = todoItemList.length;
  const completedCount = todoItemList.filter(function (todoItem) {
    return todoItem.done;
  }).length;
  const remainingCount = totalCount - completedCount;

  todoSummaryArea.textContent =
    `총 ${totalCount}개 | ✅ 완료 ${completedCount}개 | ⏳ 미완료 ${remainingCount}개`;
}

/**
 * renderTodos()
 * - todoItemList 전체를 읽어 화면에 목록을 그립니다.
 * - 비어 있으면 안내 문구를 표시하고, 항목이 있으면 <li> 목록을 생성합니다.
 * - 렌더링 후 하단 요약도 업데이트합니다.
 */
function renderTodos() {
  todoListContainer.innerHTML = ''; // 기존 목록 초기화

  if (todoItemList.length === 0) {
    renderEmptyMessage();
    return;
  }

  // 각 Todo 항목을 <li>로 변환해 목록에 추가
  todoItemList.forEach(function (todoItem) {
    const listElement = createTodoListElement(todoItem);
    todoListContainer.appendChild(listElement);
  });

  renderSummary(); // 하단 요약 업데이트
}


// ─────────────────────────────────────────
// 8. 보조 함수
// ─────────────────────────────────────────

/**
 * escapeHtml(rawText)
 * - 사용자 입력에 포함될 수 있는 HTML 특수문자를 안전한 엔티티로 변환합니다.
 *   (XSS 공격 방지를 위한 기초 처리)
 * @param {string} rawText - 원본 텍스트
 * @returns {string} 이스케이프 처리된 텍스트
 */
function escapeHtml(rawText) {
  return rawText
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#039;');
}


// ─────────────────────────────────────────
// 9. 이벤트 연결
// ─────────────────────────────────────────

// 추가 버튼 클릭 → addTodo()
addTodoButton.addEventListener('click', addTodo);

// Enter 키 입력 → addTodo()
todoTextInput.addEventListener('keydown', function (keyboardEvent) {
  if (keyboardEvent.key === 'Enter') {
    addTodo();
  }
});


// ─────────────────────────────────────────
// 10. 초기 실행
// ─────────────────────────────────────────

// localStorage에서 저장된 데이터 복원 후 화면 초기화
loadTodosFromStorage();
renderTodos();
