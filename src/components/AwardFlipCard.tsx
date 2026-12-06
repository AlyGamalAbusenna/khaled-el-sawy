import {useState} from 'react';
import {Calendar, MapPin} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {AWARD_CATEGORY_EN, localizeAward} from '../i18n/enData';
import {AwardItem} from '../types';
import ResilientImage from './ResilientImage';

interface AwardFlipCardProps {
  award: AwardItem;
  size?: 'lg' | 'md';
}

export default function AwardFlipCard({
  award,
  size = 'md',
}: AwardFlipCardProps) {
  const {isEn} = useLanguage();
  const [flipped, setFlipped] = useState(false);
  const display = localizeAward(award, isEn);

  return (
    <button
      type="button"
      onClick={() => setFlipped((prev) => !prev)}
      aria-pressed={flipped}
      aria-label={display.title}
      className={`flip-card group block w-full cursor-pointer text-start focus-visible:rounded-2xl ${
        flipped ? 'is-flipped' : ''
      } ${size === 'lg' ? 'h-[370px] sm:h-[400px]' : 'h-[330px]'}`}
    >
      <div className="flip-card-inner">
        {/* FRONT FACE: Trophy Statue Photo + Award Name Only */}
        <div className="flip-card-face overflow-hidden rounded-2xl border border-[#E8A84C]/35 bg-[#12191C] shadow-xl">
          <ResilientImage
            src={display.trophyImage}
            alt={display.title}
            fallbackTitle={display.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081519]/95 via-[#081519]/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5">
            <h3
              className={`font-display font-bold leading-snug text-white ${
                size === 'lg' ? 'text-xl sm:text-2xl' : 'text-lg'
              }`}
            >
              {display.title}
            </h3>
          </div>
        </div>

        {/* BACK FACE: Full Award Details on Flip */}
        <div className="flip-card-face flip-card-back flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8A84C]/50 bg-gradient-to-br from-[#0F3942] via-[#17282D] to-[#2C1A19] p-5 text-[#FAF7F2] shadow-xl sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#7CE0D8]">
                {isEn ? AWARD_CATEGORY_EN[award.category] : award.category}
              </span>
              <span className="inline-flex items-center gap-1 tabular-nums font-extrabold text-[#F5C15C]">
                <Calendar className="h-3.5 w-3.5" />
                {display.year}
              </span>
            </div>

            <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-white sm:text-xl">
              {display.title}
            </h3>

            <p className="mt-1.5 text-xs font-semibold text-[#F5C15C]">
              {display.organization}
            </p>

            <div className="my-3.5 h-px bg-white/15" />

            <p className="text-xs font-bold text-[#FFA394]">
              {isEn ? 'Work: ' : 'العمل: '}
              {display.workTitle}
            </p>

            <p className="mt-2 text-xs leading-6 text-[#DCE9EB]">
              {display.details}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3 text-[11px] font-semibold text-[#B9D1D4]">
            <span className="inline-flex items-center gap-1 truncate">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FFA394]" />
              <span className="truncate">{display.location}</span>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
