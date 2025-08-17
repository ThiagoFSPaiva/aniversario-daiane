import React from 'react';

const ParticleBackground: React.FC = () => {
  const particles = Array.from({ length: 60 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle}
          className="absolute animate-particle-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        >
          <div 
            className={`rounded-full ${
              particle % 4 === 0 ? 'bg-pink-300' : 
              particle % 4 === 1 ? 'bg-rose-300' : 
              particle % 4 === 2 ? 'bg-purple-300' : 'bg-yellow-200'
            } opacity-40`}
            style={{
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
            }}
          />
        </div>
      ))}
      
      {/* Magical dust particles */}
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={`dust-${i}`}
          className="absolute animate-dust-float"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        >
          <div className="w-1 h-1 bg-white rounded-full opacity-60 shadow-lg"></div>
        </div>
      ))}
    </div>
  );
};

export default ParticleBackground;