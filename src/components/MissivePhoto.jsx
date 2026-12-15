import React from 'react';

export default function MissivePhoto({ src, alt, framing, className, loading }) {
  if (!framing) {
    return <img src={src} alt={alt} className={className} loading={loading} />;
  }

  const { aspectRatio, backgroundColor, fit = 'cover', origin, position = 'center', rotation = 0, scale = 1 } = framing;
  return (
    <div className="missive-photo-frame" style={{ aspectRatio, backgroundColor, outline: backgroundColor ? '1px solid #ccc' : undefined }}>
      <img src={src} alt={alt} className={className} loading={loading}
        style={{
          objectPosition: position,
          objectFit: fit,
          transform: `rotate(${rotation}deg) scale(${scale})`,
          transformOrigin: origin,
        }} />
    </div>
  );
}
