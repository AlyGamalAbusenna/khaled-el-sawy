import {useState} from 'react';
import {Film} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export default function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1C22] via-[#141418] to-[#0D0D0F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Film className="mb-3 h-8 w-8 text-[#D4AF37]/60" />
        <span className="font-literary text-lg text-[#F4F4F6]/85">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
