import { v4 as uuidv4 } from "uuid";

export const todos = [];


export function createTodo({ title, description, userId }) {
  const todo = {
    id: uuidv4(),
    title,
    description,
    completed: false,
    userId,
  };
  todos.push(todo);
  return todo;
}


export function getAllTodos() {
  return todos;
}


export function findTodoById(id) {
  return todos.find(t => t.id === id);
}


export function updateTodo(id, { title, description, completed, userId }) {
  const todo = findTodoById(id);
  if (!todo) return null;

  todo.title = title;
  todo.description = description;
  todo.completed = completed;
  todo.userId = userId;
  return todo;
}


export function patchTodo(id, updates) {
  const todo = findTodoById(id);
  if (!todo) return null;

  Object.assign(todo, updates);
  return todo;
}


export function deleteTodo(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}
