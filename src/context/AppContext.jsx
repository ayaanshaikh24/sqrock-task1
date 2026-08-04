import React, { createContext, useContext, useState, useEffect } from 'react';
import carsData from '../data/cars.json';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Load state from local storage or defaults
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('luxride_favorites');
      return saved ? JSON.parse(saved) : ['car-01', 'car-03'];
    } catch {
      return ['car-01', 'car-03'];
    }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('luxride_bookings');
      return saved ? JSON.parse(saved) : [
        {
          id: 'LUX-89231-SZ',
          carId: 'car-01',
          carName: 'Maruti Suzuki Swift ZXi+ (2024 New Gen)',
          carImage: '/images/car1.webp',
          fullName: 'Alexander Vance',
          email: 'alex.vance@example.com',
          phone: '+1 (555) 019-2834',
          pickupLocation: 'Los Angeles International Airport (LAX)',
          pickupDate: '2026-08-10',
          returnDate: '2026-08-14',
          days: 4,
          pricePerDay: 2500,
          totalCost: 11200,
          status: 'Confirmed',
          createdAt: new Date().toISOString()
        }
      ];
    } catch {
      return [];
    }
  });

  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('luxride_recently_viewed');
      return saved ? JSON.parse(saved) : ['car-01', 'car-02', 'car-03'];
    } catch {
      return [];
    }
  });

  const [compareList, setCompareList] = useState([]);
  
  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  // Save to LocalStorage on updates
  useEffect(() => {
    localStorage.setItem('luxride_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('luxride_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('luxride_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 3500);
  };

  const toggleFavorite = (carId) => {
    setFavorites(prev => {
      const exists = prev.includes(carId);
      const updated = exists ? prev.filter(id => id !== carId) : [...prev, carId];
      showToast(
        exists ? 'Removed from your Wishlist' : 'Saved to your Wishlist ♥',
        exists ? 'info' : 'success'
      );
      return updated;
    });
  };

  const isFavorite = (carId) => favorites.includes(carId);

  const addBooking = (bookingData) => {
    setBookings(prev => [bookingData, ...prev]);
    showToast(`Reservation #${bookingData.id} confirmed successfully!`, 'success');
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));
    showToast('Reservation cancelled', 'warning');
  };

  const addToRecentlyViewed = (carId) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== carId);
      return [carId, ...filtered].slice(0, 8);
    });
  };

  const toggleCompare = (carId) => {
    setCompareList(prev => {
      if (prev.includes(carId)) {
        showToast('Removed model from comparison', 'info');
        return prev.filter(id => id !== carId);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 models at once', 'warning');
        return prev;
      }
      showToast('Added model to side-by-side comparison', 'success');
      return [...prev, carId];
    });
  };

  const clearCompare = () => setCompareList([]);

  return (
    <AppContext.Provider value={{
      cars: carsData,
      favorites,
      toggleFavorite,
      isFavorite,
      bookings,
      addBooking,
      cancelBooking,
      recentlyViewed,
      addToRecentlyViewed,
      compareList,
      toggleCompare,
      clearCompare,
      toast,
      showToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
