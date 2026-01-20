/**
 * Loading Component
 * Various loading states for the application
 */

import { memo } from 'react';
import './Loading.css';

interface LoadingProps {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
}

export const Loading = memo(function Loading({ size = 'md', text }: LoadingProps) {
    return (
        <div className={`loading loading-${size}`} role="status" aria-live="polite">
            <div className="loading-spinner">
                <div className="spinner-ring"></div>
                <div className="spinner-ring"></div>
                <div className="spinner-ring"></div>
            </div>
            {text && <span className="loading-text">{text}</span>}
            <span className="sr-only">Loading...</span>
        </div>
    );
});

/**
 * Skeleton loader for todo items
 */
export const TodoSkeleton = memo(function TodoSkeleton() {
    return (
        <div className="todo-skeleton" aria-hidden="true">
            <div className="skeleton-checkbox"></div>
            <div className="skeleton-content">
                <div className="skeleton-title"></div>
                <div className="skeleton-meta"></div>
            </div>
            <div className="skeleton-actions"></div>
        </div>
    );
});

/**
 * Loading state for todo list
 */
export const TodoListSkeleton = memo(function TodoListSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="todo-list-skeleton">
            {Array.from({ length: count }, (_, i) => (
                <TodoSkeleton key={i} />
            ))}
        </div>
    );
});
