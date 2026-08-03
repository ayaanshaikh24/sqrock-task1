import React, { useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import IntroSection from '../components/home/IntroSection';
import FeaturedSection from '../components/home/FeaturedSection';
import StatsSection from '../components/home/StatsSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import HowItWorks from '../components/home/HowItWorks';
import Testimonials from '../components/home/Testimonials';
import FAQSection from '../components/home/FAQSection';
import CTABanner from '../components/home/CTABanner';

export default function HomePage() {
  useEffect(() => {
    document.title = 'LuxRide | Luxury & Exotic Car Rental';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-[#050505]">
      <HeroSection />
      <IntroSection />
      <FeaturedSection />
      <StatsSection />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <FAQSection />
      <CTABanner />
    </main>
  );
}
