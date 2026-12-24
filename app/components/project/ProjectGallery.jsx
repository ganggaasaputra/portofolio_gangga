"use client";
import Image from "next/image";
import { useRef, useState } from "react";

const SWIPE_DISTANCE = 40;
const defaultSizes =
  "(min-width: 1024px) 76vw, (min-width: 640px) 80vw, 90vw";

const ArrowButton = ({ label, onClick, className, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 transition duration-300 ${className}`}
  >
    {children}
  </button>
);

const ProjectGallery = ({
  images,
  note,
  sizes = defaultSizes,
  frameClassName,
  imageClassName = "object-cover",
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);
  const current = images[currentIndex];

  const move = (step) =>
    setCurrentIndex((index) => (index + step + images.length) % images.length);

  const startSwipe = (event) => {
    // Dua jari berarti pengunjung sedang memperbesar gambar, bukan menggeser
    touchStartX.current =
      event.touches.length === 1 ? event.touches[0].clientX : null;
  };

  const endSwipe = (event) => {
    if (touchStartX.current === null) return;

    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1);
  };

  return (
    <div role="group" aria-label="Project images" className="mb-16">
      <div
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
        className={`group relative w-full overflow-hidden rounded-xl shadow-lg ${frameClassName}`}
      >
        {/* Semua gambar ditumpuk dan dimuat lebih awal supaya pergantian
            langsung terlihat tanpa menunggu unduhan */}
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={`${image.title}: ${image.caption}`}
            aria-hidden={index !== currentIndex}
            fill
            sizes={sizes}
            quality={90}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "low"}
            className={`transition-opacity duration-300 ${imageClassName} ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <ArrowButton
          label="Previous image"
          onClick={() => move(-1)}
          className="left-2 sm:left-4"
        >
          &#10094;
        </ArrowButton>
        <ArrowButton
          label="Next image"
          onClick={() => move(1)}
          className="right-2 sm:right-4"
        >
          &#10095;
        </ArrowButton>
      </div>

      <div className="mt-3 flex justify-center">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Show image ${index + 1}: ${image.title}`}
            aria-current={index === currentIndex}
            className="group/dot p-2 cursor-pointer"
          >
            <span
              className={`block w-2.5 h-2.5 rounded-full transition ${
                index === currentIndex
                  ? "bg-black scale-125 dark:bg-white"
                  : "bg-black/25 group-hover/dot:bg-black/50 dark:bg-white/35 dark:group-hover/dot:bg-white/60"
              }`}
            />
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className="mt-2 text-center text-sm leading-6 text-gray-600 dark:text-white/70"
      >
        <strong>{current.title}:</strong> {current.caption} ({currentIndex + 1}/
        {images.length})
        {note && (
          <>
            <br />
            {note}
          </>
        )}
      </p>
    </div>
  );
};

export default ProjectGallery;
