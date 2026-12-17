import { useState } from 'react';
import type { PortfolioItem } from '../data/studioData';

interface PortfolioArtworkProps {
  item: PortfolioItem;
  className?: string;
  interactiveHover?: boolean;
}

export function PortfolioArtwork({
  item,
  className = '',
  interactiveHover = false,
}: PortfolioArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (item.imageUrl && !imgError) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#27286A] ${className}`}>
        <img
          src={item.imageUrl}
          alt={item.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover transition-transform duration-300 ease-out ${
            interactiveHover ? 'group-hover:scale-[1.04]' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#27286A] p-6 text-center text-[#FBF7F4] ${className}`}
    >
      <img
        src="/assets/aistudio/logo_edman_dd12eab9.png"
        alt=""
        aria-hidden="true"
        className="mb-3 h-12 w-12 object-contain opacity-90"
      />
      <p className="font-heading text-sm font-bold text-[#FBF7F4]">{item.title}</p>
      <p className="mt-1 text-xs text-[#D5D7F8]/85">{item.categoryLabel}</p>
    </div>
  );
}
