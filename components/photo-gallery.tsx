'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '@/app/content';

export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];
  const move = useCallback((step: number) => {
    setIndex(i => (i + step + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const viewer = dialog.current;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    };
    viewer?.addEventListener('keydown', handleKey);
    return () => viewer?.removeEventListener('keydown', handleKey);
  }, [move]);

  return (
    <>
      <div className="photo-grid">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`Enlarge photo: ${photo.caption ?? photo.alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image unoptimized width={1200} height={1600} src={photo.src} alt={photo.alt} />
            {photo.caption && <span className="photo-caption">{photo.caption}</span>}
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-viewer"
        aria-label="Photo viewer"
        closedby="any"
      >
        <Image unoptimized width={1200} height={1600} src={current.src} alt={current.alt} />
        <button type="button" className="photo-close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
        {photos.length > 1 && (
          <div className="photo-controls">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
            <span aria-live="polite">{current.caption && `${current.caption} · `}{index + 1} / {photos.length}</span>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        )}
      </dialog>
    </>
  );
}
