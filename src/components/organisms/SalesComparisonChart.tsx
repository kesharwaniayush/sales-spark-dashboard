import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
} from 'recharts';
import { ChartContainer } from '../molecules/ChartContainer';
import { YearSelector } from '../molecules/YearSelector';
import { SalesData, yearColors } from '@/data/sales';
import { useState } from 'react';

interface SalesComparisonChartProps {
  data: SalesData[];
  title?: string;
  subtitle?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    dataKey: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  // Calculate year-over-year comparison
  const sortedPayload = [...payload].sort((a, b) => {
    const yearA = parseInt(a.dataKey.replace('sales', ''));
    const yearB = parseInt(b.dataKey.replace('sales', ''));
    return yearA - yearB;
  });

  return (
    <div className="glass-card p-4 shadow-lg border border-border/50">
      <p className="font-semibold text-foreground mb-3">{label}</p>
      <div className="space-y-2">
        {sortedPayload.map((entry, index) => {
          const year = parseInt(entry.dataKey.replace('sales', ''));
          const prevEntry = index > 0 ? sortedPayload[index - 1] : null;
          const percentChange = prevEntry 
            ? ((entry.value - prevEntry.value) / prevEntry.value * 100)
            : null;

          return (
            <div key={entry.dataKey} className="space-y-1">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                  <span 
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: yearColors[year as keyof typeof yearColors] }}
                  />
                  <span className="text-sm text-muted-foreground">{year}</span>
                </div>
                <span className="font-medium text-foreground">
                  ${entry.value.toLocaleString()}
                </span>
              </div>
              {percentChange !== null && (
                <div className="text-xs text-right">
                  <span className={percentChange >= 0 ? 'text-chart-success' : 'text-chart-danger'}>
                    {percentChange >= 0 ? '↑' : '↓'} {Math.abs(percentChange).toFixed(1)}% vs {year - 1}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SalesComparisonChart = ({ 
  data, 
  title = "Year-over-Year Comparison",
  subtitle = "Direct comparison of sales performance"
}: SalesComparisonChartProps) => {
  const [selectedYears, setSelectedYears] = useState<number[]>([2022, 2023, 2024]);

  const handleYearToggle = (year: number) => {
    if (year === 2025) return; // Exclude forecast from comparison
    setSelectedYears(prev => 
      prev.includes(year) 
        ? prev.filter(y => y !== year)
        : [...prev, year].sort()
    );
  };

  const yearConfig = [
    { key: 'sales2022', name: '2022', color: yearColors[2022] },
    { key: 'sales2023', name: '2023', color: yearColors[2023] },
    { key: 'sales2024', name: '2024', color: yearColors[2024] },
  ].filter(year => selectedYears.includes(parseInt(year.name)));

  return (
    <ChartContainer 
      title={title}
      subtitle={subtitle}
      actions={
        <YearSelector 
          selectedYears={selectedYears.filter(y => y !== 2025)} 
          onYearToggle={handleYearToggle} 
        />
      }
    >
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${(value/1000)}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted))' }} />
            <Legend />
            {yearConfig.map(({ key, name, color }) => (
              <Bar
                key={key}
                dataKey={key}
                name={name}
                fill={color}
                radius={[4, 4, 0, 0]}
                animationDuration={800}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};
