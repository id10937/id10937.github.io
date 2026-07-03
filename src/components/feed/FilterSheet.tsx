import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useFeed } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const industries = ['HealthTech', 'CleanTech', 'FinTech', 'EdTech', 'AgriTech', 'AI/ML', 'SaaS', 'E-commerce'];
const stages = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+'];
const locations = ['San Francisco, CA', 'New York, NY', 'Austin, TX', 'Boston, MA', 'Los Angeles, CA', 'Remote'];

interface FilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FilterSheet({ open, onOpenChange }: FilterSheetProps) {
  const { activeFilters, setFilters } = useFeed();

  const toggleFilter = (type: 'industry' | 'stage' | 'location', value: string) => {
    const current = activeFilters[type];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    setFilters({ [type]: updated });
  };

  const clearAll = () => {
    setFilters({ industry: [], stage: [], location: [] });
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader className="flex flex-row items-center justify-between">
          <SheetTitle>Filters</SheetTitle>
          <Button variant="ghost" size="sm" onClick={clearAll}>
            Clear all
          </Button>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <FilterSection
            title="Industry"
            options={industries}
            selected={activeFilters.industry}
            onToggle={(value) => toggleFilter('industry', value)}
          />
          <FilterSection
            title="Stage"
            options={stages}
            selected={activeFilters.stage}
            onToggle={(value) => toggleFilter('stage', value)}
          />
          <FilterSection
            title="Location"
            options={locations}
            selected={activeFilters.location}
            onToggle={(value) => toggleFilter('location', value)}
          />
        </div>

        <div className="mt-8">
          <Button className="w-full" onClick={() => onOpenChange(false)}>
            Apply Filters
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function FilterSection({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isSelected = selected.includes(option);
          return (
            <button
              key={option}
              onClick={() => onToggle(option)}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all',
                isSelected
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              )}
            >
              {isSelected && <Check className="h-3 w-3" />}
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
