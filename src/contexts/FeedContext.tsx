import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { FeedItem } from '@/types';
import { mockStartups } from '@/data/mockData';

export type SortOption = 'recent' | 'mostSaved' | 'trending';
export type AIRating = 'low' | 'medium' | 'high';
export type FundingRange = '$50k-$250k' | '$250k-$1M' | '$1M+';
export type TeamSize = 'Solo' | '2-5' | '6-15' | '15+';
export type BusinessModel = 'B2B' | 'B2C' | 'B2B2C' | 'Marketplace' | 'SaaS';

interface ActiveFilters {
  industry: string[];
  stage: string[];
  location: string[];
  fundingRange: FundingRange[];
  aiRating: AIRating[];
  businessModel: BusinessModel[];
  teamSize: TeamSize[];
  sortBy: SortOption;
}

interface FeedContextType {
  feedItems: FeedItem[];
  filteredItems: FeedItem[];
  followingItems: FeedItem[];
  savedItems: FeedItem[];
  toggleLike: (id: string) => void;
  toggleSave: (id: string) => void;
  toggleInterest: (id: string) => void;
  toggleFollow: (id: string) => void;
  isFollowingMode: boolean;
  setFollowingMode: (mode: boolean) => void;
  activeFilters: ActiveFilters;
  setFilters: (filters: Partial<ActiveFilters>) => void;
  clearAllFilters: () => void;
  hasActiveFilters: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const FeedContext = createContext<FeedContextType | undefined>(undefined);

const defaultFilters: ActiveFilters = {
  industry: [],
  stage: [],
  location: [],
  fundingRange: [],
  aiRating: [],
  businessModel: [],
  teamSize: [],
  sortBy: 'recent',
};

export function FeedProvider({ children }: { children: ReactNode }) {
  const [feedItems, setFeedItems] = useState<FeedItem[]>(
    mockStartups.map(s => ({ ...s, isLiked: false, isSaved: false, isInterested: false, isFollowed: false }))
  );
  const [isFollowingMode, setFollowingMode] = useState(false);
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>(defaultFilters);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleLike = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isLiked: !item.isLiked, likes: item.isLiked ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
  };

  const toggleSave = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isSaved: !item.isSaved, saves: item.isSaved ? item.saves - 1 : item.saves + 1 }
          : item
      )
    );
  };

  const toggleInterest = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isInterested: !item.isInterested, interests: item.isInterested ? item.interests - 1 : item.interests + 1 }
          : item
      )
    );
  };

  const toggleFollow = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, isFollowed: !item.isFollowed }
          : item
      )
    );
  };

  const getFundingRange = (goal: number): FundingRange => {
    if (goal <= 250000) return '$50k-$250k';
    if (goal <= 1000000) return '$250k-$1M';
    return '$1M+';
  };

  const getAIRating = (score?: number): AIRating => {
    if (!score) return 'low';
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const filteredItems = useMemo(() => {
    let items = [...feedItems];

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item =>
        item.name.toLowerCase().includes(query) ||
        item.founderName.toLowerCase().includes(query) ||
        item.industry.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (activeFilters.industry.length > 0) {
      items = items.filter(item => activeFilters.industry.includes(item.industry));
    }
    if (activeFilters.stage.length > 0) {
      items = items.filter(item => activeFilters.stage.includes(item.stage));
    }
    if (activeFilters.location.length > 0) {
      items = items.filter(item => 
        activeFilters.location.some(loc => item.location.toLowerCase().includes(loc.toLowerCase()))
      );
    }
    if (activeFilters.fundingRange.length > 0) {
      items = items.filter(item => activeFilters.fundingRange.includes(getFundingRange(item.fundingGoal)));
    }
    if (activeFilters.aiRating.length > 0) {
      items = items.filter(item => activeFilters.aiRating.includes(getAIRating(item.aiAnalysis?.score)));
    }
    if (activeFilters.businessModel.length > 0) {
      items = items.filter(item => activeFilters.businessModel.includes(item.businessModel));
    }
    if (activeFilters.teamSize.length > 0) {
      items = items.filter(item => activeFilters.teamSize.includes(item.teamSize));
    }

    // Apply sorting
    switch (activeFilters.sortBy) {
      case 'recent':
        items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'mostSaved':
        items.sort((a, b) => b.saves - a.saves);
        break;
      case 'trending':
        items.sort((a, b) => (b.likes + b.saves + b.interests) - (a.likes + a.saves + a.interests));
        break;
    }

    return items;
  }, [feedItems, activeFilters, searchQuery]);

  const savedItems = feedItems.filter(item => item.isSaved);
  const followingItems = feedItems.filter(item => item.isFollowed);

  const setFilters = (filters: Partial<ActiveFilters>) => {
    setActiveFilters(prev => ({ ...prev, ...filters }));
  };

  const clearAllFilters = () => {
    setActiveFilters(defaultFilters);
    setSearchQuery('');
  };

  const hasActiveFilters = 
    activeFilters.industry.length > 0 ||
    activeFilters.stage.length > 0 ||
    activeFilters.location.length > 0 ||
    activeFilters.fundingRange.length > 0 ||
    activeFilters.aiRating.length > 0 ||
    activeFilters.businessModel.length > 0 ||
    activeFilters.teamSize.length > 0 ||
    activeFilters.sortBy !== 'recent' ||
    searchQuery.trim().length > 0;

  return (
    <FeedContext.Provider value={{
      feedItems,
      filteredItems,
      followingItems,
      savedItems,
      toggleLike,
      toggleSave,
      toggleInterest,
      toggleFollow,
      isFollowingMode,
      setFollowingMode,
      activeFilters,
      setFilters,
      clearAllFilters,
      hasActiveFilters,
      searchQuery,
      setSearchQuery,
    }}>
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (context === undefined) {
    throw new Error('useFeed must be used within a FeedProvider');
  }
  return context;
}
