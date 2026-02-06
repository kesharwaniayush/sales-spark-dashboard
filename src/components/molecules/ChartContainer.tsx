import { cn } from "@/lib/utils";
import { useRef, ReactNode } from "react";
import { IconButton } from "../atoms/IconButton";
import { Download } from "lucide-react";
import { toPng } from "html-to-image";
import { toast } from "@/hooks/use-toast";

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
  downloadable?: boolean;
}

export const ChartContainer = ({
  title,
  subtitle,
  children,
  className,
  actions,
  downloadable = true,
}: ChartContainerProps) => {
  const chartRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!chartRef.current) return;

    try {
      const dataUrl = await toPng(chartRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: 'white',
      });

      const link = document.createElement('a');
      link.download = `${title.toLowerCase().replace(/\s+/g, '-')}-chart.png`;
      link.href = dataUrl;
      link.click();

      toast({
        title: "Chart downloaded!",
        description: "The chart has been saved as a PNG image.",
      });
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Unable to download the chart. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className={cn('chart-container animate-fade-in', className)}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          {actions}
          {downloadable && (
            <IconButton
              variant="outline"
              size="sm"
              onClick={handleDownload}
              title="Download as PNG"
            >
              <Download className="h-4 w-4" />
            </IconButton>
          )}
        </div>
      </div>
      <div ref={chartRef} className="w-full">
        {children}
      </div>
    </div>
  );
};
