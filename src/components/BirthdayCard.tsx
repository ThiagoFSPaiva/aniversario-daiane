import React, { useState, useEffect } from 'react';
import { Heart, Gift, Cake, Crown, Sparkles } from 'lucide-react';

const BirthdayCard: React.FC = () => {
  const [animateText, setAnimateText] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setAnimateText(true);
    }, 1000);
    
    const timer2 = setTimeout(() => {
      setShowMessage(true);
    }, 1500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="max-w-5xl mx-auto">
      <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border-2 border-pink-200 relative">
        {/* Magical border effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 opacity-20 animate-pulse rounded-3xl"></div>
        
        {/* Header with crown */}
        <div className="bg-gradient-to-r from-pink-400 via-rose-400 to-purple-500 p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/30 via-rose-400/30 to-purple-500/30 animate-gradient"></div>
          
          {/* Floating sparkles */}
          <div className="absolute top-4 left-8 text-white/40 animate-bounce">
            <Sparkles size={24} />
          </div>
          <div className="absolute top-8 right-12 text-white/40 animate-pulse">
            <Sparkles size={20} />
          </div>
          <div className="absolute bottom-6 left-16 text-white/40 animate-bounce">
            <Sparkles size={18} />
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-center mb-6">
              <div className="bg-white/30 rounded-full p-6 backdrop-blur-sm border border-white/40">
                <Crown className="text-white animate-pulse" size={56} />
              </div>
            </div>
            <h1 className={`text-5xl md:text-7xl font-serif font-bold text-white mb-4 transition-all duration-2000 transform ${
              animateText ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
            }`}>
              Feliz Aniversário!
            </h1>
            <p className={`text-xl md:text-2xl text-white/90 font-light transition-all duration-2000 delay-300 transform ${
              animateText ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}>
              Para a Pessoa Mais Especial do Mundo
            </p>
            <div className="flex justify-center space-x-6 mt-6">
              <Heart className="text-white animate-pulse" size={28} />
              <Gift className="text-white animate-bounce" size={28} />
              <Cake className="text-white animate-pulse" size={28} />
            </div>
          </div>
        </div>

        {/* Photo Section with magical frame */}
        <div className="p-12 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 rounded-full blur-lg opacity-40 group-hover:opacity-60 transition duration-500 animate-pulse"></div>
            <div className="relative bg-white rounded-full p-3 shadow-2xl">
              <div className="relative overflow-hidden rounded-full">
                <img
                  src="https://i.imgur.com/F3KUHB0.jpeg"
                  alt="Casal apaixonado"
                  className="w-96 h-96 object-cover rounded-full shadow-xl transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent rounded-full"></div>
              </div>
            </div>
            
            {/* Floating hearts around photo */}
            <div className="absolute -top-4 -left-4 text-pink-400 animate-bounce">
              <Heart size={24} />
            </div>
            <div className="absolute -top-2 -right-6 text-rose-400 animate-pulse">
              <Heart size={20} />
            </div>
            <div className="absolute -bottom-4 -left-2 text-purple-400 animate-bounce">
              <Heart size={22} />
            </div>
            <div className="absolute -bottom-2 -right-4 text-pink-400 animate-pulse">
              <Heart size={18} />
            </div>
          </div>
        </div>

        {/* Message Section */}
        <div className="px-12 pb-12">
          <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 rounded-3xl p-10 text-center relative overflow-hidden border border-pink-200">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-100/50 to-purple-100/50 animate-pulse"></div>
            
            <div className={`relative z-10 transition-all duration-2000 delay-500 transform ${
              showMessage ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-purple-600 mb-8">
                Minha Princesa Amada ✨
              </h2>
              
              <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
                <p className="font-medium">
                  Neste dia tão especial, quero que você saiba que você é a luz da minha vida, 
                  a razão do meu sorriso e a dona do meu coração. 💖
                </p>
                
                <p>
                  Cada momento ao seu lado é um presente precioso, cada risada sua é música para meus ouvidos, 
                  e cada abraço seu é meu lugar favorito no mundo inteiro.
                </p>
                
                <p className="font-semibold text-pink-600">
                  Que este novo ano de vida seja repleto de realizações, aventuras incríveis, 
                  muito amor e toda a felicidade que você merece!
                </p>
              </div>
              
              <div className="mt-10 p-6 bg-white/70 rounded-2xl border border-pink-200">
                <p className="text-2xl md:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-pink-500 to-purple-500 mb-4">
                  Você é Única e Especial! 👑
                </p>
                <div className="flex justify-center items-center space-x-3 text-pink-500">
                  <Heart size={24} className="animate-pulse" />
                  <span className="text-gray-600 font-semibold text-lg">Com todo meu amor eterno</span>
                  <Heart size={24} className="animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with celebration */}
        <div className="bg-gradient-to-r from-pink-200 via-rose-200 to-purple-200 px-12 py-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-300/30 to-purple-300/30 animate-pulse"></div>
          <div className="relative z-10">
            <p className="text-xl font-bold text-gray-700 mb-2">
              🌹 Parabéns, Meu Amor! 🌹
            </p>
            <p className="text-lg text-gray-600">
              Que todos os seus sonhos se tornem realidade! ✨🎂✨
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirthdayCard;