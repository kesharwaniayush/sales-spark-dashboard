import { cn } from "@/lib/utils";

interface YearSelectorProps {
  selectedYears: number[];
  onYearToggle: (year: number) => void;
}

const years = [
  { year: 2022, color: 'bg-chart-2022' },
  { year: 2023, color: 'bg-chart-2023' },
  { year: 2024, color: 'bg-chart-2024' },
  { year: 2025, color: 'bg-chart-2025' },
];

export const YearSelector = ({ selectedYears, onYearToggle }: YearSelectorProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {years.map(({ year, color }) => {
        const isSelected = selectedYears.includes(year);
        return (
          <button
            key={year}
            onClick={() => onYearToggle(year)}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium',
              'border transition-smooth focus-ring',
              isSelected
                ? 'bg-secondary border-border text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-secondary/50'
            )}
          >
            <span className={cn('w-2.5 h-2.5 rounded-full', color)} />
            {year}
            {year === 2025 && (
              <span className="text-xs text-muted-foreground">(Forecast)</span>
            )}
          </button>
        );
      })}
    </div>
  );
};
