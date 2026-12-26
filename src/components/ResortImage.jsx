import { useState } from 'react';
import { RESORT_IMAGES } from '../data/resortData';

export default function ResortImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== RESORT_IMAGES.fallback) {
          setImgSrc(RESORT_IMAGES.fallback);
        }
      }}
      className={`${className} transition-opacity duration-700 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
