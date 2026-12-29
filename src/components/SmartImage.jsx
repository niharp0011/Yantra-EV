import React, { useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  style,
  loading = 'lazy',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative h-full w-full overflow-hidden bg-[#EBE4D9] ${wrapperClassName}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#EBE4D9] via-[#F5F0E7] to-[#EBE4D9]"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        style={style}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
