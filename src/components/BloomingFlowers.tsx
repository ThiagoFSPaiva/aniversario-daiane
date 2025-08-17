import React from 'react';

interface BloomingFlowersProps {
  show: boolean;
}

const BloomingFlowers: React.FC<BloomingFlowersProps> = ({ show }) => {
  const flowers = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {flowers.map((flower, index) => (
        <div
          key={flower}
          className={`absolute transition-all duration-3000 transform ${
            show ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}
          style={{
            left: `${10 + (index * 12)}%`,
            top: `${20 + (index % 3) * 25}%`,
            animationDelay: `${index * 0.3}s`,
          }}
        >
          <div className="relative">
            {/* Flower petals */}
            <div className="flower-container animate-bloom">
              {/* Center */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-300 rounded-full z-10"></div>
              
              {/* Petals */}
              {Array.from({ length: 8 }, (_, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 origin-bottom transform -translate-x-1/2 -translate-y-full"
                  style={{
                    transform: `translate(-50%, -100%) rotate(${i * 45}deg)`,
                  }}
                >
                  <div 
                    className="w-6 h-12 bg-gradient-to-t from-pink-400 to-pink-200 rounded-full animate-petal-bloom opacity-90"
                    style={{
                      animationDelay: `${index * 0.3 + i * 0.1}s`,
                    }}
                  ></div>
                </div>
              ))}
            </div>
            
            {/* Stem */}
            <div 
              className="absolute top-full left-1/2 transform -translate-x-1/2 w-1 bg-green-400 animate-stem-grow"
              style={{
                height: '40px',
                animationDelay: `${index * 0.3}s`,
              }}
            ></div>
            
            {/* Leaves */}
            <div 
              className="absolute top-6 left-0 w-4 h-2 bg-green-400 rounded-full transform -rotate-45 animate-leaf-grow"
              style={{
                animationDelay: `${index * 0.3 + 0.5}s`,
              }}
            ></div>
            <div 
              className="absolute top-8 right-0 w-4 h-2 bg-green-400 rounded-full transform rotate-45 animate-leaf-grow"
              style={{
                animationDelay: `${index * 0.3 + 0.7}s`,
              }}
            ></div>
          </div>
        </div>
      ))}
      
      {/* Additional scattered flowers */}
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={`scattered-${i}`}
          className={`absolute transition-all duration-2000 transform ${
            show ? 'scale-100 opacity-60' : 'scale-0 opacity-0'
          }`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${2 + i * 0.2}s`,
          }}
        >
          <div className="flower-small animate-float-gentle">
            <div className="w-2 h-2 bg-yellow-200 rounded-full relative">
              {Array.from({ length: 6 }, (_, j) => (
                <div
                  key={j}
                  className="absolute top-1/2 left-1/2 w-3 h-6 bg-gradient-to-t from-rose-300 to-pink-200 rounded-full transform origin-bottom"
                  style={{
                    transform: `translate(-50%, -100%) rotate(${j * 60}deg)`,
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BloomingFlowers;