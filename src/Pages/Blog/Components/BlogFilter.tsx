import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  Search, 
  Calendar, 
  Tag, 
  SortAsc, 
  SortDesc, 
  X
} from 'lucide-react';
import { useDarkMode } from '../../../contexts/DarkModeContext';
import { blogPosts, blogCategories } from '../../../data/blogDataLoader';
import { BlogPost } from '../../../types/blog';
import styles from './BlogFilter.module.scss';

interface BlogFilterProps {
  onFilteredPosts: (posts: BlogPost[]) => void;
  onFilterChange: (filters: FilterState) => void;
  filteredCount: number;
  totalCount: number;
  onShowTags?: () => void;
  showTags?: boolean;
}

interface FilterState {
  searchQuery: string;
  selectedCategories: string[];
  selectedTags: string[];
  sortBy: 'newest' | 'oldest' | 'title-asc' | 'title-desc' | 'read-time-asc' | 'read-time-desc';
  dateRange: {
    start: string;
    end: string;
  };
}

const BlogFilter: React.FC<BlogFilterProps> = ({ onFilteredPosts, onFilterChange, filteredCount, totalCount, onShowTags, showTags }) => {
  const { isDarkMode } = useDarkMode();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    selectedCategories: [],
    selectedTags: [],
    sortBy: 'newest',
    dateRange: {
      start: '',
      end: ''
    }
  });

  // Get unique values for filter options
  const allTags = Array.from(new Set(blogPosts.flatMap(post => post.tags)));

  // Apply filters and sorting
  useEffect(() => {
    let filteredPosts = [...blogPosts];

    // Search filter
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.selectedCategories.length > 0) {
      filteredPosts = filteredPosts.filter(post =>
        filters.selectedCategories.includes(post.category)
      );
    }

    // Tag filter
    if (filters.selectedTags.length > 0) {
      filteredPosts = filteredPosts.filter(post =>
        filters.selectedTags.some(tag => post.tags.includes(tag))
      );
    }


    // Date range filter
    if (filters.dateRange.start || filters.dateRange.end) {
      filteredPosts = filteredPosts.filter(post => {
        const postDate = new Date(post.publishedAt);
        const startDate = filters.dateRange.start ? new Date(filters.dateRange.start) : null;
        const endDate = filters.dateRange.end ? new Date(filters.dateRange.end) : null;
        
        if (startDate && postDate < startDate) return false;
        if (endDate && postDate > endDate) return false;
        return true;
      });
    }

    // Sorting
    filteredPosts.sort((a, b) => {
      switch (filters.sortBy) {
        case 'newest':
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        case 'oldest':
          return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'read-time-asc':
          return a.readTime - b.readTime;
        case 'read-time-desc':
          return b.readTime - a.readTime;
        default:
          return 0;
      }
    });

    onFilteredPosts(filteredPosts);
    onFilterChange(filters);
  }, [filters, onFilteredPosts, onFilterChange]);

  const handleSearchChange = (value: string) => {
    setFilters(prev => ({ ...prev, searchQuery: value }));
  };



  const handleSortChange = (sortBy: FilterState['sortBy']) => {
    setFilters(prev => ({ ...prev, sortBy }));
  };

  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    setFilters(prev => ({
      ...prev,
      dateRange: { ...prev.dateRange, [field]: value }
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      searchQuery: '',
      selectedCategories: [],
      selectedTags: [],
      sortBy: 'newest',
      dateRange: { start: '', end: '' }
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.searchQuery) count++;
    if (filters.selectedCategories.length > 0) count++;
    if (filters.selectedTags.length > 0) count++;
    if (filters.dateRange.start || filters.dateRange.end) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <div className={`${styles.blogFilter} ${isDarkMode ? styles.dark : ''}`}>
      {/* Mobile Filter Toggle */}
      <div className={styles.mobileFilterToggle}>
        <button
          className={styles.filterToggleButton}
          onClick={() => setShowMobileFilters(!showMobileFilters)}
        >
          <Filter size={20} />
          <span>Filters</span>
          {activeFiltersCount > 0 && (
            <span className={styles.activeCount}>{activeFiltersCount}</span>
          )}
        </button>
      </div>

      {/* Filter Panel */}
      <div className={`${styles.filterPanel} ${showMobileFilters ? styles.mobileOpen : ''}`}>

        {/* Search */}
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>
            <Search size={16} />
            Search
          </label>
          <input
            type="text"
            placeholder="Search articles, authors, tags..."
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Sort */}
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>
            <SortAsc size={16} />
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleSortChange(e.target.value as FilterState['sortBy'])}
            className={styles.sortSelect}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="title-asc">Title A-Z</option>
            <option value="title-desc">Title Z-A</option>
            <option value="read-time-asc">Shortest Read</option>
            <option value="read-time-desc">Longest Read</option>
          </select>
        </div>

        {/* Categories */}
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>
            <Tag size={16} />
            Categories
          </label>
          <select
            value={filters.selectedCategories[0] || ''}
            onChange={(e) => {
              const value = e.target.value;
              setFilters(prev => ({ 
                ...prev, 
                selectedCategories: value ? [value] : [] 
              }));
            }}
            className={styles.dropdownSelect}
          >
            <option value="">All Categories</option>
            {blogCategories.map(category => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tags */}
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>
            <Tag size={16} />
            Tags
          </label>
          <button
            type="button"
            onClick={onShowTags}
            className={`${styles.tagsButton} ${showTags ? styles.active : ''}`}
          >
            <Tag size={16} />
            {showTags ? 'Hide Tags' : 'Show Popular Tags'}
          </button>
        </div>


        {/* Date Range */}
        <div className={styles.filterSection}>
          <label className={styles.filterLabel}>
            <Calendar size={16} />
            Date Range
          </label>
          <div className={styles.dateRange}>
            <input
              type="date"
              placeholder="Start Date"
              value={filters.dateRange.start}
              onChange={(e) => handleDateRangeChange('start', e.target.value)}
              className={styles.dateInput}
            />
            <span className={styles.dateSeparator}>to</span>
            <input
              type="date"
              placeholder="End Date"
              value={filters.dateRange.end}
              onChange={(e) => handleDateRangeChange('end', e.target.value)}
              className={styles.dateInput}
            />
          </div>
        </div>

        {/* Stories Counter and Reset Button */}
        <div className={styles.resetFilterRow}>
          <span className={styles.filteredText}>
            {filteredCount === totalCount ? 'Latest Stories' : `Filtered Stories (${filteredCount})`}
          </span>
          {activeFiltersCount > 0 && (
            <button
              className={styles.clearButton}
              onClick={clearAllFilters}
            >
              <X size={16} />
              Reset Filter
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default BlogFilter;
