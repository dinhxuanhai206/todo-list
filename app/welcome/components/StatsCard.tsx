interface StatsCardProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
    userCount: number;
    completionRate: number;
  };
}

const StatItem = ({ value, label, color }: { value: number | string; label: string; color: string }) => (
  <div className="text-center">
    <div className={`text-2xl font-bold ${color}`}>{value}</div>
    <div className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">{label}</div>
  </div>
);

export const StatsCard = ({ stats }: StatsCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Overview
        </h2>
        <span className="text-xs text-gray-500 dark:text-gray-500">
          {stats.completed} of {stats.total}
        </span>
      </div>
      
      <div className="grid grid-cols-5 gap-4 mb-4">
        <StatItem 
          value={stats.total} 
          label="Total" 
          color="text-gray-900 dark:text-gray-100" 
        />
        <StatItem 
          value={stats.completed} 
          label="Done" 
          color="text-emerald-600 dark:text-emerald-400" 
        />
        <StatItem 
          value={stats.pending} 
          label="Todo" 
          color="text-amber-600 dark:text-amber-400" 
        />
        <StatItem 
          value={stats.userCount} 
          label="Users" 
          color="text-blue-600 dark:text-blue-400" 
        />
        <StatItem 
          value={`${stats.completionRate}%`} 
          label="Progress" 
          color="text-purple-600 dark:text-purple-400" 
        />
      </div>
      
      {/* Progress Bar */}
      <div className="bg-gray-200 dark:bg-gray-800 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-emerald-500 to-emerald-600 dark:from-emerald-400 dark:to-emerald-500 h-full transition-all duration-500 ease-out"
          style={{ width: `${stats.completionRate}%` }}
        />
      </div>
    </div>
  );
};
