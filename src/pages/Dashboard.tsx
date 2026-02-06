import { useState, useMemo } from 'react';
import { DashboardHeader } from '@/components/organisms/DashboardHeader';
import { SalesChart } from '@/components/organisms/SalesChart';
import { SalesComparisonChart } from '@/components/organisms/SalesComparisonChart';
import { ForecastChart } from '@/components/organisms/ForecastChart';
import { CategoryChart } from '@/components/organisms/CategoryChart';
import { StatCard } from '@/components/molecules/StatCard';
import { FilterInput } from '@/components/molecules/FilterInput';
import { 
  salesData, 
  getYearlyTotals, 
  filterSalesByThreshold, 
  filterSalesByCategory,
  Category 
} from '@/data/sales';
import { TrendingUp, DollarSign, ShoppingCart, Target } from 'lucide-react';

const Dashboard = () => {
  const [threshold, setThreshold] = useState(0);
  const [category, setCategory] = useState<Category>('All');

  const filteredData = useMemo(() => {
    let data = salesData;
    if (threshold > 0) {
      data = filterSalesByThreshold(threshold);
    }
    if (category !== 'All') {
      data = filterSalesByCategory(category);
    }
    return data;
  }, [threshold, category]);

  const yearlyTotals = getYearlyTotals();
  const latestYear = yearlyTotals[yearlyTotals.length - 1];
  const previousYear = yearlyTotals[yearlyTotals.length - 2];

  const avgMonthlySales = Math.round(latestYear.total / 12);
  const totalTransactions = salesData.length * 847; // Simulated transaction count

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="container py-8">
        {/* Page Title */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight text-foreground">
            Welcome back
          </h2>
          <p className="text-muted-foreground mt-1">
            Here's an overview of your sales performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Revenue (2024)"
            value={latestYear.total}
            change={latestYear.growth}
            icon={<DollarSign className="h-5 w-5" />}
          />
          <StatCard
            title="Average Monthly"
            value={avgMonthlySales}
            change={((avgMonthlySales - (previousYear.total / 12)) / (previousYear.total / 12)) * 100}
            icon={<TrendingUp className="h-5 w-5" />}
          />
          <StatCard
            title="Total Transactions"
            value={totalTransactions.toLocaleString()}
            icon={<ShoppingCart className="h-5 w-5" />}
          />
          <StatCard
            title="YoY Growth"
            value={`+${latestYear.growth.toFixed(1)}%`}
            icon={<Target className="h-5 w-5" />}
          />
        </div>

        {/* Filters */}
        <div className="glass-card p-6 mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Filters</h3>
          <FilterInput
            threshold={threshold}
            onThresholdChange={setThreshold}
            category={category}
            onCategoryChange={setCategory}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
          <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
            <SalesChart data={filteredData} />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <SalesComparisonChart data={filteredData} />
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
            <ForecastChart />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
            <CategoryChart />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
