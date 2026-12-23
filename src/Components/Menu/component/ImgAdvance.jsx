import { useState } from "react";


const FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23e5e7eb'/><text x='50%' y='50%' text-anchor='middle' fill='%236b7280' font-size='20'>No image</text></svg>";

const ImgAdvance = ({ product }) => {
  const raw = product.images?.length ? product.images : [product.image];
  const images = raw.filter(Boolean);
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState({}); 
  const hasMultiple = images.length > 1;
  const isUnavailable = product.status === "unavailable";
  const safeIndex = index < images.length ? index : 0;
  const current = images[safeIndex];
  const showFallback = !current || failed[current];
  const next = () => setIndex((c) => (c + 1) % images.length);
  const prev = () => setIndex((c) => (c - 1 + images.length) % images.length);

  
  return (
    <div className="relative">
      <img
        src={showFallback ? FALLBACK : current}
        onError={() => setFailed((f) => ({ ...f, [current]: true }))}
        alt={`${product.name} - image ${safeIndex + 1} of ${images.length || 1}`}
        className={`w-full h-52 object-cover rounded ${
          isUnavailable ? "opacity-50" : ""
        }`}
      />
      {hasMultiple && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-8 h-8"
          >
            ›
          </button>
        </>
      )}
    </div>
  );
};

export default ImgAdvance;