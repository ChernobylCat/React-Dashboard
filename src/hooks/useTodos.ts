/**
 * Todo Hooks
 * TanStack Query hooks for CRUD operations with optimistic updates
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Todo, CreateTodoDTO, UpdateTodoDTO, TodoFilter } from '@/types/todo';
import * as todoApi from '@/api/todoApi';
import { todoKeys } from '@/queryClient';
import { useMemo } from 'react';

/**
 * Hook to fetch all todos with optional filtering
 */
export function useTodos(filter: TodoFilter = 'all') {
    const query = useQuery({
        queryKey: todoKeys.lists(),
        queryFn: todoApi.getTodos,
    });

    // Memoized filtered todos
    const filteredTodos = useMemo(() => {
        if (!query.data) return [];

        switch (filter) {
            case 'active':
                return query.data.filter((todo) => !todo.completed);
            case 'completed':
                return query.data.filter((todo) => todo.completed);
            default:
                return query.data;
        }
    }, [query.data, filter]);

    return {
        ...query,
        todos: filteredTodos,
        allTodos: query.data ?? [],
    };
}

/**
 * Hook to fetch todo statistics
 */
export function useTodoStats() {
    return useQuery({
        queryKey: todoKeys.stats(),
        queryFn: todoApi.getTodoStats,
        staleTime: 10 * 1000, // Stats can be slightly stale
    });
}

/**
 * Hook to create a new todo with optimistic update
 */
export function useCreateTodo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (dto: CreateTodoDTO) => todoApi.createTodo(dto),

        // Optimistic update
        onMutate: async (newTodo) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

            // Snapshot previous value
            const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists());

            // Optimistically update cache
            const optimisticTodo: Todo = {
                id: `temp-${Date.now()}`,
                title: newTodo.title,
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) => [
                optimisticTodo,
                ...(old ?? []),
            ]);

            return { previousTodos };
        },

        // On error, rollback
        onError: (_err, _newTodo, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(todoKeys.lists(), context.previousTodos);
            }
        },

        // Always refetch after error or success
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
            queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
        },
    });
}

/**
 * Hook to update a todo with optimistic update
 */
export function useUpdateTodo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, dto }: { id: string; dto: UpdateTodoDTO }) =>
            todoApi.updateTodo(id, dto),

        // Optimistic update
        onMutate: async ({ id, dto }) => {
            await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

            const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists());

            queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
                old?.map((todo) =>
                    todo.id === id
                        ? { ...todo, ...dto, updatedAt: new Date().toISOString() }
                        : todo
                ) ?? []
            );

            return { previousTodos };
        },

        onError: (_err, _variables, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(todoKeys.lists(), context.previousTodos);
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
            queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
        },
    });
}

/**
 * Hook to toggle todo completion
 */
export function useToggleTodo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => todoApi.toggleTodo(id),

        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

            const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists());

            queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
                old?.map((todo) =>
                    todo.id === id
                        ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() }
                        : todo
                ) ?? []
            );

            return { previousTodos };
        },

        onError: (_err, _id, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(todoKeys.lists(), context.previousTodos);
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
            queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
        },
    });
}

/**
 * Hook to delete a todo with optimistic update
 */
export function useDeleteTodo() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => todoApi.deleteTodo(id),

        onMutate: async (id) => {
            await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

            const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists());

            queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
                old?.filter((todo) => todo.id !== id) ?? []
            );

            return { previousTodos };
        },

        onError: (_err, _id, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(todoKeys.lists(), context.previousTodos);
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
            queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
        },
    });
}

/**
 * Hook to clear all completed todos
 */
export function useClearCompleted() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => todoApi.clearCompleted(),

        onMutate: async () => {
            await queryClient.cancelQueries({ queryKey: todoKeys.lists() });

            const previousTodos = queryClient.getQueryData<Todo[]>(todoKeys.lists());

            queryClient.setQueryData<Todo[]>(todoKeys.lists(), (old) =>
                old?.filter((todo) => !todo.completed) ?? []
            );

            return { previousTodos };
        },

        onError: (_err, _variables, context) => {
            if (context?.previousTodos) {
                queryClient.setQueryData(todoKeys.lists(), context.previousTodos);
            }
        },

        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: todoKeys.lists() });
            queryClient.invalidateQueries({ queryKey: todoKeys.stats() });
        },
    });
}
