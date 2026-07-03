import { useState } from 'react';
import { Filter, X, ChevronDown, Sparkles, TrendingUp, Clock, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFeed, SortOption, AIRating, FundingRange, TeamSize, BusinessModel } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const industries = ['FinTech', 'HealthTech', 'SaaS', 'AI', 'E-commerce', 'CleanTech', 'EdTech', 'AgriTech'];
const stages = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+'];
const locations = ['Cairo', 'Alexandria', 'Giza', 'New Cairo', '6th of October', 'Smart Village', 'Mansoura'];
const fundingRanges: FundingRange[] = ['$50k-$250k', '$250k-$1M', '$1M+'];
const aiRatings: { value: AIRating; label: string; color: string }[] = [
  { value: 'high', label: 'High (80+)', color: 'text-success' },
  { value: 'medium', label: 'Medium (60-79)', color: 'text-warning' },
  { value: 'low', label: 'Low (<60)', color: 'text-destructive' },
];
const businessModels: BusinessModel[] = ['B2B', 'B2C', 'B2B2C', 'Marketplace', 'SaaS'];
const teamSizes: TeamSize[] = ['Solo', '2-5', '6-15', '15+'];

type FilterType = 'industry' | 'stage' | 'location' | 'fundingRange' | 'aiRating' | 'businessModel' | 'teamSize' | 'sort';

const sortOptions: { value: SortOption; label: string; icon: React.ReactNode }[] = [
  { value: 'recent', label: 'Recent', icon: <Clock className="h-3 w-3" /> },
  { value: 'mostSaved', label: 'Most Saved', icon: <Bookmark className="h-3 w-3" /> },
  { value: 'trending', label: 'Trending', icon: <TrendingUp className="h-3 w-3" /> },
];

