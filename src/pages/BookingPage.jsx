import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  FaCalendarAlt, 
  FaUser, 
  FaCar, 
  FaShieldAlt, 
  FaCreditCard 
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
  
  // Addons State
  const [addons, setAddons] = useState({
    insurance: true, // $50/day
    chauffeur: false, // $150/day
    unlimitedMileage: false, // $75/day
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.title = 'Reserve Vehicle | BMW M LUXRIDE';
    window.scrollTo(0, 0);
  }, []);

  const selectedCar = cars.find(c => c.id === selectedCarId) || cars[0];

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
  const taxesAndFees = Math.round(baseCost * 0.08);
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
      showToast('Please fix the highlighted errors in your reservation', 'warning');
      return;
    }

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
    <main className="min-h-screen bg-black pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="m-stripe-badge mx-auto" />
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight uppercase">
            RESERVE YOUR <span className="text-[#1c69d4]">VEHICLE</span>
          </h1>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            Complete the form below for instant digital key assignment and white-glove doorstep delivery.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Form Fields Left */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Step 1: Select Vehicle */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-4">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white flex items-center gap-2">
                <FaCar className="text-[#1c69d4]" /> STEP 1: VEHICLE SELECTION
              </h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">CHOOSE MODEL</label>
                <select
                  value={selectedCarId}
                  onChange={(e) => setSelectedCarId(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white uppercase"
                >
                  {cars.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.brand} {c.model} (${c.pricePerDay}/DAY - {c.category.toUpperCase()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 2: Driver Details */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-5">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white flex items-center gap-2">
                <FaUser className="text-[#0066b1]" /> STEP 2: DRIVER DETAILS
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">FULL NAME *</label>
                  <input
                    type="text"
                    placeholder="E.G. ALEXANDER VANCE"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full bg-black border py-3 px-4 text-xs font-light text-white uppercase focus:outline-none ${
                      errors.fullName ? 'border-red-500' : 'border-[#3c3c3c] focus:border-white'
                    }`}
                  />
                  {errors.fullName && <p className="text-xs text-red-400 font-light">{errors.fullName}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    placeholder="ALEXANDER@EXAMPLE.COM"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-black border py-3 px-4 text-xs font-light text-white focus:outline-none ${
                      errors.email ? 'border-red-500' : 'border-[#3c3c3c] focus:border-white'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-400 font-light">{errors.email}</p>}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">PHONE NUMBER *</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full bg-black border py-3 px-4 text-xs font-light text-white focus:outline-none ${
                      errors.phone ? 'border-red-500' : 'border-[#3c3c3c] focus:border-white'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-400 font-light">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Step 3: Logistics */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-5">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white flex items-center gap-2">
                <FaCalendarAlt className="text-[#1c69d4]" /> STEP 3: LOGISTICS & SCHEDULE
              </h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">PICKUP / DROPOFF LOCATION</label>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white uppercase focus:outline-none focus:border-white"
                >
                  <option value="Los Angeles International Airport (LAX)">LOS ANGELES INTERNATIONAL AIRPORT (LAX)</option>
                  <option value="Beverly Hills Flagship Showroom">BEVERLY HILLS FLAGSHIP SHOWROOM</option>
                  <option value="Miami International Airport (MIA)">MIAMI INTERNATIONAL AIRPORT (MIA)</option>
                  <option value="JFK International Airport - New York">JFK INTERNATIONAL AIRPORT - NEW YORK</option>
                  <option value="Private Hotel / Residence Doorstep Delivery">PRIVATE HOTEL / RESIDENCE DOORSTEP DELIVERY</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">PICKUP DATE</label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">RETURN DATE</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={`w-full bg-black border py-3 px-4 text-xs font-light text-white focus:outline-none ${
                      errors.returnDate ? 'border-red-500' : 'border-[#3c3c3c] focus:border-white'
                    }`}
                  />
                  {errors.returnDate && <p className="text-xs text-red-400 font-light">{errors.returnDate}</p>}
                </div>
              </div>
            </div>

            {/* Step 4: Addons */}
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] space-y-4">
              <h3 className="text-xl font-bold font-display uppercase tracking-tight text-white flex items-center gap-2">
                <FaShieldAlt className="text-[#e22718]" /> STEP 4: VIP ADD-ON PACKAGES
              </h3>

              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 bg-black border border-[#3c3c3c] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.insurance}
                      onChange={(e) => setAddons({ ...addons, insurance: e.target.checked })}
                      className="w-4 h-4 rounded-none accent-[#1c69d4]"
                    />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-white">ZERO-DEDUCTIBLE FULL INSURANCE</div>
                      <div className="text-[11px] text-[#bbbbbb] font-light">Complete peace of mind coverage for bodywork & windshield</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1c69d4]">+$50/DAY</span>
                </label>

                <label className="flex items-center justify-between p-4 bg-black border border-[#3c3c3c] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.chauffeur}
                      onChange={(e) => setAddons({ ...addons, chauffeur: e.target.checked })}
                      className="w-4 h-4 rounded-none accent-[#1c69d4]"
                    />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-white">UNIFORMED CHAUFFEUR SERVICE</div>
                      <div className="text-[11px] text-[#bbbbbb] font-light">Dedicated professional executive driver</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#0066b1]">+$150/DAY</span>
                </label>

                <label className="flex items-center justify-between p-4 bg-black border border-[#3c3c3c] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={addons.unlimitedMileage}
                      onChange={(e) => setAddons({ ...addons, unlimitedMileage: e.target.checked })}
                      className="w-4 h-4 rounded-none accent-[#1c69d4]"
                    />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-white">UNLIMITED MILEAGE PACKAGE</div>
                      <div className="text-[11px] text-[#bbbbbb] font-light">Remove 150 miles/day limit for long cross-country tours</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#1c69d4]">+$75/DAY</span>
                </label>
              </div>
            </div>

          </div>

          {/* Right Summary Bar */}
          <div className="lg:col-span-4">
            <div className="bg-[#1a1a1a] p-6 sm:p-8 border border-[#3c3c3c] sticky top-28 space-y-6 shadow-2xl">
              
              <div className="border-b border-[#262626] pb-4">
                <h3 className="text-lg font-bold font-display uppercase tracking-tight text-white">RESERVATION SUMMARY</h3>
                <p className="text-xs text-[#bbbbbb] font-light">Live rate breakdown</p>
              </div>

              {selectedCar && (
                <div className="flex items-center gap-4 p-3 bg-black border border-[#262626]">
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.model}
                    className="w-20 h-14 object-cover border border-[#3c3c3c]"
                  />
                  <div>
                    <div className="text-[10px] text-[#1c69d4] font-bold uppercase tracking-wider">{selectedCar.brand}</div>
                    <div className="text-sm font-extrabold font-display uppercase text-white">{selectedCar.model}</div>
                    <div className="text-xs text-[#bbbbbb] font-light">${selectedCar.pricePerDay} / DAY</div>
                  </div>
                </div>
              )}

              <div className="space-y-3 text-xs font-light text-[#bbbbbb] border-b border-[#262626] pb-4">
                <div className="flex justify-between">
                  <span>DURATION:</span>
                  <span className="font-bold text-white">{rentalDays} DAYS</span>
                </div>
                <div className="flex justify-between">
                  <span>BASE VEHICLE RATE:</span>
                  <span className="font-bold text-white">${baseCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>ADD-ONS TOTAL:</span>
                  <span className="font-bold text-[#1c69d4]">${totalAddonCost}</span>
                </div>
                <div className="flex justify-between">
                  <span>ESTIMATED TAXES (8%):</span>
                  <span className="font-bold text-[#7e7e7e]">${taxesAndFees}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-[#7e7e7e] font-bold uppercase tracking-[1.5px]">TOTAL PAYABLE</div>
                  <div className="text-3xl font-black font-display text-white">${grandTotal}</div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-950 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-800">
                  GUARANTEED RATE
                </span>
              </div>

              <button
                type="submit"
                className="w-full btn-bmw-filled py-4 text-center justify-center font-bold text-xs uppercase tracking-[1.5px] flex items-center gap-2"
              >
                <FaCreditCard className="text-xs" />
                <span>CONFIRM RESERVATION</span>
              </button>

              <div className="text-[11px] text-[#7e7e7e] font-light text-center leading-relaxed">
                By clicking Confirm, your reservation will be saved immediately to your booking history. Zero payment required until vehicle handoff.
              </div>

            </div>
          </div>

        </form>

      </div>
    </main>
  );
}
