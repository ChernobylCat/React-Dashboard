/**
 * TodoFilters Component
 * Filter controls and stats display
 */

import { memo, useCallback } from 'react';
import type { TodoFilter } from '@/types/todo';
import { useClearCompleted } from '@/hooks';
import { Button } from '@/components/common/Button';
import './TodoFilters.css';

interface TodoFiltersProps {
    filter: TodoFilter;
    onFilterChange: (filter: TodoFilter) => void;
    activeCount: number;
    completedCount: number;
    totalCount: number;
}

const FILTER_OPTIONS: { value: TodoFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
];

export const TodoFilters = memo(function TodoFilters({
    filter,
    onFilterChange,
    activeCount,
    completedCount,
    totalCount,
}: TodoFiltersProps) {
    const clearCompleted = useClearCompleted();

    const handleClearCompleted = useCallback(() => {
        if (completedCount > 0) {
            clearCompleted.mutate();
        }
    }, [completedCount, clearCompleted]);

    if (totalCount === 0) {
        return null;
    }

    return (
        <div className="todo-filters">
            {/* Stats */}
            <div className="todo-stats">
                <span className="todo-count">
                    <strong>{activeCount}</strong> item{activeCount !== 1 ? 's' : ''} left
                </span>
            </div>

            {/* Filter Buttons */}
            <div className="todo-filter-buttons" role="group" aria-label="Filter todos">
                {FILTER_OPTIONS.map((option) => (
                    <button
                        key={option.value}
                        className={`todo-filter-btn ${filter === option.value ? 'todo-filter-btn-active' : ''}`}
                        onClick={() => onFilterChange(option.value)}
                        aria-pressed={filter === option.value}
                    >
                        {option.label}
                    </button>
                ))}
            </div>

            {/* Clear Completed */}
            <div className="todo-actions-right">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleClearCompleted}
                    disabled={completedCount === 0 || clearCompleted.isPending}
                    loading={clearCompleted.isPending}
                >
                    Clear completed ({completedCount})
                </Button>
            </div>
        </div>
    );
});
