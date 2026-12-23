import { useEffect, useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-container text-on-surface-variant ${className}`}
      >
        <div className="flex flex-col items-center gap-1 p-2 text-center">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            music_note
          </span>
          {fallbackLabel ? (
            <span className="font-label text-label-sm">{fallbackLabel}</span>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface SpriteCropProps {
  src: string;
  size: string;
  position: string;
  alt: string;
  className?: string;
}

export function SpriteCrop({ src, size, position, alt, className = '' }: SpriteCropProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setFailed(false);
    const probe = new Image();
    probe.onerror = () => {
      if (active) setFailed(true);
    };
    probe.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-container text-on-surface-variant ${className}`}
      >
        <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
          image
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url('${src}')`,
        backgroundSize: size,
        backgroundPosition: position,
      }}
    />
  );
}
