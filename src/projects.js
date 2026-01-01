let projects = []; 

const savedProjects = localStorage.getItem('projects');
if (savedProjects) {
  projects = JSON.parse(savedProjects);
}

function saveProjects() {
  localStorage.setItem('projects', JSON.stringify(projects));
}

export function createProject(title) {
  projects.push({
    id: crypto.randomUUID(),
    title,
    todos: []
  });
  saveProjects();
}

export function deleteProject(id) {
  projects = projects.filter(p => p.id !== id);
  saveProjects();
}

export function getProjects() {
  return projects;
}

export function createTodo(projectId, title, description, dueDate, priority) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  project.todos.push({
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority
  });
  saveProjects();
}

export function deleteTodo(projectId, todoId) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  project.todos = project.todos.filter(t => t.id !== todoId);
  saveProjects();
}

export function getTodoList(projectId) {
  const project = projects.find(p => p.id === projectId);
  return project ? project.todos : [];
}

// create completed todo list array
const savedCompletedList = localStorage.getItem('completedList');
let completedList = savedCompletedList ? JSON.parse(savedCompletedList) : [];

function saveCompletedList() {
  localStorage.setItem('completedList', JSON.stringify(completedList));
}

export function createCompletedList(title, description, currentDate) {
  completedList.push({
    id: crypto.randomUUID(),
    title: title,
    description: description,
    currentDate: currentDate
  });
  saveCompletedList();
}

export function deleteCompletedList() {
  // Currently, I only added a deleteAll icon to delete all the completed items if needed.
  completedList = [];
  saveCompletedList();
}

export function getCompletedList() {
  return completedList;
}