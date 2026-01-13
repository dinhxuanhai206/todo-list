import { memo } from 'react';
import type { Todo, User } from '../types';

interface TodoItemProps {
  todo: Todo;
  user?: User;
  onToggle: (id: number) => void;
  viewMode: 'grid' | 'list';
}

export const TodoItem = memo(({ todo, user, onToggle, viewMode }: TodoItemProps) => {
  const isCompleted = todo.completed;
  
  const baseStyles = "group cursor-pointer transition-all duration-200 rounded-lg border hover:shadow-sm";
  const completedStyles = "bg-emerald-50/50 border-emerald-200 hover:border-emerald-300 dark:bg-emerald-950/20 dark:border-emerald-900/40 dark:hover:border-emerald-800/60";
  const pendingStyles = "bg-white border-gray-200 hover:border-gray-300 dark:bg-gray-900 dark:border-gray-800 dark:hover:border-gray-700";
  const layoutStyles = viewMode === 'grid' ? "p-3 space-y-2" : "p-3 flex items-center gap-3";

  const handleClick = () => onToggle(todo.id);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle(todo.id);
    }
  };

  return (
    <div
      className={`${baseStyles} ${isCompleted ? completedStyles : pendingStyles} ${layoutStyles}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`${isCompleted ? 'Mark as incomplete' : 'Mark as complete'}: ${todo.title}`}
    >
      {/* Main content */}
      <div className={`flex items-center gap-2.5 ${viewMode === 'list' ? 'flex-1 min-w-0' : ''}`}>
        {/* Checkbox */}
        <div className="flex-shrink-0">
          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
            isCompleted 
              ? 'bg-emerald-600 border-emerald-600 dark:bg-emerald-500 dark:border-emerald-500' 
              : 'border-gray-400 dark:border-gray-600 group-hover:border-gray-500 dark:group-hover:border-gray-500'
          }`}>
            {isCompleted && (
              <svg 
                className="w-2.5 h-2.5 text-white" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="3" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
        </div>

        {/* Text content */}
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium text-gray-900 dark:text-gray-100 leading-tight ${
            isCompleted ? 'line-through opacity-60' : ''
          }`}>
            {todo.title}
          </p>
          
          {user && (
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-500 truncate">
              {user.name}
            </p>
          )}
        </div>

        {/* Status badge - only in list view */}
        {viewMode === 'list' && (
          <div className="flex-shrink-0">
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
              isCompleted 
                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' 
                : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
            }`}>
              {isCompleted ? 'Done' : 'Todo'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
});

TodoItem.displayName = 'TodoItem';
