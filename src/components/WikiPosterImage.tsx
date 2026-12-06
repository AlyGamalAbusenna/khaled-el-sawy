import {useState} from 'react';
import {Film} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {LITERARY_GENRE_EN} from '../i18n/enData';
import {LiteraryWork} from '../types';

interface WikiPosterImageProps {
  posterUrl?: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  subtitle?: string;
  className?: string;
  imgClassName?: string;
}

export default function WikiPosterImage({
  posterUrl,
  fallbackSrc,
  alt,
  title,
  subtitle,
  className = '',
  imgClassName = 'h-full w-full object-cover',
}: WikiPosterImageProps) {
  const {isEn} = useLanguage();
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  const activeSrc =
    posterUrl && !primaryFailed
      ? posterUrl
      : fallbackSrc && !fallbackFailed
        ? fallbackSrc
        : null;

  const handleError = () => {
    if (posterUrl && !primaryFailed) {
      setPrimaryFailed(true);
    } else {
      setFallbackFailed(true);
    }
  };

  if (!activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-[#0E8A8A] via-[#193A4D] to-[#D98A0C] p-4 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded border border-white/25"
        />
        <Film className="h-5 w-5 text-[#FFE5A3]" />
        <div className="my-auto px-2">
          <p className="font-literary text-lg font-bold leading-snug text-white">
            {title}
          </p>
          {subtitle && (
            <p className="mt-1 text-[11px] font-semibold text-[#FFE5A3]">
              {subtitle}
            </p>
          )}
        </div>
        <span className="font-signature-ar text-sm text-white/90">
          {isEn ? 'Khaled El Sawy' : 'خالد الصاوي'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#16202E] ${className}`}>
      <img
        src={activeSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={handleError}
        className={imgClassName}
      />
    </div>
  );
}

/* Authentic Arabic Published Book Cover showcasing real cover artwork */
export function BookCoverCard({
  book,
  compact = false,
  className = '',
}: {
  book: LiteraryWork;
  compact?: boolean;
  className?: string;
}) {
  const {isEn} = useLanguage();
  return (
    <div
      className={`relative overflow-hidden bg-[#16202E] text-start shadow-md ${className}`}
    >
      <img
        src={book.coverImage}
        alt={book.title}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      {/* Subtle Book Spine Lighting Crease on Right Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-3 bg-gradient-to-l from-black/40 via-white/15 to-transparent"
      />

      {/* Subtle bottom caption bar on compact marquee/shelf cards */}
      {compact && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B171B]/95 via-[#0B171B]/55 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-2.5 pe-4">
            <p className="font-display truncate text-xs font-bold text-white sm:text-sm">
              {book.title}
            </p>
            <p className="mt-0.5 truncate text-[10px] font-semibold text-[#F2C36B] tabular-nums">
              {book.year} ·{' '}
              {isEn ? LITERARY_GENRE_EN[book.genre] : book.genre}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
