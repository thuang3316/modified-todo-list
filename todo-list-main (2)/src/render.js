import { createProject, deleteProject, getProjects, createTodo, deleteTodo, getTodoList, createCompletedList, deleteCompletedList, getCompletedList } from './projects.js';
import {createImage} from './sidebar.js';
import {createTodoDialog, createTodoItemDialog, createProjectDialog} from './dialog.js';
import addCircle from '../images/add-circle.svg';
import trash from '../images/trash.svg';
import cross from '../images/remove.svg';
import check from '../images/check.svg';
import { format } from 'date-fns';

export function renderAddProjectButton() {
    const content = document.querySelector('.content');
    const addIcon = createImage(addCircle, 'icon', 'add-project-icon');
    const dialog = document.querySelector('.add-project-dialog') || createProjectDialog();
    document.body.appendChild(dialog);

    addIcon.addEventListener('click', () => {
        dialog.showModal();
    });

    content.appendChild(addIcon);
}

export function renderProjects() {
    const content = document.querySelector('.content');
    const projects = getProjects(); 
    content.innerHTML = '';

    const cardContainer = document.createElement('div');
    cardContainer.classList.add('card-container');

    projects.forEach(project => {
        const card = document.createElement('div');
        card.textContent = project.title;
        card.classList.add('project-card');
        card.id = project.id;

        const removeIcon = createImage(trash, 'icon', 'remove-icon')

        removeIcon.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteProject(project.id);
            renderProjects(); 
        });

        card.appendChild(removeIcon);
        card.addEventListener('click', () => {
            content.innerHTML = '';
            content.classList.add('todo');
            
            // create todo header
            const todoHeader = document.createElement('div');
            todoHeader.classList.add('todo-header');

            const todoTitle = document.createElement('header');
            todoTitle.classList.add('todo-title');
            todoTitle.textContent = card.textContent;
            todoHeader.appendChild(todoTitle);
            
            const addTodoBtn = document.createElement('button');
            addTodoBtn.classList.add('add-todo-btn');
            addTodoBtn.textContent = 'add TODO';

            const todoContent = document.createElement('div');
            todoContent.classList.add('todo-content');

            const dialog = document.querySelector('.todo-dialog') || createTodoDialog(project.id, todoContent);
            document.body.appendChild(dialog);

            addTodoBtn.addEventListener('click', () => {
                dialog.showModal();
            })
            todoHeader.appendChild(addTodoBtn);

            content.appendChild(todoHeader);

            // render todo lists
            renderTodoLists(project.id, todoContent);

            content.appendChild(todoContent);

        });
        
        cardContainer.appendChild(card);
    });
    content.appendChild(cardContainer);

    renderAddProjectButton();
}

export function createTodoCard(projectId, todoItem) {
    const todoCard = document.createElement('div');
    todoCard.classList.add('todo-card');

    const todoCardTitle = document.createElement('div');
    todoCardTitle.textContent = todoItem.title;
    todoCardTitle.classList.add('todo-card-title');

    const todoCardDescription = document.createElement('div');
    todoCardDescription.textContent = todoItem.description;
    todoCardDescription.classList.add('todo-card-description');

    const todoCardDueDate = document.createElement('div');
    todoCardDueDate.textContent = 'Due: ' + todoItem.dueDate;
    todoCardDueDate.classList.add('todo-card-dueDate');

    todoCard.classList.add(todoItem.priority); // todoItem.priority should be a string that leads to different coloring schemes

    const crossIcon = createImage(cross, 'icon', 'cross-icon');

    crossIcon.addEventListener('click', (e) => {
        e.stopPropagation();

        const todoContent = document.querySelector('.todo-content')
        deleteTodo(projectId, todoItem.id);
        renderTodoLists(projectId, todoContent);
    })

    const checkIcon = createImage(check, 'icon', 'check-icon');
    checkIcon.addEventListener('click', (e) => {
        e.stopPropagation();

        const currentDate = format(new Date(), 'yyyy-MM-dd');

        createCompletedList(todoItem.title, todoItem.description, currentDate);

        const todoContent = document.querySelector('.todo-content')
        deleteTodo(projectId, todoItem.id);
        renderTodoLists(projectId, todoContent);
    })

    todoCard.append(todoCardTitle, todoCardDueDate, checkIcon, crossIcon);
    const todoItemDialog = document.querySelector('.todo-item-dialog') || createTodoItemDialog(todoItem);
    document.body.appendChild(todoItemDialog);

    todoCard.addEventListener('click', () => {
        todoItemDialog.showModal();
    })

    return todoCard;
}

export function renderTodoLists(projectId, todoContent) {
    const todoLists = getTodoList(projectId);
    todoContent.innerHTML = '';
    todoLists.forEach(todoItem => {
        const todoCard = createTodoCard(projectId, todoItem);
        todoContent.appendChild(todoCard);
    })
}

// render 'Completed' page
export function renderCompleted() {
    const content = document.querySelector('.content');
    const completedList = getCompletedList();
    content.innerHTML = '';

    content.classList.add('completed')
    const header = document.createElement('div');
    header.classList.add('completed-tasks-header');

    const title = document.createElement('header');
    title.textContent = 'Completed Tasks';
    title.classList.add('completed-tasks-title');

    header.appendChild(title);
    content.appendChild(header);

    completedList.forEach(completedItem => {
        const todoCard = document.createElement('div');
        todoCard.classList.add('completed-todo-card');

        const todoCardTitle = document.createElement('div');
        todoCardTitle.textContent = completedItem.title;
        todoCardTitle.classList.add('completed-todo-card-title');

        const finishDate = document.createElement('div');
        finishDate.textContent = 'Completed at: ' + completedItem.currentDate;
        finishDate.classList.add('completed-date');

        todoCard.append(todoCardTitle, finishDate);
        content.appendChild(todoCard);
    });

    const trashIcon = createImage(trash, 'icon', 'trash-all');
    trashIcon.addEventListener('click', () => {
        deleteCompletedList();
        renderCompleted();
    })
    content.appendChild(trashIcon);

}