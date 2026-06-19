import { cn } from '@/lib/utils';

export default function StatBadge({ label, value, icon: Icon, color = 'green', size = 'md' }) {
  const colorMap = {
    green: 'text-primary border-primary/20 bg-primary/10',
    blue: 'text-blue-400 border-blue-400/20 bg-blue-400/10',
    purple: 'text-purple-400 border-purple-400/20 bg-purple-400/10',
    gold: 'text-yellow-400 border-yellow-400/20 bg-yellow-400/10',
    red: 'text-red-400 border-red-400/20 bg-red-400/10',
  };

  const sizeMap = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border font-medium', colorMap[color], sizeMap[size])}>
      {Icon && <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />}
      {value && <span className="font-bold">{value}</span>}
      {label && <span className="opacity-80">{label}</span>}
    </span>
  );
}