/**
 * TodoItem Component
 * Individual todo item with toggle, edit, and delete functionality
 */

import { memo, useState, useCallback, useRef, useEffect, type KeyboardEvent } from 'react';
import type { Todo } from '@/types/todo';
import { useToggleTodo, useUpdateTodo, useDeleteTodo } from '@/hooks';
import { validateTodoTitle } from '@/utils/validation';
import { Button } from '@/components/common/Button';
import './TodoItem.css';

interface TodoItemProps {
    todo: Todo;
}

export const TodoItem = memo(function TodoItem({ todo }: TodoItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.title);
    const [isDeleting, setIsDeleting] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const toggleTodo = useToggleTodo();
    const updateTodo = useUpdateTodo();
    const deleteTodo = useDeleteTodo();

    // Focus input when editing starts
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleToggle = useCallback(() => {
        toggleTodo.mutate(todo.id);
    }, [todo.id, toggleTodo]);

    const handleEditStart = useCallback(() => {
        setEditValue(todo.title);
        setIsEditing(true);
    }, [todo.title]);

    const handleEditCancel = useCallback(() => {
        setEditValue(todo.title);
        setIsEditing(false);
    }, [todo.title]);

    const handleEditSave = useCallback(async () => {
        const trimmedValue = editValue.trim();

        if (trimmedValue === todo.title) {
            setIsEditing(false);
            return;
        }

        const error = validateTodoTitle(trimmedValue);
        if (error) {
            return;
        }

        try {
            await updateTodo.mutateAsync({
                id: todo.id,
                dto: { title: trimmedValue },
            });
            setIsEditing(false);
        } catch {
            // Error is handled by mutation
        }
    }, [editValue, todo.id, todo.title, updateTodo]);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') {
                handleEditSave();
            } else if (e.key === 'Escape') {
                handleEditCancel();
            }
        },
        [handleEditSave, handleEditCancel]
    );

    const handleDelete = useCallback(async () => {
        setIsDeleting(true);
        try {
            await deleteTodo.mutateAsync(todo.id);
        } catch {
            setIsDeleting(false);
        }
    }, [todo.id, deleteTodo]);

    const isPending = toggleTodo.isPending || updateTodo.isPending || isDeleting;

    return (
        <li
            className={`todo-item ${todo.completed ? 'todo-item-completed' : ''} ${isPending ? 'todo-item-pending' : ''} ${isDeleting ? 'todo-item-deleting' : ''}`}
            data-testid="todo-item"
        >
            {/* Checkbox */}
            <button
                className={`todo-checkbox ${todo.completed ? 'todo-checkbox-checked' : ''}`}
                onClick={handleToggle}
                disabled={isPending}
                aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
                aria-pressed={todo.completed}
            >
                {todo.completed && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                )}
            </button>

            {/* Content */}
            <div className="todo-content">
                {isEditing ? (
                    <input
                        ref={inputRef}
                        type="text"
                        className="todo-edit-input"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onBlur={handleEditSave}
                        disabled={updateTodo.isPending}
                        maxLength={500}
                        aria-label="Edit todo title"
                    />
                ) : (
                    <span className="todo-title" onDoubleClick={handleEditStart}>
                        {todo.title}
                    </span>
                )}
            </div>

            {/* Actions */}
            {!isEditing && (
                <div className="todo-actions">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleEditStart}
                        disabled={isPending}
                        aria-label="Edit todo"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleDelete}
                        disabled={isPending}
                        loading={isDeleting}
                        aria-label="Delete todo"
                        className="todo-delete-btn"
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                    </Button>
                </div>
            )}
        </li>
    );
});
