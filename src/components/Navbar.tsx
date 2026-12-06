import {useEffect, useState} from 'react';
import {
  BookOpen,
  Camera,
  Clapperboard,
  Globe,
  Home,
  Menu,
  Mic,
  Sparkles,
  Theater,
  Trophy,
  UserRound,
  X,
} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import ArabicSignature from './ArabicSignature';
import {AppSectionId} from './SpotlightHero';

interface NavbarProps {
  activeSection: AppSectionId;
  onNavigate: (section: AppSectionId) => void;
  onScrollToSection: (section: Exclude<AppSectionId, 'home'>) => void;
}

const DESKTOP_LINKS: {
  id: Exclude<AppSectionId, 'home' | 'interview' | 'talents'>;
  ar: string;
  en: string;
  icon: typeof UserRound;
  iconColor: string;
}[] = [
  {
    id: 'biography',
    ar: 'سيرته',
    en: 'Bio',
    icon: UserRound,
    iconColor: 'text-[#F2C36B]',
  },
  {
    id: 'works',
    ar: 'أعماله',
    en: 'Works',
    icon: Clapperboard,
    iconColor: 'text-[#FFA394]',
  },
  {
    id: 'literature',
    ar: 'الكتب',
    en: 'Books',
    icon: BookOpen,
    iconColor: 'text-[#F2C36B]',
  },
  {
    id: 'awards',
    ar: 'الجوائز',
    en: 'Awards',
    icon: Trophy,
    iconColor: 'text-[#F2C36B]',
  },
  {
    id: 'events',
    ar: 'المهرجانات',
    en: 'Festivals',
    icon: Camera,
    iconColor: 'text-[#6CE0D4]',
  },
  {
    id: 'workshops',
    ar: 'الورش',
    en: 'Workshops',
    icon: Theater,
    iconColor: 'text-[#6CE0D4]',
  },
];

const MOBILE_LINKS: {
  id: Exclude<AppSectionId, 'home' | 'interview'>;
  ar: string;
  en: string;
  icon: typeof UserRound;
  iconColor: string;
}[] = [
  ...DESKTOP_LINKS,
  {
    id: 'talents',
    ar: 'قدّم موهبتك',
    en: 'Submit Talent',
    icon: Sparkles,
    iconColor: 'text-[#F2C36B]',
  },
];

export default function Navbar({
  activeSection,
  onNavigate,
  onScrollToSection,
}: NavbarProps) {
  const {isEn, toggleLang} = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visibleHomeSection, setVisibleHomeSection] = useState<string>('hero');

  useEffect(() => {
    if (activeSection !== 'home') return;
    const ids = [
      'hero',
      'biography-section',
      'works-section',
      'literature-section',
      'awards-section',
      'events-section',
      'workshops-section',
      'talents-section',
    ];
    const onScroll = () => {
      const marker = window.scrollY + 180;
      let current = 'hero';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) {
          current = id.replace('-section', '');
        }
      }
      setVisibleHomeSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeSection]);

  const handleItemClick = (id: Exclude<AppSectionId, 'home'>) => {
    setMobileOpen(false);
    if (activeSection === 'home') {
      onScrollToSection(id);
    } else {
      onNavigate(id);
    }
  };

  const handleGoHome = () => {
    setMobileOpen(false);
    onNavigate('home');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const isHighlighted = (id: string) =>
    activeSection === 'home' ? visibleHomeSection === id : activeSection === id;

  return (
    <header className="glass-bar fixed left-1/2 top-2.5 z-40 w-[min(1220px,calc(100%-20px))] -translate-x-1/2 rounded-[16px] text-[#FAF8F4] sm:top-3.5 sm:w-[min(1220px,calc(100%-40px))] sm:rounded-[18px]">
      <div className="flex min-h-[58px] items-center justify-between gap-3 px-3.5 py-1.5 sm:min-h-[66px] sm:px-5 lg:gap-5">
        {/* Zone 1: Signature Wordmark */}
        <button
          type="button"
          onClick={handleGoHome}
          aria-label={isEn ? 'Khaled El Sawy — Home' : 'خالد الصاوي — الرئيسية'}
          className="shrink-0 whitespace-nowrap py-0.5 transition-opacity hover:opacity-90 focus-visible:rounded-md"
        >
          <ArabicSignature size="nav" tone="light" />
        </button>

        {/* Zone 2: Single-Line Centered Navigation Links with Icons */}
        <nav
          aria-label={isEn ? 'Primary Navigation' : 'التنقل الرئيسي'}
          className="hidden items-center justify-center gap-4 lg:flex xl:gap-6"
        >
          {DESKTOP_LINKS.map((item) => {
            const active = isHighlighted(item.id);
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleItemClick(item.id)}
                className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-2.5 text-xs font-semibold transition-colors xl:text-sm ${
                  active
                    ? 'text-white'
                    : 'text-[#D6E7E8]/85 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-[#E8A84C]' : item.iconColor
                  }`}
                />
                <span>{isEn ? item.en : item.ar}</span>
                <span
                  className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#E8A84C] transition-transform duration-150 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch (English / العربية) + Primary Action + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isEn ? 'التبديل إلى اللغة العربية' : 'Switch to English'}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#E8A84C]/40 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#FFE5AA] transition-colors hover:border-[#E8A84C] hover:bg-[#E8A84C] hover:text-[#092127]"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? 'العربية' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={() => handleItemClick('interview')}
            className={`inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold shadow-sm transition-colors sm:px-4 sm:text-xs xl:text-sm ${
              activeSection === 'interview'
                ? 'bg-[#E8A84C] text-[#092127]'
                : 'bg-[#D9533F] text-white hover:bg-[#BF3E2B]'
            }`}
          >
            <Mic className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">
              {isEn ? 'Interview' : 'طلب مقابلة'}
            </span>
            <span className="sm:hidden">{isEn ? 'Press' : 'مقابلة'}</span>
          </button>

          <button
            type="button"
            aria-label={
              mobileOpen
                ? isEn
                  ? 'Close menu'
                  : 'اقفل القائمة'
                : isEn
                  ? 'Open menu'
                  : 'افتح القائمة'
            }
            onClick={() => setMobileOpen((p) => !p)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/15 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/15 px-3.5 py-3 lg:hidden">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <button
              type="button"
              onClick={handleGoHome}
              className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                activeSection === 'home' && visibleHomeSection === 'hero'
                  ? 'border-[#E8A84C]/70 bg-[#E8A84C]/20 text-[#FFE5AA]'
                  : 'border-white/15 bg-white/5 text-[#ECF5F5]'
              }`}
            >
              <Home className="h-3.5 w-3.5 text-[#F2C36B]" />
              <span>{isEn ? 'Home' : 'الرئيسية'}</span>
            </button>
            {MOBILE_LINKS.map((item) => {
              const active = isHighlighted(item.id);
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItemClick(item.id)}
                  className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#E8A84C]/70 bg-[#D9533F]/28 text-white'
                      : 'border-white/15 bg-white/5 text-[#ECF5F5]'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 shrink-0 ${item.iconColor}`} />
                  <span>{isEn ? item.en : item.ar}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
