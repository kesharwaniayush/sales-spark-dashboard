import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ChartContainer } from '../molecules/ChartContainer';
import { getCategorySales, categoryColors } from '@/data/sales';

interface CategoryChartProps {
  title?: string;
  subtitle?: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      category: string;
      value: number;
      color: string;
    };
  }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;
  const total = getCategorySales().reduce((sum, item) => sum + item.value, 0);
  const percentage = ((data.value / total) * 100).toFixed(1);

  return (
    <div className="glass-card p-4 shadow-lg border border-border/50">
      <div className="flex items-center gap-2 mb-2">
        <span 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: data.color }}
        />
        <span className="font-semibold text-foreground">{data.category}</span>
      </div>
      <div className="space-y-1">
        <p className="text-sm text-muted-foreground">
          Sales: <span className="font-medium text-foreground">${data.value.toLocaleString()}</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Share: <span className="font-medium text-foreground">{percentage}%</span>
        </p>
      </div>
    </div>
  );
};

const CustomLegend = ({ payload }: { payload?: Array<{ value: string; color: string }> }) => {
  if (!payload) return null;

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <span 
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm text-muted-foreground">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export const CategoryChart = ({ 
  title = "Sales by Category",
  subtitle = "2024 revenue distribution"
}: CategoryChartProps) => {
  const data = getCategorySales();

  return (
    <ChartContainer title={title} subtitle={subtitle}>
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              innerRadius={80}
              outerRadius={140}
              paddingAngle={3}
              dataKey="value"
              nameKey="category"
              animationDuration={800}
              animationBegin={0}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke="transparent"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </ChartContainer>
  );
};
