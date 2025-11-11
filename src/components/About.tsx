import { useState, useEffect } from 'react';

const sliderImages = [
  {
    src: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Youth volunteers working together"
  },
  {
    src: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Community engagement activities"
  },
  {
    src: "https://images.pexels.com/photos/3184636/pexels-photo-3184636.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Educational support programs"
  },
  {
    src: "https://images.pexels.com/photos/3183156/pexels-photo-3183156.jpeg?auto=compress&cs=tinysrgb&w=600",
    alt: "Youth empowerment activities"
  }
];

// Create extended array for infinite rotation effect
const extendedImages = [...sliderImages, ...sliderImages, ...sliderImages];

export default function About() {
  const [currentImageIndex, setCurrentImageIndex] = useState(sliderImages.length); // Start from middle array

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        // Reset to beginning when reaching the end, but it will be seamless due to extended array
        return nextIndex >= extendedImages.length ? 0 : nextIndex;
      });
    }, 3000); // Change image every 3 seconds for smoother rotation

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slideUp">
            <div className="relative w-full h-80 md:h-96 rounded-lg shadow-lg overflow-hidden">
              <div
                className="flex h-full"
                style={{
                  transform: `translateX(-${currentImageIndex * 100}%)`,
                  transition: 'none' // Remove transition for seamless rotation
                }}
              >
                {extendedImages.map((image, index) => (
                  <div
                    key={index}
                    className="w-full h-full flex-shrink-0"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              
              {/* Rotating image indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {sliderImages.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      currentImageIndex % sliderImages.length === index ? 'bg-white scale-125' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
              
              {/* Hide navigation arrows for pure rotation effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
            </div>
          </div>

          <div className="animate-slideUp">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              We are a Youth-Driven Organization
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Aarambha Foundation is a passionate, youth-driven non-profit organization dedicated to reducing school dropouts and empowering young people to reach their potential. We believe that every child deserves access to quality education and opportunities to thrive.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Through our comprehensive volunteering platform, education support initiatives, and community engagement programs, we work directly with families, schools, and communities to create lasting change. Our approach combines mentorship, financial support, and life skills training to address the root causes of educational inequality.
            </p>
            <div className="space-y-3 mb-8">
              {['Community Action', 'Educational Excellence', 'Youth Empowerment'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            <button className="bg-secondary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
