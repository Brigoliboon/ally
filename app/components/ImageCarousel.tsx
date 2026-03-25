'use client';

import { useEffect, useState } from 'react';

interface ImageCarouselProps {
  images: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [images]);

    return (
      <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[400px] overflow-hidden rounded-lg shadow-lg border border-gray-200">
        {/* Image */}
        <img
          src={images[currentIndex] || ''}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />

        {/* Shadow overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 pointer-events-none"></div>

        {/* Bullet tracker */}
        <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${
                currentIndex === index
                  ? 'bg-white/80'
                  : 'bg-white/40 hover:bg-white/60 transition-colors'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    );
};

export default ImageCarousel;