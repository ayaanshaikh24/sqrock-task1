import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
    document.title = 'Contact VIP Concierge | LuxRide';
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Your message has been sent! Our VIP concierge will contact you within 15 minutes.', 'success');
    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  };

  return (
    <main className="min-h-screen bg-[#050505] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#00E5FF] px-3.5 py-1.5 rounded-full bg-[#00E5FF]/10 border border-[#00E5FF]/30">
            VIP CONCIERGE 24/7
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
            Get in <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Have questions regarding custom fleet dispatch, long-term rentals, or private hangar delivery?
          </p>
        </div>

        {/* Grid: Contact Info Left + Form Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Left */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <h3 className="text-2xl font-bold text-white">Direct Concierge Channels</h3>

              <div className="space-y-4 text-sm text-gray-300">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold uppercase">24/7 VIP Hotline</span>
                    <span className="font-bold text-white text-base">+1 (800) 555-LUXURY</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7C4DFF]/10 border border-[#7C4DFF]/30 flex items-center justify-center text-[#7C4DFF] shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold uppercase">Direct Email</span>
                    <span className="font-bold text-white text-base">vip@luxride.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold uppercase">Global HQ</span>
                    <span className="font-bold text-white text-base">9601 Wilshire Blvd, Beverly Hills, CA 90210</span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7C4DFF]/10 border border-[#7C4DFF]/30 flex items-center justify-center text-[#7C4DFF] shrink-0">
                    <FaClock />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block font-semibold uppercase">Operating Hours</span>
                    <span className="font-bold text-white text-base">24 Hours / 7 Days a Week</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <span className="text-xs text-gray-400 font-bold uppercase">Follow Us:</span>
                <div className="flex items-center gap-2">
                  <a href="#" className="p-2 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF]"><FaInstagram /></a>
                  <a href="#" className="p-2 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF]"><FaTwitter /></a>
                  <a href="#" className="p-2 rounded-xl glass-card text-gray-300 hover:text-[#00E5FF]"><FaLinkedin /></a>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form Right */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6 shadow-2xl">
              <h3 className="text-2xl font-bold text-white">Send Us a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Marcus Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="marcus@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Long Term Rental">Long Term / Fleet Rental</option>
                    <option value="Chauffeur Service">Chauffeur Service</option>
                    <option value="Press & Partnership">Press & Partnership</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">Message *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="How can our concierge assist you?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>

              <button
                type="submit"
                className="w-full btn-gradient py-4 rounded-xl font-extrabold text-sm text-black flex items-center justify-center gap-2 shadow-lg shadow-[#00E5FF]/20"
              >
                <FaPaperPlane className="text-xs" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>

        </div>

        {/* Google Maps Embed Placeholder Container */}
        <div className="glass-panel p-4 rounded-3xl border border-white/10 overflow-hidden h-96">
          <iframe
            title="LuxRide Beverly Hills HQ Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26442.22228833917!2d-118.41160359858348!3d34.06965005856987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-2xl"
          />
        </div>

      </div>
    </main>
  );
}
