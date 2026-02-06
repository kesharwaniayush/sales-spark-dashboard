export interface SalesData {
  month: string;
  sales2022: number;
  sales2023: number;
  sales2024: number;
  category: 'Electronics' | 'Clothing' | 'Food' | 'Home' | 'Sports';
}

export interface YearlyTotal {
  year: number;
  total: number;
  growth: number;
}

export interface CategorySales {
  category: string;
  value: number;
  color: string;
}

export const salesData: SalesData[] = [
  { month: 'Jan', sales2022: 45000, sales2023: 52000, sales2024: 61000, category: 'Electronics' },
  { month: 'Feb', sales2022: 38000, sales2023: 48000, sales2024: 55000, category: 'Clothing' },
  { month: 'Mar', sales2022: 52000, sales2023: 58000, sales2024: 68000, category: 'Food' },
  { month: 'Apr', sales2022: 48000, sales2023: 62000, sales2024: 72000, category: 'Home' },
  { month: 'May', sales2022: 55000, sales2023: 68000, sales2024: 78000, category: 'Sports' },
  { month: 'Jun', sales2022: 62000, sales2023: 75000, sales2024: 88000, category: 'Electronics' },
  { month: 'Jul', sales2022: 58000, sales2023: 70000, sales2024: 82000, category: 'Clothing' },
  { month: 'Aug', sales2022: 65000, sales2023: 78000, sales2024: 92000, category: 'Food' },
  { month: 'Sep', sales2022: 70000, sales2023: 82000, sales2024: 95000, category: 'Home' },
  { month: 'Oct', sales2022: 75000, sales2023: 88000, sales2024: 102000, category: 'Sports' },
  { month: 'Nov', sales2022: 85000, sales2023: 98000, sales2024: 115000, category: 'Electronics' },
  { month: 'Dec', sales2022: 95000, sales2023: 110000, sales2024: 128000, category: 'Clothing' },
];

export const categoryColors: Record<string, string> = {
  Electronics: 'hsl(234 89% 54%)',
  Clothing: 'hsl(262 83% 58%)',
  Food: 'hsl(160 84% 39%)',
  Home: 'hsl(38 92% 50%)',
  Sports: 'hsl(340 75% 55%)',
};

export const yearColors = {
  2022: 'hsl(var(--chart-2022))',
  2023: 'hsl(var(--chart-2023))',
  2024: 'hsl(var(--chart-2024))',
  2025: 'hsl(var(--chart-2025))',
};

export const getCategorySales = (): CategorySales[] => {
  const categoryTotals: Record<string, number> = {};
  
  salesData.forEach(item => {
    const total = item.sales2024;
    if (categoryTotals[item.category]) {
      categoryTotals[item.category] += total;
    } else {
      categoryTotals[item.category] = total;
    }
  });

  return Object.entries(categoryTotals).map(([category, value]) => ({
    category,
    value,
    color: categoryColors[category],
  }));
};

export const getYearlyTotals = (): YearlyTotal[] => {
  const total2022 = salesData.reduce((sum, item) => sum + item.sales2022, 0);
  const total2023 = salesData.reduce((sum, item) => sum + item.sales2023, 0);
  const total2024 = salesData.reduce((sum, item) => sum + item.sales2024, 0);

  return [
    { year: 2022, total: total2022, growth: 0 },
    { year: 2023, total: total2023, growth: ((total2023 - total2022) / total2022) * 100 },
    { year: 2024, total: total2024, growth: ((total2024 - total2023) / total2023) * 100 },
  ];
};

export const getForecastData = () => {
  // Simple linear regression for 2025 forecast
  const data = salesData.map((item, index) => ({
    month: item.month,
    sales2022: item.sales2022,
    sales2023: item.sales2023,
    sales2024: item.sales2024,
    // Forecast based on average growth rate
    forecast2025: Math.round(item.sales2024 * 1.15 + (index * 1000)),
    trendLine: Math.round(item.sales2024 * 1.12 + (index * 800)),
  }));

  return data;
};

export const filterSalesByThreshold = (threshold: number) => {
  return salesData.filter(
    item => item.sales2024 >= threshold
  );
};

export const filterSalesByCategory = (category: string) => {
  if (category === 'All') return salesData;
  return salesData.filter(item => item.category === category);
};

export const categories = ['All', 'Electronics', 'Clothing', 'Food', 'Home', 'Sports'] as const;
export type Category = typeof categories[number];
