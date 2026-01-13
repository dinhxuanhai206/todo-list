import { useMemo } from 'react';
import type { Todo } from '../types';

export const useTodoStats = (todos: Todo[] | undefined) => {
  return useMemo(() => {
    if (!todos) return null;

    const completed = todos.filter(t => t.completed).length;
    const pending = todos.length - completed;
    const userCount = new Set(todos.map(t => t.userId)).size;
    const completionRate = todos.length > 0 
      ? Math.round((completed / todos.length) * 100) 
      : 0;

    return {
      total: todos.length,
      completed,
      pending,
      userCount,
      completionRate,
    };
  }, [todos]);
};
