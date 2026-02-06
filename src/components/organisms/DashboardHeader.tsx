import { ThemeToggle } from "../organisms/ThemeToggle";
import { BarChart3 } from "lucide-react";

export const DashboardHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground">
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">Sales Dashboard</h1>
            <p className="text-xs text-muted-foreground">Analytics & Insights</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
