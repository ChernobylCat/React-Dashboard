/**
 * Todo Types
 * Core type definitions for the Todo application
 */

/** Unique identifier for todos */
export type TodoId = string;

/** Filter options for todo list */
export type TodoFilter = 'all' | 'active' | 'completed';

/** Core Todo entity */
export interface Todo {
    id: TodoId;
    title: string;
    completed: boolean;
    createdAt: string;
    updatedAt: string;
}

/** DTO for creating a new todo */
export interface CreateTodoDTO {
    title: string;
}

/** DTO for updating an existing todo */
export interface UpdateTodoDTO {
    title?: string;
    completed?: boolean;
}

/** Response wrapper for API calls */
export interface ApiResponse<T> {
    data: T;
    success: boolean;
    error?: string;
}

/** Paginated response for list queries */
export interface PaginatedResponse<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
}
