import { motion } from 'motion/react';
import { LucideIcon, TrendingUp } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  subValue?: string;
  icon: LucideIcon;
  variant?: 'white' | 'primary' | 'secondary';
  trend?: string;
}

export default function StatCard({ label, value, subValue, icon: Icon, variant = 'white', trend }: StatCardProps) {
  const bgColor = {
    white: 'bg-surface text-on-surface',
    primary: 'bg-primary-container text-on-primary-container',
    secondary: 'bg-secondary text-white',
  }[variant];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`${bgColor} rounded-2xl p-6 shadow-sm border border-outline-variant/10 relative overflow-hidden flex flex-col justify-between h-full`}
    >
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-xs font-bold uppercase tracking-wider opacity-80">{label}</h3>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${variant === 'white' ? 'bg-secondary/10 text-secondary' : 'bg-white/20'}`}>
          <Icon size={20} />
        </div>
      </div>
      
      <div className="relative z-10">
        <p className="text-3xl font-extrabold tracking-tight">{value}</p>
        <div className="flex items-center gap-1.5 mt-2">
          {trend && (
            <span className="flex items-center gap-1 text-[13px] font-bold">
              <TrendingUp size={14} />
              {trend}
            </span>
          )}
          {subValue && !trend && (
            <span className="text-xs font-medium opacity-90">{subValue}</span>
          )}
        </div>
      </div>

      {variant === 'white' && (
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-background rounded-full opacity-40 pointer-events-none" />
      )}
    </motion.div>
  );
}
