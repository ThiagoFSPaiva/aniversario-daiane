import React from 'react';

const MagicalBackground: React.FC = () => {
  const sparkles = Array.from({ length: 50 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Magical gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-purple-100/30 to-rose-100/50 animate-pulse"></div>
      
      {/* Floating sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle}
          className="absolute animate-twinkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        >
          <div 
            className="w-1 h-1 bg-white rounded-full shadow-lg"
            style={{
              boxShadow: `0 0 ${4 + Math.random() * 8}px rgba(255, 255, 255, 0.8)`,
            }}
          ></div>
        </div>
      ))}
      
      {/* Magical light rays */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-pink-200/30 to-transparent animate-pulse"></div>
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-purple-200/30 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-0 left-2/3 w-px h-full bg-gradient-to-b from-transparent via-rose-200/30 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
    </div>
  );
};

export default MagicalBackground;