import {useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clapperboard,
  Sparkles,
  UserRound,
} from 'lucide-react';
import {GENERATED_ASSETS} from '../data/assets';
import {useLanguage} from '../i18n/LanguageContext';
import ArabicSignature from './ArabicSignature';
import SocialBar from './SocialBar';

export type AppSectionId =
  | 'home'
  | 'biography'
  | 'works'
  | 'awards'
  | 'events'
  | 'literature'
  | 'workshops'
  | 'talents'
  | 'interview';

interface SpotlightHeroProps {
  onExtend: (section: Exclude<AppSectionId, 'home'>, workId?: string) => void;
  onScrollTo: (section: Exclude<AppSectionId, 'home'>) => void;
}

function AnimatedCounter({
  target,
  prefix = '',
  duration = 1400,
}: {
  target: number;
  prefix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(target);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  return (
    <span className="font-display tabular-nums font-extrabold tracking-tight">
      {prefix}
      {value}
    </span>
  );
}

export default function SpotlightHero({
  onExtend,
  onScrollTo,
}: SpotlightHeroProps) {
  const {isEn} = useLanguage();
  const [tilt, setTilt] = useState({x: 0, y: 0});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({x: -ny * 4, y: nx * 4});
  };

  const resetTilt = () => setTilt({x: 0, y: 0});

  return (
    <section
      id="hero"
      className="band-hero relative overflow-hidden pt-24 text-[#FAF8F4] sm:pt-28"
    >
      {/* Warm Egyptian Copper-Amber & Sea-Emerald ambient spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-[380px] w-[380px] rounded-full bg-[#E8A84C]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-12 h-[340px] w-[340px] rounded-full bg-[#D9533F]/14 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[calc(94svh-6rem)] max-w-[1200px] items-center px-4 pb-12 pt-4 sm:px-6 md:pr-16 lg:px-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* User's Real Photo Cutout Sticker — ONLY Khaled El Sawy, Zero Background */}
          <div
            className="order-1 flex items-center justify-center lg:order-2 lg:col-span-5"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[290px] w-[290px] rounded-full bg-gradient-to-tr from-[#E8A84C]/35 via-[#D9533F]/22 to-[#30B8B0]/28 blur-2xl sm:h-[360px] sm:w-[360px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#E8A84C]/28 sm:h-[345px] sm:w-[345px]"
              />

              <img
                src={GENERATED_ASSETS.khaledRealCutout}
                alt={isEn ? 'Khaled El Sawy' : 'الفنان خالد الصاوي'}
                className="photo-sticker-shadow relative z-10 h-auto max-h-[500px] w-[265px] select-none object-contain transition-transform duration-200 ease-out sm:w-[320px] lg:w-[355px]"
                style={{
                  transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              />
            </div>
          </div>

          {/* Egyptian Editorial Copy Column */}
          <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-7">
            <p className="text-sm font-bold text-[#F2C36B]">
              {isEn
                ? 'Egyptian Actor · Director · Playwright & Poet'
                : 'ممثل · مخرج · كاتب وشاعر مصري'}
            </p>

            <h1 className="mt-3">
              <ArabicSignature size="hero" tone="light" />
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#DCECED] sm:text-base">
              {isEn
                ? 'From Alexandria to the stage and the silver screen — over 35 years of artistry across cinema, television drama, and theater.'
                : 'من إسكندرية لخشبة المسرح والشاشة الكبيرة.. أكتر من ٣٥ سنة فن بين السينما والدراما والمسرح.'}
            </p>

            <p className="font-display mt-4 max-w-xl text-lg font-semibold leading-relaxed text-[#FFE3AA] sm:text-xl">
              {isEn
                ? '“Art is not a mask we hide behind — it is a mirror where we face our own truth.”'
                : '«الفن مش قناع بنهرب بيه، الفن مراية بنشوف فيها حقيقتنا.»'}
            </p>

            {/* Animated Count-Up Impact Numbers in Alexandria Display Font */}
            <div className="mt-7 grid max-w-xl grid-cols-2 gap-4 border-y border-white/15 py-5 sm:grid-cols-4">
              <div>
                <p className="text-3xl text-[#F2C36B] sm:text-[2.15rem]">
                  <AnimatedCounter target={135} prefix="+" duration={1550} />
                </p>
                <p className="mt-1 text-xs font-semibold text-[#C6DFE0]">
                  {isEn ? 'Artistic Works' : 'عمل فني'}
                </p>
              </div>
              <div>
                <p className="text-3xl text-[#6CE0D4] sm:text-[2.15rem]">
                  <AnimatedCounter target={10} prefix="+" duration={1200} />
                </p>
                <p className="mt-1 text-xs font-semibold text-[#C6DFE0]">
                  {isEn ? 'Stage Plays' : 'مسرحيات'}
                </p>
              </div>
              <div>
                <p className="text-3xl text-[#FFA394] sm:text-[2.15rem]">
                  <AnimatedCounter target={9} duration={1100} />
                </p>
                <p className="mt-1 text-xs font-semibold text-[#C6DFE0]">
                  {isEn ? 'Books & Poetry' : 'كتب ودواوين'}
                </p>
              </div>
              <div>
                <p className="text-3xl text-[#F2C36B] sm:text-[2.15rem]">
                  <AnimatedCounter target={15} prefix="+" duration={1350} />
                </p>
                <p className="mt-1 text-xs font-semibold text-[#C6DFE0]">
                  {isEn ? 'Awards & Honors' : 'جائزة وتكريم'}
                </p>
              </div>
            </div>

            {/* Expressive Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onExtend('works')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#D9533F] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#BF3E2B]"
              >
                <Clapperboard className="h-4 w-4" />
                <span>{isEn ? 'Explore All Works' : 'شوف كل أعماله'}</span>
                {isEn ? (
                  <ArrowRight className="h-4 w-4" />
                ) : (
                  <ArrowLeft className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('biography')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#E8A84C] px-5 py-2.5 text-sm font-bold text-[#092127] shadow-md transition-colors hover:bg-[#D99535]"
              >
                <UserRound className="h-4 w-4" />
                <span>{isEn ? 'Biography' : 'سيرته الذاتية'}</span>
              </button>

              <button
                type="button"
                onClick={() => onScrollTo('talents')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/18"
              >
                <Sparkles className="h-4 w-4 text-[#F2C36B]" />
                <span>{isEn ? 'Submit Talent' : 'قدّم موهبتك'}</span>
              </button>
            </div>

            {/* Mobile-only social icons (desktop has frozen right vertical social rail) */}
            <div className="mt-6 md:hidden">
              <SocialBar size="md" />
            </div>

            <button
              type="button"
              onClick={() => onScrollTo('literature')}
              className="mt-5 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#C6DFE0] transition-colors hover:text-[#F2C36B]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#F2C36B]" />
              <span>
                {isEn
                  ? 'Or explore books, poetry, awards & workshops below'
                  : 'أو اتصفح الكتب والدواوين والجوائز وورش التمثيل لتحت'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
