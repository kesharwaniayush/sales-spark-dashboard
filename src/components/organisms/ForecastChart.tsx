import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ReferenceLine,
} from 'recharts';
import { ChartContainer } from '../molecules/ChartContainer';
import { getForecastData, yearColors } from '@/data/sales';

interface ForecastChartProps {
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
        {payload.map((entry, index) => (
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
            <span className="font-medium text-foreground">
              ${entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ForecastChart = ({ 
  title = "2025 Sales Forecast",
  subtitle = "Projected sales with trend line analysis"
}: ForecastChartProps) => {
  const data = getForecastData();

  return (
    <ChartContainer title={title} subtitle={subtitle}>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradient2024" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={yearColors[2024]} stopOpacity={0.3} />
                <stop offset="95%" stopColor={yearColors[2024]} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradient2025" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={yearColors[2025]} stopOpacity={0.3} />
                <stop offset="95%" stopColor={yearColors[2025]} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(value) => `$${(value/1000)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="sales2024"
              name="2024 Actual"
              stroke={yearColors[2024]}
              fill="url(#gradient2024)"
              strokeWidth={2}
              animationDuration={800}
            />
            <Area
              type="monotone"
              dataKey="forecast2025"
              name="2025 Forecast"
              stroke={yearColors[2025]}
              fill="url(#gradient2025)"
              strokeWidth={2}
              strokeDasharray="5 5"
              animationDuration={800}
            />
            <Line
              type="monotone"
              dataKey="trendLine"
              name="Trend Line"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};
