import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaRedo, 
  FaThLarge, 
  FaList, 
  FaBalanceScale, 
  FaTimes, 
  FaSortAmountDown 
} from 'react-icons/fa';
import CarCard from '../components/common/CarCard';
import CompareModal from '../components/common/CompareModal';
import { useApp } from '../context/AppContext';

export default function CarsPage() {
  const { cars, compareList } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || 'All');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedFuel, setSelectedFuel] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState(25000);

  // Sorting state
  const [sortBy, setSortBy] = useState('rating-high');

  // Layout View State
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Mobile Filter Drawer
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Compare Modal
  const [compareModalOpen, setCompareModalOpen] = useState(searchParams.get('compare') === 'true');

  useEffect(() => {
    document.title = 'Exotic Fleet Catalog | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const brands = useMemo(() => ['All', ...new Set(cars.map(c => c.brand))], [cars]);
  const categories = useMemo(() => ['All', ...new Set(cars.map(c => c.category))], [cars]);

  const filteredCars = useMemo(() => {
    return cars
      .filter((car) => {
        const matchQuery = 
          car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
          car.model.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchBrand = selectedBrand === 'All' || car.brand.toLowerCase() === selectedBrand.toLowerCase();
        const matchCategory = selectedCategory === 'All' || car.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchFuel = selectedFuel === 'All' || car.fuel.toLowerCase().includes(selectedFuel.toLowerCase());
        const matchAvailability = !onlyAvailable || car.available;
        const matchPrice = car.pricePerDay <= maxPrice;

        return matchQuery && matchBrand && matchCategory && matchFuel && matchAvailability && matchPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.pricePerDay - b.pricePerDay;
        if (sortBy === 'price-high') return b.pricePerDay - a.pricePerDay;
        if (sortBy === 'rating-high') return b.rating - a.rating;
        if (sortBy === 'newest') return b.year - a.year;
        if (sortBy === 'alpha') return a.brand.localeCompare(b.brand);
        return 0;
      });
  }, [cars, searchTerm, selectedBrand, selectedCategory, selectedFuel, onlyAvailable, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedFuel('All');
    setOnlyAvailable(false);
    setMaxPrice(25000);
    setSortBy('rating-high');
    setSearchParams({});
  };

  const hasActiveFilters = 
    searchTerm || selectedBrand !== 'All' || selectedCategory !== 'All' || selectedFuel !== 'All' || onlyAvailable || maxPrice < 25000;

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      
      {/* Compare Modal */}
      <CompareModal isOpen={compareModalOpen} onClose={() => setCompareModalOpen(false)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="space-y-4 mb-10 text-center md:text-left border-b border-[#262626] pb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="m-stripe-badge mb-2" />
              <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase">
                EXOTIC <span className="text-[#1c69d4]">FLEET</span> CATALOG
              </h1>
              <p className="text-xs text-[#bbbbbb] font-light mt-1">High-Performance Vehicles & Luxury Executive Fleet</p>
            </div>

            {compareList.length > 0 && (
              <button
                onClick={() => setCompareModalOpen(true)}
                className="btn-bmw-filled text-xs py-3 self-center md:self-auto"
              >
                <FaBalanceScale className="text-xs" />
                <span>COMPARE ({compareList.length}/3 MODELS)</span>
              </button>
            )}
          </div>
        </div>

        {/* Search Bar & Sort Dropdown */}
        <div className="bg-[#1a1a1a] p-4 sm:p-6 border border-[#3c3c3c] mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7e7e7e] text-xs" />
              <input
                type="text"
                placeholder="SEARCH BRAND OR MODEL (E.G. SWIFT, CITY, AMBASSADOR)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border border-[#3c3c3c] py-3 pl-10 pr-4 text-xs font-light text-white placeholder-[#7e7e7e] focus:outline-none focus:border-white uppercase tracking-wider"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7e7e7e] hover:text-white"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Sort & Layout Controls */}
            <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
              
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden px-4 py-2.5 bg-black border border-[#3c3c3c] text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2"
              >
                <FaFilter className="text-[#1c69d4]" /> FILTER
              </button>

              <div className="flex items-center gap-2 bg-black px-3 py-2 border border-[#3c3c3c]">
                <FaSortAmountDown className="text-[#1c69d4] text-xs" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-bold uppercase tracking-wider text-white focus:outline-none cursor-pointer"
                >
                  <option value="rating-high" className="bg-black">HIGHEST RATED</option>
                  <option value="price-low" className="bg-black">PRICE: LOW → HIGH</option>
                  <option value="price-high" className="bg-black">PRICE: HIGH → LOW</option>
                  <option value="newest" className="bg-black">NEWEST MODEL YEAR</option>
                  <option value="alpha" className="bg-black">ALPHABETICAL</option>
                </select>
              </div>

              <div className="hidden sm:flex items-center gap-1 bg-black p-1 border border-[#3c3c3c]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 text-xs transition-colors ${
                    viewMode === 'grid' ? 'bg-white text-black font-bold' : 'text-[#7e7e7e] hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <FaThLarge />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 text-xs transition-colors ${
                    viewMode === 'list' ? 'bg-white text-black font-bold' : 'text-[#7e7e7e] hover:text-white'
                  }`}
                  title="List View"
                >
                  <FaList />
                </button>
              </div>

            </div>

          </div>

          {/* Active Filter Chips */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#262626] text-xs font-light">
              <span className="text-[#7e7e7e] font-bold uppercase tracking-wider">ACTIVE FILTERS:</span>
              {selectedBrand !== 'All' && (
                <span className="px-2.5 py-1 bg-black border border-[#1c69d4] text-white font-bold uppercase tracking-wider flex items-center gap-1">
                  BRAND: {selectedBrand}
                  <FaTimes className="cursor-pointer text-xs" onClick={() => setSelectedBrand('All')} />
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="px-2.5 py-1 bg-black border border-[#0066b1] text-white font-bold uppercase tracking-wider flex items-center gap-1">
                  CATEGORY: {selectedCategory}
                  <FaTimes className="cursor-pointer text-xs" onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {onlyAvailable && (
                <span className="px-2.5 py-1 bg-black border border-emerald-500 text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  AVAILABLE ONLY
                  <FaTimes className="cursor-pointer text-xs" onClick={() => setOnlyAvailable(false)} />
                </span>
              )}

              <button
                onClick={resetFilters}
                className="text-xs text-[#7e7e7e] hover:text-[#e22718] flex items-center gap-1 ml-auto font-bold uppercase tracking-wider"
              >
                <FaRedo className="text-[10px]" /> RESET ALL
              </button>
            </div>
          )}
        </div>

        {/* Main Catalog Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Sidebar Filter */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-[#1a1a1a] p-6 border border-[#3c3c3c] space-y-6 sticky top-28">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
                <h3 className="font-bold text-xs uppercase tracking-[1.5px] text-white flex items-center gap-2">
                  <FaFilter className="text-[#1c69d4] text-xs" /> FILTER SPECIFICATIONS
                </h3>
              </div>

              {/* Brand Filter */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">MANUFACTURER</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-2.5 px-3 text-xs font-light text-white focus:outline-none focus:border-white"
                >
                  {brands.map(b => (
                    <option key={b} value={b}>{b.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">CATEGORY</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-2.5 px-3 text-xs font-light text-white focus:outline-none focus:border-white"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c.toUpperCase()}</option>
                  ))}
                </select>
              </div>

              {/* Max Price Range Slider in INR */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">MAX RATE / DAY</label>
                  <span className="font-bold text-white">₹{maxPrice?.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="25000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#1c69d4] cursor-pointer"
                />
              </div>

              {/* Availability Toggle */}
              <div className="pt-2">
                <label className="flex items-center gap-3 cursor-pointer text-xs font-bold uppercase tracking-wider text-[#bbbbbb]">
                  <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(e) => setOnlyAvailable(e.target.checked)}
                    className="w-4 h-4 rounded-none accent-[#1c69d4] cursor-pointer"
                  />
                  <span>AVAILABLE MODELS ONLY</span>
                </label>
              </div>

            </div>
          </aside>

          {/* Car Grid Display */}
          <div className="lg:col-span-3">
            {filteredCars.length === 0 ? (
              <div className="bg-[#1a1a1a] p-12 border border-[#3c3c3c] text-center space-y-4">
                <div className="text-5xl text-[#7e7e7e]">🏎️</div>
                <h3 className="text-xl font-bold font-display uppercase text-white">NO MATCHING VEHICLES FOUND</h3>
                <p className="text-xs text-[#bbbbbb] font-light max-w-md mx-auto">
                  No model matches your exact search criteria. Broaden your filter selections or reset keywords.
                </p>
                <button onClick={resetFilters} className="btn-bmw-filled text-xs py-3">
                  RESET ALL FILTERS
                </button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-6'
              }>
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </main>
  );
}
