import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartContainer } from '../molecules/ChartContainer';
import { YearSelector } from '../molecules/YearSelector';
import { ChartTypeSelector, ChartType } from '../molecules/ChartTypeSelector';
import { SalesData, yearColors } from '@/data/sales';
import { useState } from 'react';

interface SalesChartProps {
  data: SalesData[];
  title?: string;
  subtitle?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    dataKey: string;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="glass-card p-4 shadow-lg border border-border/50">
      <p className="font-semibold text-foreground mb-2">{label}</p>
      <div className="space-y-1.5">
        {payload.map((entry, index) => {
          const prevEntry = payload.find(p => {
            const currentYear = parseInt(entry.dataKey.replace('sales', ''));
            const prevYear = currentYear - 1;
            return p.dataKey === `sales${prevYear}`;
          });
          
          const percentChange = prevEntry 
            ? ((entry.value - prevEntry.value) / prevEntry.value * 100).toFixed(1)
            : null;

          return (
            <div key={index} className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span 
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {entry.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-foreground">
                  ${entry.value.toLocaleString()}
                </span>
                {percentChange && (
                  <span className={`text-xs ${Number(percentChange) >= 0 ? 'text-chart-success' : 'text-chart-danger'}`}>
                    {Number(percentChange) >= 0 ? '+' : ''}{percentChange}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const SalesChart = ({ 
  data, 
  title = "Sales Overview",
  subtitle = "Monthly sales performance across years"
}: SalesChartProps) => {
  const [selectedYears, setSelectedYears] = useState<number[]>([2023, 2024]);
  const [chartType, setChartType] = useState<ChartType>('bar');

  const handleYearToggle = (year: number) => {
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

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 10, left: 0, bottom: 0 },
    };

    if (chartType === 'line') {
      return (
        <LineChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${(value/1000)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          {yearConfig.map(({ key, name, color }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={name}
              stroke={color}
              strokeWidth={2.5}
              dot={{ fill: color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              animationDuration={800}
            />
          ))}
        </LineChart>
      );
    }

    return (
      <BarChart {...commonProps}>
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
    );
  };

  return (
    <ChartContainer 
      title={title}
      subtitle={subtitle}
      actions={
        <div className="flex items-center gap-4">
          <YearSelector selectedYears={selectedYears} onYearToggle={handleYearToggle} />
          <ChartTypeSelector selected={chartType} onSelect={setChartType} />
        </div>
      }
    >
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};
