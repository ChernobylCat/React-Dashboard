/**
 * TodoForm Component
 * Form for adding new todos with validation
 */

import { memo, useState, useCallback, type FormEvent, type ChangeEvent } from 'react';
import { Button } from '@/components/common/Button';
import { useCreateTodo } from '@/hooks';
import { validateTodoTitle } from '@/utils/validation';
import './TodoForm.css';

export const TodoForm = memo(function TodoForm() {
    const [title, setTitle] = useState('');
    const [error, setError] = useState<string | null>(null);
    const createTodo = useCreateTodo();

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        if (error) setError(null);
    }, [error]);

    const handleSubmit = useCallback(
        async (e: FormEvent) => {
            e.preventDefault();

            const validationError = validateTodoTitle(title);
            if (validationError) {
                setError(validationError);
                return;
            }

            try {
                await createTodo.mutateAsync({ title: title.trim() });
                setTitle('');
                setError(null);
            } catch {
                setError('Failed to create todo. Please try again.');
            }
        },
        [title, createTodo]
    );

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <div className="todo-form-input-wrapper">
                <input
                    type="text"
                    className={`todo-form-input ${error ? 'todo-form-input-error' : ''}`}
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={handleChange}
                    disabled={createTodo.isPending}
                    aria-label="New todo title"
                    aria-invalid={!!error}
                    maxLength={500}
                />
                <Button
                    type="submit"
                    variant="primary"
                    loading={createTodo.isPending}
                    disabled={!title.trim()}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Add
                </Button>
            </div>
            {error && (
                <p className="todo-form-error" role="alert">
                    {error}
                </p>
            )}
        </form>
    );
});
