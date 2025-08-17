import React, { useEffect, useState } from 'react';
import { Heart, Gift, Star, Sparkles } from 'lucide-react';
import BirthdayCard from './components/BirthdayCard';
import FloatingHearts from './components/FloatingHearts';
import ParticleBackground from './components/ParticleBackground';
import BloomingFlowers from './components/BloomingFlowers';
import MagicalBackground from './components/MagicalBackground';

function App() {
  const [showCard, setShowCard] = useState(false);
  const [showFlowers, setShowFlowers] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setShowFlowers(true);
    }, 1000);
    
    const timer2 = setTimeout(() => {
      setShowCard(true);
    }, 2500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-100 to-purple-200 relative overflow-hidden">
      <MagicalBackground />
      <ParticleBackground />
      <BloomingFlowers show={showFlowers} />
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 text-pink-300 opacity-40 animate-pulse">
          <Heart size={60} />
        </div>
        <div className="absolute top-40 right-32 text-purple-300 opacity-50 animate-bounce">
          <Star size={40} />
        </div>
        <div className="absolute bottom-32 left-16 text-rose-300 opacity-45 animate-pulse">
          <Gift size={50} />
        </div>
        <div className="absolute bottom-20 right-20 text-pink-300 opacity-40 animate-spin-slow">
          <Sparkles size={45} />
        </div>
      </div>

      <FloatingHearts />
      
      <div className="min-h-screen flex items-center justify-center p-4 relative z-20">
        <div className={`transition-all duration-2000 transform ${
          showCard ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-8'
        }`}>
          <BirthdayCard />
        </div>
      </div>
    </div>
  );
}

export default App;