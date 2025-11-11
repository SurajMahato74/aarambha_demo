import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function Hero() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const handleVideoError = () => {
    setVideoError(true);
  };

  return (
    <section id="home" className="relative min-h-[60vh] sm:min-h-screen pt-20 sm:pt-16" style={{ zIndex: 1, position: 'relative' }}>
      <div className="relative w-full h-[65vh] sm:h-screen overflow-hidden" style={{ zIndex: 1, position: 'relative' }}>
        {!videoError ? (
          <video
            src="/video/background.mp4"
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            onLoadedData={() => setVideoLoaded(true)}
            onError={handleVideoError}
          />
        ) : (
          <img
            src="/img/logo_aarambha.png"
            alt="Aarambha"
            className="w-full h-full object-cover"
          />
        )}
        {!videoLoaded && !videoError && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
            <div className="text-white text-center">
              <div className="animate-spin rounded-full h-8 w-8 sm:h-12 sm:w-12 border-b-2 border-white mx-auto mb-2 sm:mb-4"></div>
              <p className="text-sm sm:text-base">Loading video...</p>
            </div>
          </div>
        )}
        
        {/* Simple blue gradient overlay from bottom to top */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-400/60 via-blue-300/40 to-transparent" style={{ zIndex: 1 }}></div>
        
        <div className="absolute inset-0 bg-black bg-opacity-40" style={{ zIndex: 2 }}></div>
        
        {/* Content overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-3 sm:px-4" style={{ zIndex: 10 }}>
          <div className="animate-slideUp max-w-4xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-center leading-tight">
              Every Child Deserves a Chance
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-12 max-w-3xl mx-auto text-center leading-relaxed px-2">
              Together we can end school dropouts and build brighter futures.
            </p>
            <div className="flex flex-row gap-2 sm:gap-4 justify-center">
              <button className="group relative border-2 border-white text-white hover:bg-white hover:text-primary px-4 sm:px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-110 hover:shadow-2xl backdrop-blur-sm text-xs sm:text-sm">
                <span className="group-hover:animate-bounce">Our Projects</span>
                <div className="absolute -inset-1 bg-white rounded-full blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              </button>
              <button className="group relative border-2 border-white text-white hover:bg-white hover:text-primary px-4 sm:px-8 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-110 hover:shadow-2xl backdrop-blur-sm text-xs sm:text-sm">
                <span className="group-hover:animate-bounce">Donate Now</span>
                <div className="absolute -inset-1 bg-white rounded-full blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
