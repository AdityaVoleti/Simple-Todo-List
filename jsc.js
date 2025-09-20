document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('#todo-input');
    const submitBtn = document.querySelector('#submit');
    const todoList = document.querySelector('.todo-list');

    // Add new todo
    submitBtn.addEventListener('click', addTodo);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    function addTodo() {
        const inputData = input.value.trim();
        if (!inputData) return;
        input.value = "";

        // Create todo item container
        const todo_el = document.createElement('div');
        todo_el.classList.add('todo-item');

        // Create content div
        const todo_content_el = document.createElement('div');
        todo_content_el.classList.add('todo-content');

        // Create input for todo text
        const todo_input_el = document.createElement('input');
        todo_input_el.classList.add('text');
        todo_input_el.type = 'text';
        todo_input_el.value = inputData;
        todo_input_el.setAttribute('readonly', 'readonly');

        todo_content_el.appendChild(todo_input_el);
        todo_el.appendChild(todo_content_el);

        // Create actions container
        const todo_actions_el = document.createElement('div');
        todo_actions_el.classList.add('btns');

        // Edit SVG button
        const edit_btn = document.createElement('span');
        edit_btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/>
            </svg>
        `;
        edit_btn.classList.add('edit-btn');

        // Done SVG button
        const done_btn = document.createElement('span');
        done_btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="35" height="35">
                <path d="M9 16.2l-3.5-3.5 1.41-1.41L9 13.38l7.09-7.09 1.41 1.41z"/>
            </svg>
        `;
        done_btn.classList.add('done-btn');

        // Delete SVG button
        const delete_btn = document.createElement('span');
        delete_btn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zm3.46-7.12l1.41-1.41L12 11.17l1.12-1.12 1.41 1.41L13.41 12.59l1.12 1.12-1.41 1.41L12 13.83l-1.12 1.12-1.41-1.41 1.12-1.12-1.12-1.12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
            </svg>
        `;
        delete_btn.classList.add('delete-btn');

        todo_actions_el.appendChild(edit_btn);
        todo_actions_el.appendChild(done_btn);
        todo_actions_el.appendChild(delete_btn);

        todo_el.appendChild(todo_actions_el);

        todoList.appendChild(todo_el);

        // Edit functionality
        edit_btn.addEventListener('click', () => {
            if (todo_input_el.hasAttribute('readonly')) {
                todo_input_el.removeAttribute('readonly');
                todo_input_el.focus();
            } else {
                todo_input_el.setAttribute('readonly', 'readonly');
            }
        });

        // Done functionality
        done_btn.addEventListener('click', () => {
            todo_input_el.classList.toggle('done');
        });

        // Delete functionality
        delete_btn.addEventListener('click', () => {
            todo_el.remove();
        });
    }
});