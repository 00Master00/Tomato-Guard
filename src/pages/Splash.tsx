import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Animation stages
    const timer1 = setTimeout(() => setStage(1), 300);  // Logo appears
    const timer2 = setTimeout(() => setStage(2), 800);  // Text appears
    const timer3 = setTimeout(() => setStage(3), 1500); // Tagline appears
    const timer4 = setTimeout(() => setStage(4), 2500); // Fade out
    const timer5 = setTimeout(() => navigate('/home', { replace: true }), 3000); // Navigate

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [navigate]);

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-primary-dark transition-opacity duration-500 ${
        stage === 4 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5 animate-pulse" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-white/5 animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full bg-white/5 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo */}
        <div 
          className={`transition-all duration-700 ease-out ${
            stage >= 1 
              ? 'opacity-100 scale-100 translate-y-0' 
              : 'opacity-0 scale-50 translate-y-10'
          }`}
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 w-28 h-28 rounded-full bg-white/30 blur-xl animate-pulse" />
            
            {/* Logo container */}
            <div className="relative w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 shadow-2xl">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                <Leaf className="w-12 h-12 text-primary" />
              </div>
            </div>

            {/* Rotating ring */}
            <div 
              className={`absolute inset-0 w-28 h-28 rounded-full border-2 border-transparent border-t-white/50 ${
                stage >= 1 && stage < 4 ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '2s' }}
            />
          </div>
        </div>

        {/* App name */}
        <h1 
          className={`mt-8 text-4xl font-bold text-white transition-all duration-700 ease-out ${
            stage >= 2 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-5'
          }`}
        >
          Tomato Doctor
        </h1>

        {/* Tagline */}
        <p 
          className={`mt-3 text-lg text-white/80 transition-all duration-700 ease-out ${
            stage >= 3 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-5'
          }`}
        >
          ระบบตรวจโรคใบมะเขือเทศด้วย AI
        </p>

        {/* Loading dots */}
        <div 
          className={`flex gap-2 mt-10 transition-all duration-500 ${
            stage >= 3 && stage < 4 
              ? 'opacity-100' 
              : 'opacity-0'
          }`}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full bg-white/80 animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      {/* Version */}
      <p 
        className={`absolute bottom-8 text-sm text-white/50 transition-opacity duration-500 ${
          stage >= 2 ? 'opacity-100' : 'opacity-0'
        }`}
      >
        Version 1.0.0
      </p>
    </div>
  );
};

export default Splash;
