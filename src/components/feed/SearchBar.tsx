import { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Sparkles, MapPin, Building2, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFeed, AIRating } from '@/contexts/FeedContext';
import { cn } from '@/lib/utils';

interface SearchSuggestion {
  type: 'startup' | 'founder' | 'industry' | 'location' | 'stage';
  label: string;
  value: string;
  icon?: React.ReactNode;
  subtitle?: string;
}

export function SearchBar() {
  const { feedItems, setFilters, activeFilters, setSearchQuery, searchQuery } = useFeed();
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState(searchQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate autocomplete suggestions
  const suggestions = useMemo((): SearchSuggestion[] => {
    if (!inputValue.trim()) return [];
    
    const query = inputValue.toLowerCase();
    const results: SearchSuggestion[] = [];

    // Search startups
    feedItems.forEach(item => {
      if (item.name.toLowerCase().includes(query)) {
        results.push({
          type: 'startup',
          label: item.name,
          value: item.name,
          icon: <Building2 className="h-4 w-4" />,
          subtitle: `${item.industry} • ${item.stage}`
        });
      }
    });

    // Search founders
    feedItems.forEach(item => {
      if (item.founderName.toLowerCase().includes(query)) {
        results.push({
          type: 'founder',
          label: item.founderName,
          value: item.founderName,
          icon: <Sparkles className="h-4 w-4" />,
          subtitle: `Founder of ${item.name}`
        });
      }
    });

    // Get unique industries
    const industries = [...new Set(feedItems.map(item => item.industry))];
    industries.forEach(industry => {
      if (industry.toLowerCase().includes(query)) {
        results.push({
          type: 'industry',
          label: industry,
          value: industry,
          icon: <TrendingUp className="h-4 w-4" />,
          subtitle: 'Industry'
        });
      }
    });

    // Get unique locations
    const locations = [...new Set(feedItems.map(item => item.location))];
    locations.forEach(location => {
      if (location.toLowerCase().includes(query)) {
        results.push({
          type: 'location',
          label: location,
          value: location,
          icon: <MapPin className="h-4 w-4" />,
          subtitle: 'Location'
        });
      }
    });

    // Get unique stages
    const stages = [...new Set(feedItems.map(item => item.stage))];
    stages.forEach(stage => {
      if (stage.toLowerCase().includes(query)) {
        results.push({
          type: 'stage',
          label: stage,
          value: stage,
          icon: <TrendingUp className="h-4 w-4" />,
          subtitle: 'Stage'
        });
      }
    });

    return results.slice(0, 8);
  }, [inputValue, feedItems]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
        if (!inputValue.trim()) {
          setIsExpanded(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [inputValue]);

  const handleExpand = () => {
    setIsExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSearch = (value: string) => {
    setInputValue(value);
    setSearchQuery(value);
    setShowSuggestions(value.trim().length > 0);
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setInputValue(suggestion.label);
    setShowSuggestions(false);
    
    // Apply filter based on suggestion type
    switch (suggestion.type) {
      case 'industry':
        setFilters({ industry: [...activeFilters.industry, suggestion.value] });
        break;
      case 'location':
        setFilters({ location: [...activeFilters.location, suggestion.value] });
        break;
      case 'stage':
        setFilters({ stage: [...activeFilters.stage, suggestion.value] });
        break;
      default:
        setSearchQuery(suggestion.value);
    }
  };

  const handleClear = () => {
    setInputValue('');
    setSearchQuery('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      if (!inputValue.trim()) {
        setIsExpanded(false);
      }
    } else if (e.key === 'Enter') {
      setShowSuggestions(false);
    }
  };

  return (
    <div ref={containerRef} className="relative flex-1">
      <motion.div
        initial={false}
        animate={{ 
          width: isExpanded ? '100%' : '40px',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={cn(
          "relative flex items-center gap-2 rounded-full overflow-hidden",
          isExpanded 
            ? "bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] shadow-[0_4px_24px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.05)]" 
            : "bg-transparent"
        )}
      >
        {!isExpanded ? (
          <button
            onClick={handleExpand}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/[0.08] transition-colors"
          >
            <Search className="h-4 w-4 text-white/70" />
          </button>
        ) : (
          <>
            <div className="flex h-10 items-center px-3">
              <Search className="h-4 w-4 text-white/50" />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => inputValue.trim() && setShowSuggestions(true)}
              placeholder="Search startups, founders, industries..."
              className="flex-1 h-10 bg-transparent text-sm text-white placeholder:text-white/40 outline-none pr-2"
            />
            {inputValue && (
              <button
                onClick={handleClear}
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/[0.1] mr-2 transition-colors"
              >
                <X className="h-3.5 w-3.5 text-white/60" />
              </button>
            )}
          </>
        )}
      </motion.div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden z-50"
          >
            <div className="p-2 space-y-0.5">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={`${suggestion.type}-${suggestion.value}-${index}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.08] transition-colors text-left group"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-white/60 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                    {suggestion.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{suggestion.label}</p>
                    {suggestion.subtitle && (
                      <p className="text-xs text-white/50 truncate">{suggestion.subtitle}</p>
                    )}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-white/30 font-medium px-2 py-1 rounded-full bg-white/[0.04]">
                    {suggestion.type}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
