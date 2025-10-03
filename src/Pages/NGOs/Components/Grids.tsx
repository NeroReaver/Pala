import React, { useState, useMemo } from 'react';
import { Search, Filter, Globe, Heart } from 'lucide-react';
import styles from './Grids.module.scss';
import NGOCard from './NGOCard';
import Pagination from '../../../components/Pagination';
import { ngoData } from '../../../data/ngoData';

const NGOs = (): React.ReactElement => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Get all NGOs from all regions
  const allNGOs = ngoData.flatMap(region => region.ngos);
  
  // Get all unique categories
  const allCategories = Array.from(
    new Set(allNGOs.map(ngo => ngo.category))
  );

  // Filter NGOs based on search and category
  const filteredNGOs = useMemo(() => {
    const baseNGOs = activeTab === 'all' ? allNGOs : ngoData.find(region => region.id === activeTab)?.ngos || [];
    
    return baseNGOs.filter(ngo => {
      const matchesSearch = ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ngo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ngo.focus.some(focus => focus.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'all' || ngo.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [activeTab, searchTerm, selectedCategory, allNGOs]);

  // Pagination logic
  const totalPages = Math.ceil(filteredNGOs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedNGOs = filteredNGOs.slice(startIndex, endIndex);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchTerm, selectedCategory]);

  const handleTabChange = (regionId: string) => {
    setActiveTab(regionId);
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFirstPage = () => {
    setCurrentPage(1);
  };

  const handleLastPage = () => {
    setCurrentPage(totalPages);
  };

  const handlePreviousPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  return (
    <div className={styles.ngoPage}>
      <div className={styles.container}>
        {/* Tabs */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            <button
              className={`${styles.tab} ${activeTab === 'all' ? styles.active : ''}`}
              onClick={() => handleTabChange('all')}
            >
              All NGOs
              <span className={styles.count}>({allNGOs.length})</span>
            </button>
            {ngoData.map((region) => (
              <button
                key={region.id}
                className={`${styles.tab} ${activeTab === region.id ? styles.active : ''}`}
                onClick={() => handleTabChange(region.id)}
              >
                {region.name}
                <span className={styles.count}>({region.ngos.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className={styles.filtersContainer}>
          <div className={styles.searchContainer}>
            <Search size={20} />
            <input
              type="text"
              placeholder="Search NGOs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          
          <div className={styles.categoryFilter}>
            <Filter size={16} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={styles.categorySelect}
            >
              <option value="all">All Categories</option>
              {allCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Info */}
        <div className={styles.resultsInfo}>
          <div className={styles.resultsCount}>
            <Heart size={16} />
            <span>
              {filteredNGOs.length} {filteredNGOs.length === 1 ? 'organization' : 'organizations'} 
              {activeTab === 'all' ? ' Trusted from 1Palestine' : activeTab !== 'all' && ` in ${ngoData.find(region => region.id === activeTab)?.name}`}
              {searchTerm && ` for "${searchTerm}"`}
            </span>
          </div>
        </div>

        {/* NGO Grid */}
        <div className={styles.ngoGrid}>
          {paginatedNGOs.length > 0 ? (
            paginatedNGOs.map((ngo) => (
              <NGOCard key={ngo.id} ngo={ngo} />
            ))
          ) : (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>
                <Search size={48} />
              </div>
              <h3>No organizations found</h3>
              <p>
                {searchTerm 
                  ? `No NGOs found for "${searchTerm}". Try other search terms.`
                  : 'No organizations available in this category.'
                }
              </p>
              <button 
                className={styles.clearFilters}
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onFirstPage={handleFirstPage}
          onLastPage={handleLastPage}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
        />
      </div>
    </div>
  );
};

export default NGOs;
