import React, { createContext, useContext, useRef, useState } from 'react';
import MissivePhoto from './MissivePhoto';

export const MissivePhotosContext = createContext([]);

export default function MissiveGallery() {
  const photos = useContext(MissivePhotosContext);
  const [index, setIndex] = useState(0);
  const track = useRef(null);
  if (!photos.length) return null;
  const multiple = photos.length > 1;

  const move = (step) => {
    const next = (index + step + photos.length) % photos.length;
    const rail = track.current;
    const card = rail.children[next];
    rail.scrollTo({ left: card.offsetLeft - rail.children[0].offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <aside className={`missive-gallery${multiple ? ' has-multiple' : ''}`} aria-label="Additional missive photos" aria-roledescription="carousel">
      <div className="missive-gallery-stage">
        {multiple && <button className="missive-gallery-arrow previous" type="button" onClick={() => move(-1)} aria-label="Previous photo">‹</button>}
        <div className="missive-gallery-track" ref={track} tabIndex={multiple ? 0 : undefined}
          aria-label="Photo gallery; swipe or use arrow buttons to browse"
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
              event.preventDefault();
              move(event.key === 'ArrowRight' ? 1 : -1);
            }
          }}
          onScroll={() => {
            const rail = track.current;
            const width = rail.children[0].getBoundingClientRect().width + 12;
            setIndex(Math.min(photos.length - 1, Math.round(rail.scrollLeft / width)));
          }}>
          {photos.map((photo, photoIndex) => (
            <figure className="missive-gallery-card" key={`${photo.src}-${photoIndex}`} role="group"
              aria-label={`Photo ${photoIndex + 1} of ${photos.length}`}>
              <MissivePhoto className="missive-gallery-photo" src={photo.src} alt={photo.alt}
                framing={photo.framing} loading={photoIndex ? 'lazy' : 'eager'} />
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
        {multiple && <button className="missive-gallery-arrow next" type="button" onClick={() => move(1)} aria-label="Next photo">›</button>}
      </div>
      {multiple && <div className="missive-gallery-count" aria-live="polite" aria-atomic="true">{index + 1} of {photos.length}</div>}
    </aside>
  );
}
