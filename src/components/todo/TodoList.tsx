/**
 * TodoList Component
 * Main container for displaying todos
 */

import { memo } from 'react';
import type { Todo } from '@/types/todo';
import { TodoItem } from './TodoItem';
import { TodoListSkeleton } from '@/components/common/Loading';
import { ErrorMessage } from '@/components/common/ErrorBoundary';
import './TodoList.css';

interface TodoListProps {
    todos: Todo[];
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
    onRetry: () => void;
}

export const TodoList = memo(function TodoList({
    todos,
    isLoading,
    isError,
    error,
    onRetry,
}: TodoListProps) {
    if (isLoading) {
        return (
            <div className="todo-list-container">
                <TodoListSkeleton count={4} />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="todo-list-container">
                <ErrorMessage
                    message={error?.message || 'Failed to load todos'}
                    onRetry={onRetry}
                />
            </div>
        );
    }

    if (todos.length === 0) {
        return (
            <div className="todo-list-empty">
                <div className="todo-list-empty-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <path d="M9 12h6" />
                        <path d="M9 16h6" />
                    </svg>
                </div>
                <h3 className="todo-list-empty-title">No todos yet</h3>
                <p className="todo-list-empty-text">
                    Add your first todo using the form above
                </p>
            </div>
        );
    }

    return (
        <ul className="todo-list" role="list" aria-label="Todo list">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    );
});
