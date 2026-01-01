import { createProject, createTodo } from './projects.js';
import { renderProjects, renderTodoLists } from './render.js';
import { createImage } from './sidebar.js';
import close from '../images/close.svg';

export function createTodoDialog(projectId, todoContent) {
    const dialog = document.createElement('dialog');
    dialog.classList.add('todo-dialog');

    const form = document.createElement('form');
    form.method = 'dialog';
    form.classList.add('todo-form');

    /* ---------- Header ---------- */
    const header = document.createElement('h2');
    header.textContent = 'Add Todo Item';

    /* ---------- Title ---------- */
    const titleWrapper = document.createElement('div');
    titleWrapper.classList.add('title-wrapper');

    const titleLabel = document.createElement('label');
    titleLabel.textContent = 'Title';
    titleLabel.htmlFor = 'todo-title';

    const titleInput = document.createElement('input');
    titleInput.id = 'todo-title';
    titleInput.type = 'text';
    titleInput.required = true;

    titleWrapper.append(titleLabel, titleInput);

    /* ---------- Description ---------- */
    const descWrapper = document.createElement('div');
    descWrapper.classList.add('desc-wrapper');

    const descLabel = document.createElement('label');
    descLabel.textContent = 'Description';
    descLabel.htmlFor = 'todo-desc';

    const descInput = document.createElement('textarea');
    descInput.id = 'todo-desc';
    descInput.rows = 3;

    descWrapper.append(descLabel, descInput);

    /* ---------- Due Date ---------- */
    const datePriorityWrapper = document.createElement('div');
    datePriorityWrapper.classList.add('date-priority-wrapper');

    const dateWrapper = document.createElement('div');
    dateWrapper.classList.add('date-wrapper');

    const dateLabel = document.createElement('label');
    dateLabel.textContent = 'Due Date';
    dateLabel.htmlFor = 'todo-date';

    const dateInput = document.createElement('input');
    dateInput.id = 'todo-date';
    dateInput.type = 'date';

    dateWrapper.append(dateLabel, dateInput);

    /* ---------- Priority -------import { createTodo } from './projects.js';
import { renderTodoLists } from './render.js';--- */
    const priorityWrapper = document.createElement('div');
    priorityWrapper.classList.add('priority-wrapper');

    const priorityLabel = document.createElement('label');
    priorityLabel.textContent = 'Priority';
    priorityLabel.htmlFor = 'todo-priority';

    const prioritySelect = document.createElement('select');
    prioritySelect.id = 'todo-priority';

    ['Low', 'Medium', 'High'].forEach(level => {
        const option = document.createElement('option');
        option.value = level.toLowerCase();
        option.textContent = level;
        prioritySelect.appendChild(option);
    });

    priorityWrapper.append(priorityLabel, prioritySelect);

    datePriorityWrapper.append(dateWrapper, priorityWrapper);
    
    /* ---------- Actions ---------- */
    const actions = document.createElement('div');
    actions.classList.add('dialog-actions');

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.value = 'cancel';
    cancelBtn.textContent = 'Cancel';

    cancelBtn.addEventListener('click', () => {
        dialog.close();
    })

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'submit';
    confirmBtn.value = 'confirm';
    confirmBtn.textContent = 'Confirm';

    actions.append(cancelBtn, confirmBtn);

    /* ---------- Assemble ---------- */
    form.append(
        header,
        titleWrapper,
        descWrapper,
        datePriorityWrapper,
        actions
    );

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        createTodo(
            projectId,
            titleInput.value.trim(),
            descInput.value.trim(),
            dateInput.value,
            prioritySelect.value
        );

        dialog.close();
        form.reset();

        renderTodoLists(projectId, todoContent);
    });

    dialog.appendChild(form);

    return dialog;
}

export function createTodoItemDialog(todoItem) {
    const dialog = document.createElement('dialog');
    dialog.classList.add('todo-item-dialog', todoItem.priority);

    const closeIcon = createImage(close, 'icon', 'close-icon');
    closeIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        dialog.close();
    })

    const header = document.createElement('h2');
    header.textContent = todoItem.title;

    const descTitle = document.createElement('div');
    descTitle.classList.add('desc-title');
    descTitle.textContent = 'Description:';

    const descContent = document.createElement('div');
    descContent.classList.add('desc-content');
    descContent.textContent = todoItem.description;

    const datePriorityWrapper = document.createElement('div');
    datePriorityWrapper.classList.add('item-date-priority-wrapper');

    const dueDate = document.createElement('div');
    dueDate.textContent = 'Due: ' + todoItem.dueDate;
    dueDate.classList.add('item-due-date');

    const priority = document.createElement('div');
    priority.classList.add('item-priority');
    priority.textContent = 'Priority: ' + todoItem.priority;

    datePriorityWrapper.append(dueDate, priority);
    dialog.append(
        closeIcon,
        header,
        descTitle,
        descContent,
        datePriorityWrapper
    );

    return dialog;
}

export function createProjectDialog() {
    const dialog = document.createElement('dialog');
    dialog.classList.add('add-project-dialog');

    const form = document.createElement('form');
    form.method = 'dialog';
    form.classList.add('todo-form');

    /* ---------- Header ---------- */
    const header = document.createElement('h2');
    header.textContent = 'Add Project';

    /* ---------- Title ---------- */
    const titleWrapper = document.createElement('div');
    titleWrapper.classList.add('title-wrapper');

    const titleLabel = document.createElement('label');
    titleLabel.textContent = 'Title';
    titleLabel.htmlFor = 'project-title';

    const titleInput = document.createElement('input');
    titleInput.id = 'project-title';
    titleInput.type = 'text';
    titleInput.required = true;

    titleWrapper.append(titleLabel, titleInput);

    /* ---------- Actions ---------- */
    const actions = document.createElement('div');
    actions.classList.add('dialog-actions');

    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.value = 'cancel';
    cancelBtn.textContent = 'Cancel';

    cancelBtn.addEventListener('click', () => {
        dialog.close();
    })

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'submit';
    confirmBtn.value = 'confirm';
    confirmBtn.textContent = 'Confirm';

    actions.append(cancelBtn, confirmBtn);

    form.append(
        header,
        titleWrapper,
        actions
    );

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        createProject(titleInput.value.trim());

        dialog.close();
        form.reset();

        renderProjects();
    });

    dialog.appendChild(form);

    return dialog;
}