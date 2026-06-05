const inp1 = document.getElementById('inp1');
const inp2 = document.getElementById('inp2');
const inp3 = document.getElementById('inp3');
const todoList = document.getElementById('todoList');

const res2 = document.getElementById('res2');
const res3 = document.getElementById('res3');
const activeCount = document.querySelector('.stat-card .value');

let todos = [];

// Добавление подписки
function addTodo() {
    const text1 = inp1.value.trim();
    const text2 = parseFloat(inp2.value.trim());
    const text3 = inp3.value.trim();

    if (text1 && !isNaN(text2)) {
        todos.push({
            text1: text1,
            text2: text2,
            text3: text3,
            date: Date.now()
        });

        inp1.value = '';
        inp2.value = '';
        inp3.value = '';

        renderTodos();
        updateStats();
    }
}

// Отрисовка списка
function renderTodos() {
    todoList.innerHTML = `
        <div class="result-card">
            <h5 class="mb-4" style="font-weight: 700;">Ваши подписки</h5>
            <div id="subs-list"></div>
        </div>
    `;

    const subsList = document.getElementById('subs-list');

    todos.forEach((todo, index) => {
        const div = document.createElement('div');
        div.className = 'sub-item d-flex align-items-center justify-content-between';

        div.innerHTML = `
            <div>
                <div class="fw-bold" style="font-size: 1.1rem;">${todo.text1}</div>
                <small class="text-muted">${todo.text2} ₽</small>
                ${todo.text3 ? `<div class="text-muted small mt-1">${todo.text3}</div>` : ''}
            </div>
                     <button class="btn btn-green btn-sm">
                Активный
            </button>

            <button class="btn btn-danger btn-sm" onclick="deleteTodo(${index})">
                Delete
            </button>
        `;

        subsList.appendChild(div);
    });
}

// Удаление
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
    updateStats();
}

// Подсчёт статистики
function updateStats() {
    let monthly = 0;

    todos.forEach(todo => {
        monthly += todo.text2;
    });

    const yearly = monthly / 12;

    activeCount.textContent = todos.length;
    res2.textContent = monthly.toFixed(2);
    res3.textContent = yearly.toFixed(2);
}

// Кнопка
const addBtn = document.getElementById('addBtn');
addBtn.addEventListener('click', addTodo);

// Первый рендер
renderTodos();
updateStats();