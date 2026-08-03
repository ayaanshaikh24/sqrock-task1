import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaCar, 
  FaCheckCircle, 
  FaShieldAlt, 
  FaCreditCard, 
  FaArrowRight 
} from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cars, addBooking, showToast } = useApp();

  const preselectedCarId = searchParams.get('carId') || cars[0]?.id || 'car-01';

  // Form State
  const [selectedCarId, setSelectedCarId] = useState(preselectedCarId);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupLocation, setPickupLocation] = useState('Los Angeles International Airport (LAX)');
  const [pickupDate, setPickupDate] = useState('2026-08-10');
  const [returnDate, setReturnDate] = useState('2026-08-14');
  const [specialRequests, setSpecialRequests] = useState('');
  
  // Addons State
  const [addons, setAddons] = useState({
    insurance: true, // $50/day
    chauffeur: false, // $150/day
    unlimitedMileage: false, // $75/day
  });

  // Validation Error State
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.title = 'Reserve Supercar | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const selectedCar = cars.find(c => c.id === selectedCarId) || cars[0];

  // Calculate rental days
  const calculateDays = () => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const rentalDays = calculateDays();
  const baseCost = selectedCar ? selectedCar.pricePerDay * rentalDays : 0;
  
  let addonCostPerDay = 0;
  if (addons.insurance) addonCostPerDay += 50;
  if (addons.chauffeur) addonCostPerDay += 150;
  if (addons.unlimitedMileage) addonCostPerDay += 75;

  const totalAddonCost = addonCostPerDay * rentalDays;
  const taxesAndFees = Math.round(baseCost * 0.08); // 8% service tax
  const grandTotal = baseCost + totalAddonCost + taxesAndFees;

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Valid email address is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (new Date(returnDate) <= new Date(pickupDate)) {
      newErrors.returnDate = 'Return date must be after pickup date';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast('Please fix the errors in the booking form', 'warning');
      return;
    }

    // Generate random booking ID
    const bookingId = `LUX-${Math.floor(10000 + Math.random() * 90000)}-${selectedCar.brand.slice(0,2).toUpperCase()}`;

    const bookingObject = {
      id: bookingId,
      carId: selectedCar.id,
      carName: `${selectedCar.brand} ${selectedCar.model}`,
      carImage: selectedCar.image,
      fullName,
      email,
      phone,
      pickupLocation,
      pickupDate,
      returnDate,
      days: rentalDays,
      pricePerDay: selectedCar.pricePerDay,
      totalCost: grandTotal,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    addBooking(bookingObject);
    navigate(`/booking-success?id=${bookingId}`);
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            RESERVATION CONCIERGE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Reserve Your <span className="text-gradient">Hypercar</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Complete the form below for instant digital key assignment and white-glove doorstep delivery.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Fields Left Column */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Step 1: Select Vehicle */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaCar className="text-[#00E5FF]" /> Step 1: Vehicle Selection
              </h3>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Choose Supercar</label>
                <select
                  value={selectedCarId}
                  onChange={(e) => setSelectedCarId(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {cars.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.brand} {c.model} (${c.pricePerDay}/day - {c.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Personal Details */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaUser className="text-[#7C4DFF]" /> Step 2: Driver Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Alexander Vance"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full bg-[#111111] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none ${
                      errors.fullName ? 'border-red-500' : 'border-white/15 focus:border-[#00E5FF]'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-400">{errors.fullName}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Email Address *</label>
                  <input
                    type="email"
                    placeholder="alexander@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-[#111111] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-white/15 focus:border-[#00E5FF]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full bg-[#111111] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none ${
                      errors.phone ? 'border-red-500' : 'border-white/15 focus:border-[#00E5FF]'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Step 3: Logistics & Dates */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-5">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaCalendarAlt className="text-[#00E5FF]" /> Step 3: Logistics & Schedule
              </h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Pickup / Dropoff Location</label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  <option value="Los Angeles International Airport (LAX)">Los Angeles International Airport (LAX)</option>
                  <option value="Beverly Hills Flagship Showroom">Beverly Hills Flagship Showroom</option>
                  <option value="Miami International Airport (MIA)">Miami International Airport (MIA)</option>
                  <option value="JFK International Airport - New York">JFK International Airport - New York</option>
                  <option value="Private Hotel / Residence Doorstep Delivery">Private Hotel / Residence Doorstep Delivery</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Pickup Date</label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Return Date</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={`w-full bg-[#111111] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none ${
                      errors.returnDate ? 'border-red-500' : 'border-white/15 focus:border-[#00E5FF]'
                    }`}
                  />
                  {errors.returnDate && <p className="text-xs text-red-400">{errors.returnDate}</p>}
                </div>
              </div>
            </div>

            {/* Step 4: Add-On Services */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FaShieldAlt className="text-[#7C4DFF]" /> Step 4: VIP Add-on Packages
              </h3>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 rounded-2xl glass-card border border-white/10 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.insurance}
                      onChange={(e) => setAddons({ ...addons, insurance: e.target.checked })}
                      className="w-5 h-5 rounded accent-[#00E5FF]"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">Full Zero-Deductible Insurance</div>
                      <div className="text-xs text-gray-400">Complete peace of mind coverage for bodywork & windshield</div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#00E5FF]">+$50/day</span>
                </label>

                <label className="flex items-center justify-between p-4 rounded-2xl glass-card border border-white/10 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.chauffeur}
                      onChange={(e) => setAddons({ ...addons, chauffeur: e.target.checked })}
                      className="w-5 h-5 rounded accent-[#00E5FF]"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">Private Uniformed Chauffeur</div>
                      <div className="text-xs text-gray-400">Dedicated professional executive driver</div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#7C4DFF]">+$150/day</span>
                </label>

                <label className="flex items-center justify-between p-4 rounded-2xl glass-card border border-white/10 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.unlimitedMileage}
                      onChange={(e) => setAddons({ ...addons, unlimitedMileage: e.target.checked })}
                      className="w-5 h-5 rounded accent-[#00E5FF]"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">Unlimited Mileage Package</div>
                      <div className="text-xs text-gray-400">Remove 150 miles/day limit for long cross-country tours</div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-[#00E5FF]">+$75/day</span>
                </label>
              </div>
            </div>

          </div>

          {/* Price Calculation Summary Right Column */}
          <div className="lg:col-span-4">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/15 sticky top-28 space-y-6 shadow-2xl">
              
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white">Reservation Summary</h3>
                <p className="text-xs text-gray-400">Live cost breakdown</p>
              </div>

              {/* Selected Car Preview */}
              {selectedCar && (
                <div className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/10">
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.model}
                    className="w-20 h-14 object-cover rounded-xl border border-white/10"
                  />
                  <div>
                    <div className="text-xs text-[#00E5FF] font-bold uppercase">{selectedCar.brand}</div>
                    <div className="text-sm font-bold text-white">{selectedCar.model}</div>
                    <div className="text-xs text-gray-400">${selectedCar.pricePerDay} / day</div>
                  </div>
                </div>
              )}

              {/* Cost Math */}
              <div className="space-y-3 text-xs text-gray-300 border-b border-white/10 pb-4">
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span className="font-bold text-white">{rentalDays} Days</span>
                </div>
                <div className="flex justify-between">
                  <span>Base Vehicle Rate:</span>
                  <span className="font-bold text-white">${baseCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>Add-on Services Total:</span>
                  <span className="font-bold text-[#00E5FF]">${totalAddonCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Taxes & Fees (8%):</span>
                  <span className="font-bold text-gray-400">${taxesAndFees}</span>
                </div>
              </div>

              {/* Grand Total */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold">TOTAL PAYABLE</div>
                  <div className="text-3xl font-black text-white">${grandTotal}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/40">
                  Guaranteed Rate
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full btn-gradient py-4 rounded-xl font-extrabold text-sm text-black flex items-center justify-center gap-2 shadow-lg shadow-[#00E5FF]/25"
              >
                <FaCreditCard className="text-sm" />
                <span>Confirm Reservation</span>
              </button>

              <div className="text-[11px] text-gray-500 text-center leading-relaxed">
                By clicking Confirm, your reservation will be saved immediately to your booking history. Zero payment required until vehicle handoff.
              </div>

            </div>
          </div>

        </form>

      </div>
    </main>
  );
}
