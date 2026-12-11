import React, { useState } from 'react';
import { FALLBACK_FOOD_IMAGE } from '../utils/formatters';

export default function SafeImage({ src, alt, className = '', style = {}, loading = 'lazy' }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_FOOD_IMAGE);

  React.useEffect(() => {
    setImgSrc(src || FALLBACK_FOOD_IMAGE);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      onError={() => {
        if (imgSrc !== FALLBACK_FOOD_IMAGE) {
          setImgSrc(FALLBACK_FOOD_IMAGE);
        }
      }}
    />
  );
}
