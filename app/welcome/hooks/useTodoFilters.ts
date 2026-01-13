import { useMemo } from 'react';
import type { Todo, SortOption } from '../types';

interface FilterOptions {
  searchText: string;
  selectedUser: number | null;
  sortBy: SortOption;
  showCompleted: boolean | null;
}

export const useTodoFilters = (todos: Todo[] | undefined, filters: FilterOptions) => {
  return useMemo(() => {
    if (!todos) return [];

    let filtered = [...todos];

    // Filter by search text
    if (filters.searchText) {
      const search = filters.searchText.toLowerCase();
      filtered = filtered.filter(todo =>
        todo.title.toLowerCase().includes(search)
      );
    }

    // Filter by user
    if (filters.selectedUser) {
      filtered = filtered.filter(todo => todo.userId === filters.selectedUser);
    }

    // Filter by completion status
    if (filters.showCompleted !== null) {
      filtered = filtered.filter(todo => todo.completed === filters.showCompleted);
    }

    // Sort
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'status':
          return Number(a.completed) - Number(b.completed);
        case 'id':
        default:
          return a.id - b.id;
      }
    });

    return filtered;
  }, [todos, filters.searchText, filters.selectedUser, filters.sortBy, filters.showCompleted]);
};
