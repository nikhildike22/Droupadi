import React, { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

function Gallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(null);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    document.body.style.overflow = "hidden"; // Disable scroll when modal is open
  };

  const closeLightbox = () => {
    setCurrentIndex(null);
    document.body.style.overflow = "auto"; // Re-enable scroll
  };

  const showNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  };

  return (
    <div>
      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {images.map((img, index) => (
          <div
            key={index}
            onClick={() => openLightbox(index)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200 shadow-sm h-72 bg-slate-100"
          >
            {/* Gallery Image */}
            <img
              src={img.url}
              alt={img.caption || `Gallery photo ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="flex flex-col items-center text-white p-4">
                <ZoomIn size={32} className="mb-2 animate-bounce hover:animate-none" />
                <span className="text-sm font-semibold text-center">{img.caption}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {currentIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 transition-opacity duration-300"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition-all focus:outline-none"
            aria-label="Close lightbox"
          >
            <X size={26} />
          </button>

          {/* Left Navigation */}
          <button
            onClick={showPrev}
            className="absolute left-6 text-white/80 hover:text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all focus:outline-none shrink-0"
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>

          {/* Active Image */}
          <div className="max-w-4xl max-h-[80vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[currentIndex].url}
              alt={images[currentIndex].caption || "Full scale"}
              className="max-w-full max-h-[70vh] rounded-lg object-contain shadow-2xl animate-fade-in"
            />
            {images[currentIndex].caption && (
              <p className="text-white text-base mt-4 font-semibold text-center px-4">
                {images[currentIndex].caption}
              </p>
            )}
          </div>

          {/* Right Navigation */}
          <button
            onClick={showNext}
            className="absolute right-6 text-white/80 hover:text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all focus:outline-none shrink-0"
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Gallery;
