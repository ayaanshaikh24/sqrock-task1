import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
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
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [selectedSeats, setSelectedSeats] = useState('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [maxPrice, setMaxPrice] = useState(10000);

  // Sorting state
  const [sortBy, setSortBy] = useState('rating-high');

  // Layout View State
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Mobile Filter Drawer
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Compare Modal
  const [compareModalOpen, setCompareModalOpen] = useState(searchParams.get('compare') === 'true');

  useEffect(() => {
    document.title = 'Exotic Car Fleet | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  // Unique Brand & Fuel list options
  const brands = useMemo(() => ['All', ...new Set(cars.map(c => c.brand))], [cars]);
  const categories = useMemo(() => ['All', ...new Set(cars.map(c => c.category))], [cars]);
  const fuels = useMemo(() => ['All', 'Petrol', 'Electric', 'Hybrid'], [cars]);

  // Filtering & Sorting Logic
  const filteredCars = useMemo(() => {
    return cars
      .filter((car) => {
        // Search filter (brand or model)
        const matchQuery = 
          car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
          car.model.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchBrand = selectedBrand === 'All' || car.brand.toLowerCase() === selectedBrand.toLowerCase();
        const matchCategory = selectedCategory === 'All' || car.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchFuel = selectedFuel === 'All' || car.fuel.toLowerCase().includes(selectedFuel.toLowerCase());
        const matchTransmission = selectedTransmission === 'All' || car.transmission.toLowerCase().includes(selectedTransmission.toLowerCase());
        const matchSeats = selectedSeats === 'All' || car.seats.toString() === selectedSeats;
        const matchAvailability = !onlyAvailable || car.available;
        const matchPrice = car.pricePerDay <= maxPrice;

        return matchQuery && matchBrand && matchCategory && matchFuel && matchTransmission && matchSeats && matchAvailability && matchPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.pricePerDay - b.pricePerDay;
        if (sortBy === 'price-high') return b.pricePerDay - a.pricePerDay;
        if (sortBy === 'rating-high') return b.rating - a.rating;
        if (sortBy === 'newest') return b.year - a.year;
        if (sortBy === 'alpha') return a.brand.localeCompare(b.brand);
        return 0;
      });
  }, [cars, searchTerm, selectedBrand, selectedCategory, selectedFuel, selectedTransmission, selectedSeats, onlyAvailable, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrand('All');
    setSelectedCategory('All');
    setSelectedFuel('All');
    setSelectedTransmission('All');
    setSelectedSeats('All');
    setOnlyAvailable(false);
    setMaxPrice(10000);
    setSortBy('rating-high');
    setSearchParams({});
  };

  const hasActiveFilters = 
    searchTerm || selectedBrand !== 'All' || selectedCategory !== 'All' || selectedFuel !== 'All' || selectedSeats !== 'All' || onlyAvailable || maxPrice < 10000;

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      
      {/* Compare Modal */}
      <CompareModal isOpen={compareModalOpen} onClose={() => setCompareModalOpen(false)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Banner */}
        <div className="space-y-4 mb-10 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
                EXPLORE 20+ LUXURY VEHICLES
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-3">
                The <span className="text-gradient">Exotic Fleet</span> Collection
              </h1>
            </div>

            {/* Compare Drawer Trigger Badge */}
            {compareList.length > 0 && (
              <button
                onClick={() => setCompareModalOpen(true)}
                className="btn-gradient px-5 py-3 rounded-xl font-bold text-xs text-black flex items-center justify-center gap-2 shadow-glow-purple self-center md:self-auto"
              >
                <FaBalanceScale className="text-sm" />
                <span>Compare ({compareList.length}/3 Cars)</span>
              </button>
            )}
          </div>
        </div>

        {/* Top Controls: Search Bar & Sort Dropdown & Layout Switcher */}
        <div className="glass-panel p-4 sm:p-6 rounded-2xl border border-white/10 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Realtime Search Bar */}
            <div className="relative w-full md:w-96">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Search by brand or model (e.g. Porsche, Huracán)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#00E5FF] transition-colors"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <FaTimes />
                </button>
              )}
            </div>

            {/* Right Controls: Sort & Layout */}
            <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
              
              {/* Mobile Filter Drawer Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden px-4 py-2.5 rounded-xl glass-card text-xs font-bold text-white flex items-center gap-2 border border-white/15"
              >
                <FaFilter className="text-[#00E5FF]" /> Filter
              </button>

              {/* Sort dropdown */}
              <div className="flex items-center gap-2 bg-[#111111] px-3 py-2 rounded-xl border border-white/15">
                <FaSortAmountDown className="text-[#00E5FF] text-xs" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
                >
                  <option value="rating-high" className="bg-[#111111]">Highest Rated</option>
                  <option value="price-low" className="bg-[#111111]">Price: Low → High</option>
                  <option value="price-high" className="bg-[#111111]">Price: High → Low</option>
                  <option value="newest" className="bg-[#111111]">Newest Model Year</option>
                  <option value="alpha" className="bg-[#111111]">Alphabetical</option>
                </select>
              </div>

              {/* Layout Mode Toggle */}
              <div className="hidden sm:flex items-center gap-1 bg-[#111111] p-1 rounded-xl border border-white/15">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg text-xs transition-colors ${
                    viewMode === 'grid' ? 'bg-[#00E5FF] text-black font-bold' : 'text-gray-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <FaThLarge />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg text-xs transition-colors ${
                    viewMode === 'list' ? 'bg-[#00E5FF] text-black font-bold' : 'text-gray-400 hover:text-white'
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
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10 text-xs">
              <span className="text-gray-400 font-semibold">Active Filters:</span>
              {selectedBrand !== 'All' && (
                <span className="px-2.5 py-1 rounded-lg bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/40 font-semibold flex items-center gap-1">
                  Brand: {selectedBrand}
                  <FaTimes className="cursor-pointer" onClick={() => setSelectedBrand('All')} />
                </span>
              )}
              {selectedCategory !== 'All' && (
                <span className="px-2.5 py-1 rounded-lg bg-[#7C4DFF]/20 text-[#7C4DFF] border border-[#7C4DFF]/40 font-semibold flex items-center gap-1">
                  Category: {selectedCategory}
                  <FaTimes className="cursor-pointer" onClick={() => setSelectedCategory('All')} />
                </span>
              )}
              {selectedFuel !== 'All' && (
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-semibold flex items-center gap-1">
                  Fuel: {selectedFuel}
                  <FaTimes className="cursor-pointer" onClick={() => setSelectedFuel('All')} />
                </span>
              )}
              {onlyAvailable && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/40 font-semibold flex items-center gap-1">
                  Available Only
                  <FaTimes className="cursor-pointer" onClick={() => setOnlyAvailable(false)} />
                </span>
              )}

              <button
                onClick={resetFilters}
                className="text-xs text-gray-400 hover:text-red-400 flex items-center gap-1 ml-auto font-semibold"
              >
                <FaRedo className="text-[10px]" /> Reset All
              </button>
            </div>
          )}
        </div>

        {/* Main Section: Sidebar Filters + Car Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6 sticky top-28">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <FaFilter className="text-[#00E5FF] text-sm" /> Filter Vehicles
                </h3>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="text-xs text-gray-400 hover:text-red-400">
                    Reset
                  </button>
                )}
              </div>

              {/* Brand Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {brands.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {categories.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Fuel Powertrain</label>
                <select
                  value={selectedFuel}
                  onChange={(e) => setSelectedFuel(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {fuels.map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              {/* Max Price Range Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <label className="font-bold uppercase tracking-wider text-gray-300">Max Price / Day</label>
                  <span className="font-bold text-[#00E5FF]">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="10000"
                  step="250"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#00E5FF] cursor-pointer"
                />
              </div>

              {/* Availability Toggle */}
              <div className="pt-2">
                <label className="flex items-center gap-3 cursor-pointer text-xs font-bold text-gray-300">
                  <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(e) => setOnlyAvailable(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#00E5FF] cursor-pointer"
                  />
                  <span>Show Available Vehicles Only</span>
                </label>
              </div>

            </div>
          </aside>

          {/* Car Catalog Display */}
          <div className="lg:col-span-3">
            {filteredCars.length === 0 ? (
              <div className="glass-panel p-12 rounded-3xl border border-white/10 text-center space-y-4">
                <div className="text-5xl text-gray-600">🏎️</div>
                <h3 className="text-xl font-bold text-white">No Matching Vehicles Found</h3>
                <p className="text-sm text-gray-400 max-w-md mx-auto">
                  We couldn't find any car matching your specific search parameters. Try broadening your filter options or clearing search keywords.
                </p>
                <button
                  onClick={resetFilters}
                  className="btn-gradient px-6 py-2.5 rounded-xl font-bold text-xs text-black inline-block"
                >
                  Reset All Filters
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
