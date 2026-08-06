import React, { useState, useEffect } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export default function ContactPage() {
  const { showToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  useEffect(() => {
    document.title = 'VIP Concierge | BMW M LUXRIDE';
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Your message has been sent! Our VIP concierge will contact you within 15 minutes.', 'success');
    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <main className="min-h-screen bg-black pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="m-stripe-badge mx-auto" />
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display text-white tracking-tight uppercase">
            CONTACT VIP <span className="text-[#1c69d4]">CONCIERGE</span>
          </h1>
          <p className="text-[#bbbbbb] text-sm sm:text-base font-light">
            Have questions regarding custom fleet dispatch, long-term rentals, or private hangar delivery?
          </p>
        </div>

        {/* Form & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Left */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] space-y-6">
              <h3 className="text-2xl font-bold font-display uppercase tracking-tight text-white">DIRECT CONCIERGE CHANNELS</h3>

              <div className="space-y-4 text-xs font-light text-[#bbbbbb]">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#1c69d4] shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7e7e7e] block font-bold uppercase tracking-[1.5px]">24/7 VIP HOTLINE</span>
                    <span className="font-bold text-white text-sm">+1 (800) 555-LUXURY</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#e22718] shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7e7e7e] block font-bold uppercase tracking-[1.5px]">DIRECT EMAIL</span>
                    <span className="font-bold text-white text-sm">concierge@luxride.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#1c69d4] shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7e7e7e] block font-bold uppercase tracking-[1.5px]">HEAD OFFICE & GARAGE</span>
                    <span className="font-bold text-white text-sm uppercase">Byculla, Mumbai, Maharashtra 400027, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-black border border-[#3c3c3c] flex items-center justify-center text-[#0066b1] shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#7e7e7e] block font-bold uppercase tracking-[1.5px]">OPERATING HOURS</span>
                    <span className="font-bold text-white text-sm">24 HOURS / 7 DAYS A WEEK</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#262626] flex items-center gap-3">
                <span className="text-[10px] text-[#7e7e7e] font-bold uppercase tracking-[1.5px]">FOLLOW US:</span>
                <div className="flex items-center gap-2">
                  <a href="#" className="w-8 h-8 rounded-full bg-black border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white"><FaInstagram className="text-xs" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-black border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white"><FaTwitter className="text-xs" /></a>
                  <a href="#" className="w-8 h-8 rounded-full bg-black border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white"><FaLinkedin className="text-xs" /></a>
                </div>
              </div>

            </div>
          </div>

          {/* Form Right */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-8 border border-[#3c3c3c] space-y-6 shadow-2xl">
              <h3 className="text-2xl font-bold font-display uppercase tracking-tight text-white">TRANSMIT A MESSAGE</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="E.G. MARCUS VANCE"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white uppercase focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    placeholder="MARCUS@EXAMPLE.COM"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">PHONE NUMBER</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">INQUIRY CATEGORY</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white uppercase focus:outline-none focus:border-white"
                  >
                    <option value="General Inquiry">GENERAL INQUIRY</option>
                    <option value="Long Term Rental">LONG TERM / FLEET RENTAL</option>
                    <option value="Chauffeur Service">CHAUFFEUR SERVICE</option>
                    <option value="Press & Partnership">PRESS & PARTNERSHIP</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-[1.5px] text-[#bbbbbb]">MESSAGE *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="HOW CAN OUR CONCIERGE ASSIST YOU?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-black border border-[#3c3c3c] py-3 px-4 text-xs font-light text-white uppercase focus:outline-none focus:border-white"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-bmw-filled py-4 text-center justify-center font-bold text-xs uppercase tracking-[1.5px] flex items-center gap-2"
              >
                <FaPaperPlane className="text-xs" />
                <span>SUBMIT INQUIRY</span>
              </button>
            </form>
          </div>

        </div>

        {/* Map Embed Container */}
        <div className="bg-[#1a1a1a] p-2 border border-[#3c3c3c] h-96">
          <iframe
            title="LuxRide Byculla Mumbai HQ Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15093.078342416738!2d72.8248744!3d18.9744439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce47a11ebef1%3A0x6b86cf8aa179be34!2sByculla%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </main>
  );
}
