import React from 'react';
import { Heart } from 'lucide-react';

const FloatingHearts: React.FC = () => {
  const hearts = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      {hearts.map((heart) => (
        <div
          key={heart}
          className={`absolute animate-float-heart opacity-30`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${4 + Math.random() * 3}s`,
          }}
        >
          <Heart
            className={`text-pink-400 ${heart % 3 === 0 ? 'animate-pulse' : ''}`}
            size={15 + Math.random() * 25}
          />
        </div>
      ))}
      
      {/* Special larger hearts */}
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={`large-${i}`}
          className="absolute animate-float-slow opacity-20"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + i * 20}%`,
            animationDelay: `${i * 1.5}s`,
          }}
        >
          <Heart
            className="text-rose-400 animate-pulse"
            size={40 + Math.random() * 20}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;