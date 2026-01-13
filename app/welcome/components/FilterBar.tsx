import type { SortOption, User, ViewMode } from '../types';

interface FilterBarProps {
  searchText: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  selectedUser: number | null;
  onUserChange: (value: number | null) => void;
  showCompleted: boolean | null;
  onCompletedFilterChange: (value: boolean | null) => void;
  users: User[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

const inputBaseStyles = "px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all outline-none";

export const FilterBar = ({
  searchText,
  onSearchChange,
  sortBy,
  onSortChange,
  selectedUser,
  onUserChange,
  showCompleted,
  onCompletedFilterChange,
  users,
  viewMode,
  onViewModeChange,
}: FilterBarProps) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search Input */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search todos..."
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            className={`w-full ${inputBaseStyles}`}
            aria-label="Search todos"
          />
        </div>

        {/* Sort Dropdown */}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className={inputBaseStyles}
          aria-label="Sort by"
        >
          <option value="id">Sort by ID</option>
          <option value="title">Sort by Title</option>
          <option value="status">Sort by Status</option>
        </select>

        {/* User Filter */}
        <select
          value={selectedUser || ''}
          onChange={(e) => onUserChange(e.target.value ? Number(e.target.value) : null)}
          className={inputBaseStyles}
          aria-label="Filter by user"
        >
          <option value="">All Users</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={showCompleted === null ? 'all' : showCompleted ? 'completed' : 'pending'}
          onChange={(e) => {
            const val = e.target.value;
            onCompletedFilterChange(val === 'all' ? null : val === 'completed');
          }}
          className={inputBaseStyles}
          aria-label="Filter by status"
        >
          <option value="all">All Status</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>

        {/* View Mode Toggle */}
        <div className="flex gap-1 border border-gray-300 dark:border-gray-700 rounded-lg p-1 bg-gray-50 dark:bg-gray-800">
          <button
            onClick={() => onViewModeChange('list')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === 'list'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
          >
            List
          </button>
          <button
            onClick={() => onViewModeChange('grid')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
            }`}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
          >
            Grid
          </button>
        </div>
      </div>
    </div>
  );
};
