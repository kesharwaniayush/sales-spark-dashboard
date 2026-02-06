import { cn } from "@/lib/utils";
import { BarChart3, LineChart, PieChart } from "lucide-react";
import { IconButton } from "../atoms/IconButton";

export type ChartType = 'bar' | 'line' | 'pie';

interface ChartTypeSelectorProps {
  selected: ChartType;
  onSelect: (type: ChartType) => void;
  className?: string;
}

const chartTypes = [
  { type: 'bar' as const, icon: BarChart3, label: 'Bar Chart' },
  { type: 'line' as const, icon: LineChart, label: 'Line Chart' },
  { type: 'pie' as const, icon: PieChart, label: 'Pie Chart' },
];

export const ChartTypeSelector = ({ selected, onSelect, className }: ChartTypeSelectorProps) => {
  return (
    <div className={cn('flex items-center gap-1 p-1 rounded-lg bg-secondary', className)}>
      {chartTypes.map(({ type, icon: Icon, label }) => (
        <IconButton
          key={type}
          variant={selected === type ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onSelect(type)}
          title={label}
          className={cn(
            selected === type && 'shadow-sm'
          )}
        >
          <Icon className="h-4 w-4" />
        </IconButton>
      ))}
    </div>
  );
};
