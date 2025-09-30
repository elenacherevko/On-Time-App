import React, { useState, useEffect } from 'react';

const FallbackImage = ({ 
  src, 
  alt, 
  fallbackSrcs = [],
  placeholder = 'https://via.placeholder.com/200x200/cccccc/666666?text=Image+Loading',
  className = '',
  style = {},
  onLoad,
  onError
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isLoading, setIsLoading] = useState(true);
  const [fallbackIndex, setFallbackIndex] = useState(-1);

  const allSources = [src, ...fallbackSrcs];

  const handleImageLoad = (e) => {
    setIsLoading(false);
    onLoad?.(e);
  };

  const handleImageError = (e) => {
    const nextIndex = fallbackIndex + 1;
    
    if (nextIndex < allSources.length) {
      setFallbackIndex(nextIndex);
      setCurrentSrc(allSources[nextIndex]);
    } else {
      setIsLoading(false);
      setCurrentSrc(placeholder);
    }
    
    onError?.(e);
  };

  useEffect(() => {
    setCurrentSrc(src);
    setFallbackIndex(-1);
    setIsLoading(true);
  }, [src]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      style={{
        ...style,
        opacity: isLoading ? 0.7 : 1,
        transition: 'opacity 0.3s ease'
      }}
      onLoad={handleImageLoad}
      onError={handleImageError}
    />
  );
};

export default FallbackImage;
