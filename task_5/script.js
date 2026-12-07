(function() {
    let todoAppDiv = document.querySelector('.todo-app');
    let frm = todoAppDiv.querySelector('form');
    let input = frm.elements.name;
    let ul = todoAppDiv.querySelector('[data-view="list"]');
    let submitBtn = frm.querySelector('button[type="submit"]');
    let priority = frm.elements.priority;
    let addBtn = todoAppDiv.querySelector('.add');
    let cancelBtn = todoAppDiv.querySelector('.cancel');
    let formDiv = todoAppDiv.querySelector('.todo-app__form');
    let formEditableItem = null;
    addBtn.addEventListener('click', function() {
        formEditableItem = null;
        input.value = '';
        priority.checked = false;

        formDiv.style.display = 'block';
        input.focus();
    });
    cancelBtn.addEventListener('click', function() {
        formEditableItem = null;
        input.value = '';
        priority.checked = false;

        formDiv.style.display = 'none';
    });
    frm.addEventListener('submit', function(e) {
        e.preventDefault();
        let val = input.value.trim();
        if (val == '') {
            return;
        }
        if (formEditableItem != null) {
            let valueSpan = formEditableItem.querySelector('.todo-list__value');
            let prioritySpan = formEditableItem.querySelector('.priority');
            valueSpan.textContent = val;
            if (priority.checked) {
                prioritySpan.style.display = 'inline';
            } else {
                prioritySpan.style.display = 'none';
            }
            formEditableItem = null;
        } else {
            let li = document.createElement('li');
            li.className = 'todo-list__item';
            li.innerHTML = `
                <input type="checkbox">
                <span class="priority">ϟ</span>
                <span class="todo-list__value"></span>
                <button type="button" class="edit">✎</button>
                <button type="button" class="delete">🗑</button>
            `;
            let valueSpan = li.querySelector('.todo-list__value');
            let prioritySpan = li.querySelector('.priority');
            let checkbox = li.querySelector('input');
            let editBtn = li.querySelector('.edit');
            let deleteBtn = li.querySelector('.delete');
            valueSpan.textContent = val;
            if (priority.checked) {
                prioritySpan.style.display = 'inline';
            } else {
                prioritySpan.style.display = 'none';
            }
            checkbox.addEventListener('change', function() {
                if (checkbox.checked) {
                    valueSpan.classList.add('completed');
                } else {
                    valueSpan.classList.remove('completed');
                }
            });
            editBtn.addEventListener('click', function() {
                input.value = valueSpan.textContent;
                formEditableItem = li;
                if (prioritySpan.style.display == 'none') {
                    priority.checked = false;
                } else {
                    priority.checked = true;
                }
                formDiv.style.display = 'block';
                input.focus();
            });
            deleteBtn.addEventListener('click', function() {
                if (formEditableItem == li) {
                    formEditableItem = null;
                    input.value = '';
                    priority.checked = false;

                    formDiv.style.display = 'none';
                }
                li.remove();
            });
            ul.append(li);
        }
        input.value = '';
        priority.checked = false;
        formDiv.style.display = 'none';
    });

})();