export function FilterChips() {
  const { activeFilters, setFilters, clearAllFilters, hasActiveFilters } = useFeed();
  const [expandedFilter, setExpandedFilter] = useState<FilterType | null>(null);

  const toggleArrayFilter = <T extends string>(
    type: 'industry' | 'stage' | 'location' | 'fundingRange' | 'aiRating' | 'businessModel' | 'teamSize',
    value: T
  ) => {
    const current = activeFilters[type] as T[];
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value];
    setFilters({ [type]: updated });
  };

  const getActiveLabel = (type: FilterType, label: string) => {
    if (type === 'sort') {
      const sortLabel = sortOptions.find(s => s.value === activeFilters.sortBy)?.label;
      return activeFilters.sortBy !== 'recent' ? sortLabel || label : label;
    }
    const count = (activeFilters[type as keyof typeof activeFilters] as string[])?.length || 0;
    if (count === 0) return label;
    if (count === 1) return (activeFilters[type as keyof typeof activeFilters] as string[])[0];
    return `${count} selected`;
  };

  const isFilterActive = (type: FilterType): boolean => {
    if (type === 'sort') return activeFilters.sortBy !== 'recent';
    return ((activeFilters[type as keyof typeof activeFilters] as string[])?.length || 0) > 0;
  };

  return (
    <div className="space-y-3">
      {/* Sort Options Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <div className="flex items-center gap-1 shrink-0">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </div>
        {sortOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => setFilters({ sortBy: option.value })}
            className={cn(
              "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0",
              activeFilters.sortBy === option.value
                ? "bg-primary/20 text-primary border border-primary/30"
                : "bg-white/[0.04] text-muted-foreground border border-white/[0.08] hover:bg-white/[0.08]"
            )}
          >
            {option.icon}
            {option.label}
          </button>
        ))}
      </div>

      {/* Filter Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <div className="flex items-center gap-1 text-muted-foreground shrink-0">
          <Filter className="h-4 w-4" />
        </div>

        {/* Industry Filter */}
        <FilterDropdown
          label={getActiveLabel('industry', 'Sector')}
          isOpen={expandedFilter === 'industry'}
          onToggle={() => setExpandedFilter(expandedFilter === 'industry' ? null : 'industry')}
          hasActive={isFilterActive('industry')}
        />

        {/* Location Filter */}
        <FilterDropdown
          label={getActiveLabel('location', 'Location')}
          isOpen={expandedFilter === 'location'}
          onToggle={() => setExpandedFilter(expandedFilter === 'location' ? null : 'location')}
          hasActive={isFilterActive('location')}
        />

        {/* Funding Range Filter */}
        <FilterDropdown
          label={getActiveLabel('fundingRange', 'Raising')}
          isOpen={expandedFilter === 'fundingRange'}
          onToggle={() => setExpandedFilter(expandedFilter === 'fundingRange' ? null : 'fundingRange')}
          hasActive={isFilterActive('fundingRange')}
        />

        {/* AI Rating Filter */}
        <FilterDropdown
          label={getActiveLabel('aiRating', 'AI Score')}
          isOpen={expandedFilter === 'aiRating'}
          onToggle={() => setExpandedFilter(expandedFilter === 'aiRating' ? null : 'aiRating')}
          hasActive={isFilterActive('aiRating')}
          icon={<Sparkles className="h-3 w-3" />}
        />

        {/* Business Model Filter */}
        <FilterDropdown
          label={getActiveLabel('businessModel', 'Model')}
          isOpen={expandedFilter === 'businessModel'}
          onToggle={() => setExpandedFilter(expandedFilter === 'businessModel' ? null : 'businessModel')}
          hasActive={isFilterActive('businessModel')}
        />

        {/* Team Size Filter */}
        <FilterDropdown
          label={getActiveLabel('teamSize', 'Team')}
          isOpen={expandedFilter === 'teamSize'}
          onToggle={() => setExpandedFilter(expandedFilter === 'teamSize' ? null : 'teamSize')}
          hasActive={isFilterActive('teamSize')}
        />

        {/* Stage Filter */}
        <FilterDropdown
          label={getActiveLabel('stage', 'Stage')}
          isOpen={expandedFilter === 'stage'}
          onToggle={() => setExpandedFilter(expandedFilter === 'stage' ? null : 'stage')}
          hasActive={isFilterActive('stage')}
        />

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="shrink-0 text-xs h-7 px-2 text-muted-foreground hover:text-foreground rounded-full"
          >
            <X className="h-3 w-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Expanded Filter Options */}
      <AnimatePresence>
        {expandedFilter && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 py-2">
              {expandedFilter === 'industry' && industries.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.industry.includes(option)}
                  onClick={() => toggleArrayFilter('industry', option)}
                />
              ))}
              {expandedFilter === 'stage' && stages.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.stage.includes(option)}
                  onClick={() => toggleArrayFilter('stage', option)}
                />
              ))}
              {expandedFilter === 'location' && locations.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.location.includes(option)}
                  onClick={() => toggleArrayFilter('location', option)}
                />
              ))}
              {expandedFilter === 'fundingRange' && fundingRanges.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.fundingRange.includes(option)}
                  onClick={() => toggleArrayFilter('fundingRange', option)}
                />
              ))}
              {expandedFilter === 'aiRating' && aiRatings.map((option) => (
                <FilterChip
                  key={option.value}
                  label={option.label}
                  isActive={activeFilters.aiRating.includes(option.value)}
                  onClick={() => toggleArrayFilter('aiRating', option.value)}
                  className={activeFilters.aiRating.includes(option.value) ? '' : option.color}
                />
              ))}
              {expandedFilter === 'businessModel' && businessModels.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.businessModel.includes(option)}
                  onClick={() => toggleArrayFilter('businessModel', option)}
                />
              ))}
              {expandedFilter === 'teamSize' && teamSizes.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  isActive={activeFilters.teamSize.includes(option)}
                  onClick={() => toggleArrayFilter('teamSize', option)}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterDropdown({
  label,
  isOpen,
  onToggle,
  hasActive,
  icon,
}: {
  label: string;
  isOpen: boolean;
  onToggle: () => void;
  hasActive: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        "flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 border",
        isOpen
          ? "bg-primary/20 text-primary border-primary/30"
          : hasActive
            ? "bg-primary/10 text-primary border-primary/20"
            : "bg-white/[0.04] text-muted-foreground border-white/[0.08] hover:bg-white/[0.08]"
      )}
    >
      {icon}
      {label}
      <ChevronDown className={cn("h-3 w-3 transition-transform", isOpen && "rotate-180")} />
    </button>
  );
}

function FilterChip({
  label,
  isActive,
  onClick,
  className,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-full text-xs font-medium transition-all border",
        isActive
          ? "bg-primary/20 text-primary border-primary/30"
          : "bg-white/[0.04] text-muted-foreground border-white/[0.08] hover:bg-white/[0.08]",
        className
      )}
    >
      {label}
    </button>
  );
}