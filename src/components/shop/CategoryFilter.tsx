import { Monitor, Smartphone, MonitorSpeaker, Columns2, Grid3X3 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", label: "All", icon: Grid3X3 },
  { id: "desktop", label: "Desktop 8K", icon: Monitor },
  { id: "mobile", label: "Mobile", icon: Smartphone },
  { id: "ultrawide", label: "Ultrawide", icon: MonitorSpeaker },
  { id: "dual", label: "Dual Monitor", icon: Columns2 },
];

const CategoryFilter = ({ activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {categories.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          variant={activeCategory === id ? "default" : "secondary"}
          className={`rounded-full gap-2 ${
            activeCategory === id 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-secondary text-secondary-foreground hover:bg-muted'
          }`}
          onClick={() => onCategoryChange(id)}
        >
          <Icon className="w-4 h-4" />
          {label}
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
