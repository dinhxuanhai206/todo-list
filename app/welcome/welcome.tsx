import { useState, useMemo, useCallback } from 'react';
import { useTodos, useToggleTodo } from './hooks/useTodos';
import { useUsers } from './hooks/useUsers';
import { useTodoFilters } from './hooks/useTodoFilters';
import { useTodoStats } from './hooks/useTodoStats';
import { TodoItem } from './components/TodoItem';
import { FilterBar } from './components/FilterBar';
import { StatsCard } from './components/StatsCard';
import { Pagination } from './components/Pagination';
import { ThemeToggle } from './components/ThemeToggle';
import type { SortOption, ViewMode } from './types';

const ITEMS_PER_PAGE = 10;

// Loading Component
const LoadingState = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
    <div className="text-center space-y-4">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600 dark:border-gray-800 dark:border-t-blue-500" />
      <p className="text-base text-gray-600 dark:text-gray-400 font-medium">Loading todos...</p>
    </div>
  </div>
);

// Error Component
const ErrorState = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
    <div className="bg-white dark:bg-gray-900 border border-red-200 dark:border-red-900/50 rounded-xl p-8 max-w-md shadow-sm">
      <h2 className="text-xl font-semibold text-red-900 dark:text-red-200 mb-2">
        Unable to Load Todos
      </h2>
      <p className="text-gray-700 dark:text-gray-400">
        Failed to fetch todos. Please check your connection and try again.
      </p>
    </div>
  </div>
);

// Empty State Component
const EmptyState = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
    <div className="text-center space-y-2">
      <p className="text-xl font-medium text-gray-700 dark:text-gray-300">No todos found</p>
      <p className="text-sm text-gray-500 dark:text-gray-500">Start by adding your first todo</p>
    </div>
  </div>
);

const TodoList = () => {
  // Data fetching
  const { data: todos, isLoading: todosLoading, error: todosError } = useTodos();
  const { data: users, userMap, isLoading: usersLoading } = useUsers();
  const toggleTodo = useToggleTodo();

  // Local state
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('id');
  const [selectedUser, setSelectedUser] = useState<number | null>(null);
  const [showCompleted, setShowCompleted] = useState<boolean | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [currentPage, setCurrentPage] = useState(1);

  // Memoized filtered todos
  const filteredTodos = useTodoFilters(todos, {
    searchText,
    selectedUser,
    sortBy,
    showCompleted,
  });

  // Statistics
  const stats = useTodoStats(todos);

  // Pagination
  const totalPages = Math.ceil(filteredTodos.length / ITEMS_PER_PAGE);
  const paginatedTodos = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTodos.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredTodos, currentPage]);

  // Reset to page 1 when filters change
  const createFilterHandler = useCallback(<T,>(setter: (value: T) => void) => {
    return (value: T) => {
      setter(value);
      setCurrentPage(1);
    };
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchText('');
    setSelectedUser(null);
    setShowCompleted(null);
    setCurrentPage(1);
  }, []);

  // Loading state
  if (todosLoading || usersLoading) {
    return <LoadingState />;
  }

  // Error state
  if (todosError) {
    return <ErrorState />;
  }

  // Empty state
  if (!todos || todos.length === 0) {
    return <EmptyState />;
  }

  const hasActiveFilters = searchText || selectedUser || showCompleted !== null;
  const hasResults = filteredTodos.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200">
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Todo Manager
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Organize and track your tasks efficiently
          </p>
        </header>

        {/* Statistics */}
        {stats && <StatsCard stats={stats} />}

        {/* Filters */}
        <FilterBar
          searchText={searchText}
          onSearchChange={createFilterHandler(setSearchText)}
          sortBy={sortBy}
          onSortChange={createFilterHandler(setSortBy)}
          selectedUser={selectedUser}
          onUserChange={createFilterHandler(setSelectedUser)}
          showCompleted={showCompleted}
          onCompletedFilterChange={createFilterHandler(setShowCompleted)}
          users={users || []}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Results count */}
        {hasResults && (
          <div className="mb-4 text-sm font-medium text-gray-600 dark:text-gray-400">
            {filteredTodos.length === todos.length ? (
              <span>Showing all {todos.length} todos</span>
            ) : (
              <span>Found {filteredTodos.length} of {todos.length} todos</span>
            )}
          </div>
        )}

        {/* Todo List or Empty State */}
        {!hasResults ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-12 text-center">
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              No todos match your filters
            </p>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="px-6 py-2.5 bg-blue-600 text-white dark:bg-blue-500 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium shadow-sm"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className={
              viewMode === 'grid'
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                : 'flex flex-col gap-3'
            }>
              {paginatedTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  user={userMap[todo.userId]}
                  onToggle={toggleTodo.mutate}
                  viewMode={viewMode}
                />
              ))}
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              itemsPerPage={ITEMS_PER_PAGE}
              totalItems={filteredTodos.length}
            />
          </>
        )}
      </div>
    </div>
  );
};

export default TodoList;
