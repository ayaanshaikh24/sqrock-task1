import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaPaperPlane, 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaInstagram, 
  FaTwitter, 
  FaLinkedin, 
  FaYoutube,
  FaShieldAlt,
  FaArrowUp
} from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black border-t border-[#3c3c3c] overflow-hidden text-[#bbbbbb]">
      {/* Top 4px M Tricolor Brand Divider Signature */}
      <div className="m-stripe-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#262626]">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-6 bg-[#0066b1]" />
                <div className="w-1.5 h-6 bg-[#1c69d4]" />
                <div className="w-1.5 h-6 bg-[#e22718]" />
                <span className="font-extrabold text-2xl font-display tracking-tighter text-white ml-1">
                  M
                </span>
              </div>
              <div className="flex flex-col border-l border-[#3c3c3c] pl-3">
                <span className="font-black text-lg tracking-wider text-white font-display uppercase leading-none">
                  LUX<span className="text-white">RIDE</span>
                </span>
                <span className="text-[9px] uppercase tracking-[2px] text-[#7e7e7e] font-semibold mt-0.5">
                  BMW M EXOTIC FLEET
                </span>
              </div>
            </Link>
            <p className="text-xs font-light text-[#bbbbbb] leading-relaxed max-w-sm">
              Motorsport engineering meets uncompromised luxury mobility. Experience direct factory-spec BMW M performance models and exotic hypercars with white-glove doorstep delivery.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: FaInstagram, label: 'Instagram', href: '#' },
                { icon: FaTwitter, label: 'Twitter', href: '#' },
                { icon: FaLinkedin, label: 'LinkedIn', href: '#' },
                { icon: FaYoutube, label: 'YouTube', href: '#' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] flex items-center justify-center text-[#bbbbbb] hover:text-white hover:border-white transition-all"
                >
                  <social.icon className="text-xs" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-white">QUICK LINKS</h4>
            <ul className="space-y-2 text-xs font-light text-[#bbbbbb]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">HOME</Link>
              </li>
              <li>
                <Link to="/cars" className="hover:text-white transition-colors">EXOTIC FLEET</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">ABOUT LUXRIDE M</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">VIP CONCIERGE</Link>
              </li>
              <li>
                <Link to="/history" className="hover:text-white transition-colors">MY RESERVATIONS</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-white">M CATEGORIES</h4>
            <ul className="space-y-2 text-xs font-light text-[#bbbbbb]">
              <li>
                <Link to="/cars?category=Sports" className="hover:text-white transition-colors">M COMPETITION SUPERCARS</Link>
              </li>
              <li>
                <Link to="/cars?category=Electric" className="hover:text-white transition-colors">ELECTRIC HYPERCARS</Link>
              </li>
              <li>
                <Link to="/cars?category=SUV" className="hover:text-white transition-colors">EXOTIC M PERFORMANCE SUVS</Link>
              </li>
              <li>
                <Link to="/cars?category=Convertible" className="hover:text-white transition-colors">OPEN-TOP ROADSTERS</Link>
              </li>
              <li>
                <Link to="/cars?category=Luxury" className="hover:text-white transition-colors">CHAUFFEUR EXECUTIVE</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[1.5px] text-white">M MAGAZINE CLUB</h4>
            <p className="text-xs font-light text-[#bbbbbb]">
              Subscribe for exclusive access to newly allocated M Performance models and track event passes.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="ENTER EMAIL ADDRESS"
                  className="w-full bg-[#1a1a1a] border border-[#3c3c3c] py-2.5 px-3 pr-10 text-xs text-white placeholder-[#7e7e7e] focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-white text-black font-bold text-xs flex items-center justify-center hover:bg-[#e6e6e6]"
                >
                  <FaPaperPlane className="text-xs" />
                </button>
              </div>
            </form>

            <div className="pt-2 space-y-1 text-xs font-light text-[#bbbbbb]">
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-[#1c69d4] text-xs" /> <span>+1 (800) 555-LUXURY</span>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-[#e22718] text-xs" /> <span>concierge@luxride.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-[#7e7e7e]">
          <div className="flex items-center gap-2">
            <FaShieldAlt className="text-[#1c69d4]" />
            <span>© {new Date().getFullYear()} LUXRIDE M INTERNATIONAL GMBH. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-white transition-colors">LEGAL NOTICE</a>
            
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-[#1a1a1a] border border-[#3c3c3c] text-white flex items-center justify-center hover:border-white transition-all"
              title="Back to Top"
            >
              <FaArrowUp className="text-xs" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
