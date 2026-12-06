import {useLanguage} from '../i18n/LanguageContext';

interface ArabicSignatureProps {
  size?: 'nav' | 'hero';
  tone?: 'light' | 'dark';
  className?: string;
}

export default function ArabicSignature({
  size = 'nav',
  tone = 'light',
  className = '',
}: ArabicSignatureProps) {
  const {isEn} = useLanguage();
  const isHero = size === 'hero';
  const textColor = tone === 'light' ? 'text-[#FFFDF8]' : 'text-[#171739]';
  const swooshColor = tone === 'light' ? 'text-[#F5B942]' : 'text-[#D98A0C]';
  const diamondFill = tone === 'light' ? '#38D2D2' : '#0E8A8A';

  return (
    <span
      className={`relative inline-flex flex-col items-start select-none ${className}`}
    >
      <span
        className={`font-signature-ar inline-block font-bold leading-none ${textColor} ${
          isEn
            ? isHero
              ? 'italic tracking-tight text-4xl drop-shadow-[0_4px_18px_rgba(12,10,36,0.55)] sm:text-6xl lg:text-[4.2rem]'
              : 'italic tracking-tight text-[1.25rem] sm:text-[1.45rem]'
            : isHero
              ? '-rotate-[2.5deg] text-5xl drop-shadow-[0_4px_18px_rgba(12,10,36,0.55)] sm:text-6xl lg:text-[4.65rem]'
              : '-rotate-[2.5deg] text-[1.55rem] sm:text-[1.8rem]'
        }`}
      >
        {isEn ? 'Khaled El Sawy' : 'خالد الصاوي'}
      </span>
      <svg
        viewBox="0 0 220 20"
        aria-hidden="true"
        fill="none"
        className={`${
          isHero
            ? isEn
              ? 'mt-0.5 h-4 w-56 sm:w-72'
              : '-mt-1 h-4 w-56 sm:w-72'
            : isEn
              ? 'mt-0.5 h-2.5 w-24 sm:w-28'
              : '-mt-1 h-2.5 w-24 sm:w-28'
        } ${swooshColor}`}
      >
        <path
          d="M214 6 C 175 15, 92 16, 18 9 C 11 8.5, 6 11, 14 14 C 55 19, 138 14, 198 4"
          stroke="currentColor"
          strokeWidth={isHero ? '2.6' : '2.2'}
          strokeLinecap="round"
        />
        <rect
          x="102"
          y="13"
          width="5"
          height="5"
          rx="0.5"
          transform="rotate(45 104.5 15.5)"
          fill={diamondFill}
        />
      </svg>
    </span>
  );
}
