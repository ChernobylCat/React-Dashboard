/**
 * Main Application Component
 * Todo app with TanStack Query integration
 */

import { useState, useCallback, useMemo } from 'react';
import type { TodoFilter } from '@/types/todo';
import { useTodos } from '@/hooks';
import { TodoForm, TodoList, TodoFilters } from '@/components/todo';
import { ErrorBoundary } from '@/components/common';
import './App.css';

function App() {
  const [filter, setFilter] = useState<TodoFilter>('all');
  const { todos, allTodos, isLoading, isError, error, refetch } = useTodos(filter);

  const handleFilterChange = useCallback((newFilter: TodoFilter) => {
    setFilter(newFilter);
  }, []);

  const handleRetry = useCallback(() => {
    refetch();
  }, [refetch]);

  // Calculate stats
  const stats = useMemo(() => {
    const completed = allTodos.filter((t) => t.completed).length;
    return {
      total: allTodos.length,
      active: allTodos.length - completed,
      completed,
    };
  }, [allTodos]);

  return (
    <div className="app">
      {/* Background decorations */}
      <div className="app-bg-decoration app-bg-decoration-1" aria-hidden="true" />
      <div className="app-bg-decoration app-bg-decoration-2" aria-hidden="true" />

      <main className="app-main">
        <div className="app-container">
          {/* Header */}
          <header className="app-header">
            <h1 className="app-title">todos</h1>
            <p className="app-subtitle">
              Organize your tasks with style
            </p>
          </header>

          {/* Main Content */}
          <div className="app-content">
            <ErrorBoundary>
              {/* Add Todo Form */}
              <TodoForm />

              {/* Todo List */}
              <TodoList
                todos={todos}
                isLoading={isLoading}
                isError={isError}
                error={error}
                onRetry={handleRetry}
              />

              {/* Filters */}
              <TodoFilters
                filter={filter}
                onFilterChange={handleFilterChange}
                activeCount={stats.active}
                completedCount={stats.completed}
                totalCount={stats.total}
              />
            </ErrorBoundary>
          </div>

          {/* Footer */}
          <footer className="app-footer">
            <p>Double-click to edit a todo</p>
            <p>
              Built with <span className="heart">♥</span> using React & TanStack Query
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
