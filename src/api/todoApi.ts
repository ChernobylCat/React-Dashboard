/**
 * Todo API Layer
 * Mock API with simulated network latency for realistic UX
 * Uses LocalStorage for persistence
 */

import type { Todo, CreateTodoDTO, UpdateTodoDTO } from '@/types/todo';
import { getStorageData, setStorageData } from '@/utils/storage';
import { generateId, sanitizeInput } from '@/utils/validation';

const TODOS_STORAGE_KEY = 'todos';
const SIMULATED_DELAY = 300; // ms - realistic network latency

/**
 * Simulate network delay for realistic UX
 */
function delay(ms: number = SIMULATED_DELAY): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Get all todos from storage
 */
function getTodosFromStorage(): Todo[] {
    return getStorageData<Todo[]>(TODOS_STORAGE_KEY, []);
}

/**
 * Save todos to storage
 */
function saveTodosToStorage(todos: Todo[]): void {
    setStorageData(TODOS_STORAGE_KEY, todos);
}

/**
 * Fetch all todos
 */
export async function getTodos(): Promise<Todo[]> {
    await delay();
    return getTodosFromStorage();
}

/**
 * Fetch a single todo by ID
 */
export async function getTodoById(id: string): Promise<Todo | null> {
    await delay();
    const todos = getTodosFromStorage();
    return todos.find((todo) => todo.id === id) ?? null;
}

/**
 * Create a new todo
 */
export async function createTodo(dto: CreateTodoDTO): Promise<Todo> {
    await delay();

    const sanitizedTitle = sanitizeInput(dto.title);

    if (!sanitizedTitle) {
        throw new Error('Title is required');
    }

    const now = new Date().toISOString();
    const newTodo: Todo = {
        id: generateId(),
        title: sanitizedTitle,
        completed: false,
        createdAt: now,
        updatedAt: now,
    };

    const todos = getTodosFromStorage();
    todos.unshift(newTodo); // Add to beginning
    saveTodosToStorage(todos);

    return newTodo;
}

/**
 * Update an existing todo
 */
export async function updateTodo(
    id: string,
    dto: UpdateTodoDTO
): Promise<Todo> {
    await delay();

    const todos = getTodosFromStorage();
    const index = todos.findIndex((todo) => todo.id === id);

    if (index === -1) {
        throw new Error('Todo not found');
    }

    const updatedTodo: Todo = {
        ...todos[index],
        ...(dto.title !== undefined && { title: sanitizeInput(dto.title) }),
        ...(dto.completed !== undefined && { completed: dto.completed }),
        updatedAt: new Date().toISOString(),
    };

    todos[index] = updatedTodo;
    saveTodosToStorage(todos);

    return updatedTodo;
}

/**
 * Delete a todo
 */
export async function deleteTodo(id: string): Promise<void> {
    await delay();

    const todos = getTodosFromStorage();
    const filteredTodos = todos.filter((todo) => todo.id !== id);

    if (filteredTodos.length === todos.length) {
        throw new Error('Todo not found');
    }

    saveTodosToStorage(filteredTodos);
}

/**
 * Toggle todo completion status
 */
export async function toggleTodo(id: string): Promise<Todo> {
    const todo = await getTodoById(id);

    if (!todo) {
        throw new Error('Todo not found');
    }

    return updateTodo(id, { completed: !todo.completed });
}

/**
 * Clear all completed todos
 */
export async function clearCompleted(): Promise<void> {
    await delay();

    const todos = getTodosFromStorage();
    const activeTodos = todos.filter((todo) => !todo.completed);
    saveTodosToStorage(activeTodos);
}

/**
 * Get todo statistics
 */
export async function getTodoStats(): Promise<{
    total: number;
    active: number;
    completed: number;
}> {
    await delay(100); // Faster for stats

    const todos = getTodosFromStorage();
    const completed = todos.filter((todo) => todo.completed).length;

    return {
        total: todos.length,
        active: todos.length - completed,
        completed,
    };
}
