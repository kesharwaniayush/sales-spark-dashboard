import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
  className?: string;
}

const variantStyles = {
  default: 'bg-primary/10 text-primary',
  success: 'bg-chart-success/10 text-chart-success',
  warning: 'bg-chart-warning/10 text-chart-warning',
  danger: 'bg-chart-danger/10 text-chart-danger',
};

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium transition-smooth',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
