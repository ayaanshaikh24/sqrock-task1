import React, { createContext, useContext, useState, useEffect } from 'react';
import carsData from '../data/cars.json';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [compareList, setCompareList] = useState([]);
  
  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

  const showToast = (message, type = 'info') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: '', type: 'info' });
    }, 3500);
  };

  const addBooking = (bookingData) => {
    setBookings(prev => [bookingData, ...prev]);
    showToast(`Reservation #${bookingData.id} confirmed successfully!`, 'success');
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));
    showToast('Reservation cancelled', 'warning');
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
      favorites: [],
      toggleFavorite: () => {},
      isFavorite: () => false,
      bookings,
      addBooking,
      cancelBooking,
      recentlyViewed: [],
      addToRecentlyViewed: () => {},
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
