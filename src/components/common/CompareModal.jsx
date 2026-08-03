import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaTachometerAlt, FaGasPump, FaCogs, FaCheck, FaTrash } from 'react-icons/fa';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function CompareModal({ isOpen, onClose }) {
  const { compareList, cars, toggleCompare, clearCompare } = useApp();
  const navigate = useNavigate();

  if (!isOpen || compareList.length === 0) return null;

  const selectedCars = cars.filter(c => compareList.includes(c.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl glass-panel rounded-2xl border border-white/15 p-6 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-extrabold text-white">Car Specification Comparison</h2>
              <p className="text-xs text-gray-400">Comparing {selectedCars.length} selected luxury vehicles side-by-side</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={clearCompare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 text-xs font-semibold"
              >
                <FaTrash /> Clear All
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl glass-card text-gray-400 hover:text-white"
              >
                <FaTimes className="text-lg" />
              </button>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr>
                  <th className="p-3 text-gray-400 font-semibold w-1/4">Vehicle</th>
                  {selectedCars.map(car => (
                    <th key={car.id} className="p-3 text-center min-w-[200px]">
                      <div className="relative group">
                        <img
                          src={car.image}
                          alt={car.model}
                          className="w-full h-28 object-cover rounded-xl border border-white/10 mb-2"
                        />
                        <button
                          onClick={() => toggleCompare(car.id)}
                          className="absolute top-1 right-1 p-1.5 rounded-full bg-black/70 text-gray-400 hover:text-red-400"
                        >
                          <FaTimes />
                        </button>
                        <div className="font-bold text-sm text-white">{car.brand} {car.model}</div>
                        <div className="text-base font-extrabold text-[#00E5FF] mt-1">${car.pricePerDay} <span className="text-[10px] text-gray-400">/day</span></div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr>
                  <td className="p-3 font-bold text-gray-300">Horsepower</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-semibold text-white">
                      {car.horsepower} HP
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">0 - 60 mph</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-semibold text-[#00E5FF]">
                      {car.acceleration}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Top Speed</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center font-semibold text-white">
                      {car.topSpeed} km/h
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Engine / Powertrain</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-gray-300">
                      {car.engine}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Transmission</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-gray-300">
                      {car.transmission}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Fuel Type</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-gray-300">
                      {car.fuel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Seating Capacity</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center text-gray-300">
                      {car.seats} Passengers
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-gray-300">Action</td>
                  {selectedCars.map(car => (
                    <td key={car.id} className="p-3 text-center">
                      <button
                        onClick={() => {
                          onClose();
                          navigate(`/booking?carId=${car.id}`);
                        }}
                        className="w-full btn-gradient py-2 rounded-xl font-bold text-black text-xs"
                      >
                        Book This Car
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
