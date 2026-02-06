import { Input } from "../atoms/Input";
import { Select } from "../atoms/Select";
import { Search, Filter } from "lucide-react";
import { Category, categories } from "@/data/sales";

interface FilterInputProps {
  threshold: number;
  onThresholdChange: (value: number) => void;
  category: Category;
  onCategoryChange: (value: Category) => void;
}

export const FilterInput = ({
  threshold,
  onThresholdChange,
  category,
  onCategoryChange,
}: FilterInputProps) => {
  const categoryOptions = categories.map((cat) => ({
    value: cat,
    label: cat,
  }));

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <Input
          type="number"
          label="Min. Sales Threshold"
          placeholder="Enter minimum sales..."
          icon={<Filter className="h-4 w-4" />}
          value={threshold || ''}
          onChange={(e) => onThresholdChange(Number(e.target.value) || 0)}
        />
      </div>
      <div className="flex-1">
        <Select
          label="Filter by Category"
          options={categoryOptions}
          value={category}
          onChange={(e) => onCategoryChange(e.target.value as Category)}
        />
      </div>
    </div>
  );
};
