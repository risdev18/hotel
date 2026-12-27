import { useState } from 'react';
import { RESORT_IMAGES } from '../data/resortData';

export default function ResortImage({
  src,
  alt,
  className = '',
  loading = 'eager',
  fetchPriority,
}) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => {
        if (imgSrc !== RESORT_IMAGES.fallback) {
          setImgSrc(RESORT_IMAGES.fallback);
        }
      }}
      className={className}
    />
  );
}
