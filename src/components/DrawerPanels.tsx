import {ChangeEvent, FormEvent, useMemo, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clapperboard,
  Copy,
  Feather,
  Film,
  Info,
  Loader2,
  Lock,
  MapPin,
  Mic,
  Newspaper,
  Paperclip,
  Radio,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Theater,
  Trophy,
  Tv,
  User,
  Volume2,
} from 'lucide-react';
import {DETAILED_AWARDS} from '../data/awards';
import {LITERARY_WORKS} from '../data/literary';
import {LATEST_EVENTS} from '../data/socials';
import {EGYPTIAN_GOVERNORATES} from '../data/workshops';
import {ARTISTIC_WORKS} from '../data/works';
import {useLanguage} from '../i18n/LanguageContext';
import {
  AWARD_CATEGORY_EN,
  GOVERNORATES_EN,
  INTERVIEW_TYPE_EN,
  LITERARY_GENRE_EN,
  TALENT_CATEGORY_EN,
  WORK_CATEGORY_EN,
  localizeBook,
  localizeEvent,
  localizeWork,
} from '../i18n/enData';
import {
  ArtisticWork,
  AwardCategory,
  InterviewRequest,
  InterviewRequestType,
  LiteraryGenre,
  TalentCategory,
  TalentSubmissionReceipt,
  WorkCategory,
  WorkshopApplication,
} from '../types';
import {
  isValidEmail,
  isValidHttpsUrl,
  submitInterviewForm,
  submitTalentForm,
  validateAttachmentFile,
} from '../services/formSubmission';
import AwardFlipCard from './AwardFlipCard';
import ResilientImage from './ResilientImage';
import SocialBar from './SocialBar';
import WikiPosterImage, {BookCoverCard} from './WikiPosterImage';

/* =========================================================
   1. WORKS PANEL — Full Poster Wall + Top Spotlight Inspector
   ========================================================= */
export function WorksPanel({
  initialWorkId,
}: {
  initialWorkId?: string | null;
}) {
  const {isEn} = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'الكل' | WorkCategory>('الكل');
  const [director, setDirector] = useState('الكل');
  const [selectedId, setSelectedId] = useState<string>(
    initialWorkId || ARTISTIC_WORKS[0].id,
  );
  const spotlightRef = useRef<HTMLDivElement>(null);

  const handleSelectWork = (workId: string) => {
    setSelectedId(workId);
    requestAnimationFrame(() => {
      spotlightRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const localizedWorks = useMemo(
    () =>
      ARTISTIC_WORKS.map((raw) => ({
        raw,
        display: localizeWork(raw, isEn),
      })),
    [isEn],
  );

  const directors = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of localizedWorks) {
      if (!map.has(item.raw.director)) {
        map.set(item.raw.director, item.display.director);
      }
    }
    return Array.from(map.entries()).sort((a, b) =>
      a[1].localeCompare(b[1], isEn ? 'en' : 'ar'),
    );
  }, [localizedWorks, isEn]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return localizedWorks
      .filter(({raw, display}) => {
        if (category !== 'الكل' && raw.type !== category) return false;
        if (director !== 'الكل' && raw.director !== director) return false;
        if (!q) return true;
        return (
          raw.title.toLowerCase().includes(q) ||
          display.title.toLowerCase().includes(q) ||
          raw.character.toLowerCase().includes(q) ||
          display.character.toLowerCase().includes(q) ||
          raw.director.toLowerCase().includes(q) ||
          display.director.toLowerCase().includes(q) ||
          String(raw.year).includes(q)
        );
      })
      .sort((a, b) => b.raw.year - a.raw.year);
  }, [localizedWorks, search, category, director]);

  const activeWork: ArtisticWork | null =
    filtered.find((w) => w.raw.id === selectedId)?.display ||
    filtered[0]?.display ||
    null;

  const catMeta: Record<
    'الكل' | WorkCategory,
    {icon: typeof Film; color: string}
  > = {
    الكل: {icon: Clapperboard, color: 'text-[#D98A0C]'},
    سينما: {icon: Film, color: 'text-[#D6384B]'},
    'دراما تلفزيونية': {icon: Tv, color: 'text-[#0E8A8A]'},
    مسرح: {icon: Theater, color: 'text-[#7C3AED]'},
    إذاعة: {icon: Radio, color: 'text-[#D9533F]'},
    دبلجة: {icon: Volume2, color: 'text-[#C86420]'},
  };

  return (
    <div className="space-y-6">
      {/* Compact Icon Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          ['الكل', 'سينما', 'دراما تلفزيونية', 'مسرح', 'إذاعة', 'دبلجة'] as const
        ).map((cat) => {
          const {icon: Icon, color} = catMeta[cat];
          const active = category === cat;
          const label = isEn
            ? WORK_CATEGORY_EN[cat]
            : cat === 'دراما تلفزيونية'
              ? 'دراما'
              : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? 'bg-[#0E8A8A] text-white shadow-sm'
                  : 'border border-[#E8DCCB] bg-white text-[#4B5568] hover:border-[#0E8A8A] hover:text-[#192434]'
              }`}
            >
              <Icon className={`h-3.5 w-3.5 ${active ? 'text-white' : color}`} />
              <span>{label}</span>
            </button>
          );
        })}

        <div className="relative min-w-[170px] flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0E8A8A]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isEn
                ? 'Search by title, role, director, or year...'
                : 'ابحث باسم العمل أو الشخصية أو السنة...'
            }
            className="warm-input h-10 w-full rounded-xl ps-9 pe-3 text-xs"
          />
        </div>

        <div className="relative min-w-[160px]">
          <SlidersHorizontal className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#D98A0C]" />
          <select
            aria-label={isEn ? 'Director' : 'المخرج'}
            value={director}
            onChange={(e) => setDirector(e.target.value)}
            className="warm-input h-10 w-full rounded-xl ps-8 pe-2 text-xs font-semibold"
          >
            <option value="الكل">
              {isEn ? 'All Directors' : 'كل المخرجين'}
            </option>
            {directors.map(([rawDir, displayDir]) => (
              <option key={rawDir} value={rawDir}>
                {displayDir}
              </option>
            ))}
          </select>
        </div>

        {(search || category !== 'الكل' || director !== 'الكل') && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('الكل');
              setDirector('الكل');
            }}
            aria-label={isEn ? 'Reset filters' : 'إعادة ضبط'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DCCB] bg-white text-[#D6384B] hover:border-[#D6384B]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Selected Work Spotlight (Smooth Slide Target — TOP) */}
      <div ref={spotlightRef} className="scroll-mt-28">
        {activeWork && (
          <motion.div
            key={activeWork.id}
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut'}}
            className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E8DCCB] bg-white p-5 shadow-md sm:grid-cols-12"
          >
            <div className="sm:col-span-3">
              <div className="aspect-[2/3] overflow-hidden rounded-xl border border-[#E8DCCB] shadow-md">
                <WikiPosterImage
                  key={activeWork.id}
                  posterUrl={activeWork.posterUrl}
                  fallbackSrc={activeWork.featuredImage}
                  alt={activeWork.title}
                  title={activeWork.title}
                  subtitle={String(activeWork.year)}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between sm:col-span-9">
              <div>
                <p className="text-xs font-bold text-[#0E8A8A]">
                  {isEn ? WORK_CATEGORY_EN[activeWork.type] : activeWork.type} ·{' '}
                  <span className="tabular-nums text-[#D98A0C]">
                    {activeWork.year}
                  </span>
                </p>

                <h3 className="font-literary mt-1 text-3xl font-bold text-[#192434]">
                  {activeWork.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-y border-[#EFE6D8] py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#192434]">
                    <User className="h-4 w-4 text-[#D6384B]" />
                    <span>{activeWork.character}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#5C677A]">
                    <Clapperboard className="h-4 w-4 text-[#0E8A8A]" />
                    <span>{activeWork.director}</span>
                  </span>
                  {activeWork.notableAward && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#B97208]">
                      <Award className="h-4 w-4 shrink-0 text-[#D98A0C]" />
                      <span className="line-clamp-1">
                        {activeWork.notableAward}
                      </span>
                    </span>
                  )}
                </div>

                {activeWork.iconicQuote && (
                  <p className="font-literary mt-3 text-xl text-[#D6384B]">
                    {activeWork.iconicQuote}
                  </p>
                )}

                <p className="mt-3 text-xs leading-6 text-[#2C384B] sm:text-sm">
                  {activeWork.psychologicalAnalysis}
                </p>
                <p className="mt-2 text-xs leading-6 text-[#5C677A]">
                  {activeWork.synopsis}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Visual Poster Wall (BOTTOM) */}
      <div>
        <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#5C677A]">
          <span>
            {isEn
              ? `All Posters & Works (${filtered.length})`
              : `كل البوسترات والأعمال (${filtered.length})`}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 md:grid-cols-6">
          {filtered.map(({raw, display}) => {
            const isSelected = activeWork?.id === raw.id;
            return (
              <button
                key={raw.id}
                type="button"
                onClick={() => handleSelectWork(raw.id)}
                className={`group relative aspect-[2/3] overflow-hidden rounded-xl border text-start shadow-sm transition-transform duration-150 hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[#0E8A8A] ring-2 ring-[#0E8A8A]'
                    : 'border-[#E8DCCB] hover:border-[#D98A0C]'
                }`}
              >
                <WikiPosterImage
                  posterUrl={display.posterUrl}
                  fallbackSrc={display.featuredImage}
                  alt={display.title}
                  title={display.title}
                  subtitle={String(display.year)}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111927]/90 via-[#111927]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-2.5">
                  <p className="font-literary truncate text-sm font-bold text-white">
                    {display.title}
                  </p>
                  <p className="truncate text-[10px] font-semibold text-[#FFE08A] tabular-nums">
                    {display.year} · {display.character}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   2. AWARDS PANEL — 3D Interactive Trophy Flip Cards Archive
   ========================================================= */
export function AwardsPanel() {
  const {isEn} = useLanguage();
  const [cat, setCat] = useState<'الكل' | AwardCategory>('الكل');

  const filtered =
    cat === 'الكل'
      ? DETAILED_AWARDS
      : DETAILED_AWARDS.filter((a) => a.category === cat);

  return (
    <div className="space-y-6">
      {/* Category Filter (No hover/click instruction text) */}
      <div className="flex flex-wrap gap-2">
        {(
          ['الكل', 'سينما', 'دراما', 'مسرح وأدب', 'تكريم المسيرة'] as const
        ).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              cat === c
                ? 'bg-[#0F4C5C] text-white shadow-sm'
                : 'border border-[#D9CBB7] bg-white/90 text-[#3F5359] hover:border-[#0F4C5C]'
            }`}
          >
            {isEn ? AWARD_CATEGORY_EN[c] : c}
          </button>
        ))}
      </div>

      {/* 3D Flip Trophy Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((award) => (
          <AwardFlipCard key={award.id} award={award} size="md" />
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   3. EVENTS PANEL — Sequential Chronological Festivals Feed
   ========================================================= */
export function EventsPanel() {
  const {isEn} = useLanguage();
  const events = LATEST_EVENTS.map((ev) => localizeEvent(ev, isEn));

  return (
    <div className="space-y-7">
      {events.map((ev, index) => (
        <article
          key={ev.id}
          className="overflow-hidden rounded-3xl border border-[#E2D5C1] bg-white shadow-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Real Candid Festival Press Photo */}
            <div className="relative min-h-[260px] overflow-hidden lg:col-span-5 lg:min-h-[340px]">
              <ResilientImage
                src={ev.image}
                alt={ev.festivalName}
                fallbackTitle={ev.festivalName}
                className="h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1E24]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#092127]/85 px-3 py-1 text-xs font-bold text-[#F2C36B] backdrop-blur-sm">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{ev.date}</span>
                </span>
                <span className="tabular-nums text-xs font-extrabold text-white/80">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Structured Chronological Festival Details */}
            <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
              <div>
                <p className="text-xs font-bold text-[#0E8A8A]">{ev.edition}</p>
                <h3 className="font-literary mt-1 text-2xl font-bold text-[#14272D] sm:text-3xl">
                  {ev.festivalName}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#EFE6D8] py-3 text-xs font-semibold text-[#4B5568]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#D6384B]" />
                    <span>{ev.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-[#D98A0C]" />
                    <span>{ev.date}</span>
                  </span>
                </div>

                <p className="mt-4 text-xs leading-7 text-[#344252] sm:text-sm">
                  {ev.summary}
                </p>

                <blockquote className="font-literary mt-4 rounded-2xl border border-[#E8DCCB] bg-[#FAF5EC] p-4 text-base leading-relaxed text-[#B92E3F] sm:text-lg">
                  {ev.highlightQuote}
                </blockquote>
              </div>
            </div>
          </div>
        </article>
      ))}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2D5C1] bg-white/90 p-5">
        <p className="text-xs font-bold text-[#14272D]">
          {isEn
            ? 'Follow official accounts for upcoming festival appearances'
            : 'تابع الحسابات الرسمية لأحدث صور وحضور المهرجانات'}
        </p>
        <SocialBar />
      </div>
    </div>
  );
}

/* =========================================================
   4. LITERATURE PANEL — Book Details ON TOP + Book Shelf BELOW
   ========================================================= */
export function LiteraturePanel({
  initialBookId,
}: {
  initialBookId?: string | null;
}) {
  const {isEn} = useLanguage();
  const [genre, setGenre] = useState<'الكل' | LiteraryGenre>('الكل');
  const [selectedId, setSelectedId] = useState(
    initialBookId || LITERARY_WORKS[0].id,
  );

  const books = useMemo(() => {
    const filtered =
      genre === 'الكل'
        ? LITERARY_WORKS
        : LITERARY_WORKS.filter((b) => b.genre === genre);
    return filtered.map((b) => localizeBook(b, isEn));
  }, [genre, isEn]);

  const active = books.find((b) => b.id === selectedId) || books[0];
  const bookSpotlightRef = useRef<HTMLDivElement>(null);

  const handleSelectBook = (bookId: string) => {
    setSelectedId(bookId);
    requestAnimationFrame(() => {
      bookSpotlightRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  return (
    <div className="space-y-6">
      {/* Genre Filter Strip */}
      <div className="flex flex-wrap gap-2">
        {(['الكل', 'شعر', 'نص مسرحي', 'قصص قصيرة', 'مسرح'] as const).map(
          (g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenre(g)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                genre === g
                  ? 'bg-[#0E8A8A] text-white shadow-sm'
                  : 'border border-[#E8DCCB] bg-white text-[#5C677A] hover:border-[#0E8A8A] hover:text-[#192434]'
              }`}
            >
              {isEn ? LITERARY_GENRE_EN[g] : g}
            </button>
          ),
        )}
      </div>

      {/* Selected Book Spotlight + Excerpt (TOP — Mirroring WorksPanel) */}
      <div ref={bookSpotlightRef} className="scroll-mt-28">
        {active && (
          <motion.div
            key={active.id}
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.3, ease: 'easeOut'}}
            className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E8DCCB] bg-white p-5 shadow-md sm:grid-cols-12"
          >
            <div className="sm:col-span-4 lg:col-span-3">
              <div className="aspect-[3/4] overflow-hidden rounded-xl border border-[#E8DCCB] shadow-md">
                <BookCoverCard book={active} className="h-full w-full" />
              </div>
            </div>

            <div className="sm:col-span-8 lg:col-span-9">
              <div className="border-b border-[#EFE6D8] pb-3">
                <h3 className="font-literary text-2xl font-bold text-[#192434] sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5C677A]">
                  <span className="text-[#0E8A8A]">
                    {isEn ? LITERARY_GENRE_EN[active.genre] : active.genre}
                  </span>{' '}
                  ·{' '}
                  <span className="tabular-nums text-[#D98A0C]">
                    {active.year}
                  </span>{' '}
                  · {active.publisher} · {active.pages}{' '}
                  {isEn ? 'pages' : 'صفحة'}
                </p>
                <p className="mt-2.5 text-xs leading-6 text-[#4B5568] sm:text-sm">
                  {active.synopsis}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#D6384B]">
                <Feather className="h-4 w-4" />
                <span>{active.excerptTitle}</span>
              </div>

              <div className="font-literary mt-3 space-y-1.5 text-xl leading-[2] text-[#192434] sm:text-2xl">
                {active.excerptLines.map((line, i) =>
                  line === '' ? (
                    <div key={i} className="h-2" />
                  ) : (
                    <p key={i}>{line}</p>
                  ),
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Book Covers Shelf (BOTTOM — Click to slide up to details) */}
      <div>
        <div className="mb-3 flex items-center justify-between text-xs font-bold text-[#5C677A]">
          <span>
            {isEn
              ? `All Books & Collections (${books.length})`
              : `كل الكتب والدواوين (${books.length})`}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
          {books.map((book) => {
            const isSelected = active?.id === book.id;
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => handleSelectBook(book.id)}
                className={`relative aspect-[3/4] overflow-hidden rounded-xl border transition-transform hover:-translate-y-1 ${
                  isSelected
                    ? 'border-[#0E8A8A] ring-2 ring-[#0E8A8A]'
                    : 'border-[#E8DCCB] hover:border-[#D98A0C]'
                }`}
              >
                <BookCoverCard book={book} compact className="h-full w-full" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   5. WORKSHOPS PANEL — Minimal "قريباً ...." / "Coming Soon ...."
   ========================================================= */
export function WorkshopsPanel(_props: {
  initialWorkshopId?: string | null;
  applications: WorkshopApplication[];
  onAddApplication: (app: WorkshopApplication) => void;
}) {
  const {isEn} = useLanguage();
  return (
    <div className="flex min-h-[340px] items-center justify-center rounded-3xl border border-[#E8A84C]/35 bg-gradient-to-br from-[#0D3840] via-[#134A4D] to-[#233033] px-6 py-16 text-center shadow-md">
      <p className="font-signature-ar text-5xl font-bold tracking-wide text-[#F2C36B] drop-shadow-[0_6px_26px_rgba(232,168,76,0.3)] sm:text-7xl lg:text-8xl">
        {isEn ? 'Coming Soon ....' : 'قريباً ....'}
      </p>
    </div>
  );
}

/* =========================================================
   6. TALENTS PANEL — 100% Private Submission Only
   ========================================================= */
export function TalentsPanel({
  onSubmitTalent,
}: {
  onSubmitTalent: (submission: TalentSubmissionReceipt) => void;
}) {
  const {isEn} = useLanguage();
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<'ذكر' | 'أنثى'>('ذكر');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('القاهرة');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState<TalentCategory>('تمثيل');
  const [bio, setBio] = useState('');
  const [auditionLink, setAuditionLink] = useState('');
  const [attachmentFile, setAttachmentFile] = useState<File | null>(null);
  const [attachmentName, setAttachmentName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<TalentSubmissionReceipt | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setAttachmentFile(null);
      setAttachmentName('');
      return;
    }
    const validationError = validateAttachmentFile(file, isEn);
    if (validationError) {
      setError(validationError);
      setAttachmentFile(null);
      setAttachmentName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setError('');
    setAttachmentFile(file);
    setAttachmentName(file.name);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Silent honeypot trap for automated spam bots
    if (honeypot.trim() !== '') {
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < 10_000) {
      setError(
        isEn
          ? 'Please wait a few seconds before submitting another application.'
          : 'يرجى الانتظار بضع ثوانٍ قبل إرسال طلب آخر.',
      );
      return;
    }

    const numAge = Number(age);
    if (
      !fullName.trim() ||
      !Number.isFinite(numAge) ||
      numAge < 14 ||
      numAge > 75 ||
      !contact.trim() ||
      !bio.trim() ||
      !isValidHttpsUrl(auditionLink)
    ) {
      setError(
        isEn
          ? 'Please complete all required fields, enter a valid age (14–75), and provide a valid video URL starting with https://'
          : 'يرجى استكمال جميع الحقول المطلوبة وإدخال عمر صحيح (14–75) ورابط فيديو صحيح يبدأ بـ https://',
      );
      return;
    }

    const submission: TalentSubmissionReceipt = {
      id: `talent-${now}`,
      referenceCode: `TL-${new Date().getFullYear()}-${Math.floor(
        10000 + Math.random() * 90000,
      )}`,
      fullName: fullName.trim(),
      gender,
      age: numAge,
      city,
      contact: contact.trim(),
      category,
      bio: bio.trim(),
      auditionLink: auditionLink.trim(),
      attachmentName: attachmentName || undefined,
      submittedAt: new Date().toLocaleDateString(isEn ? 'en-US' : 'ar-EG'),
    };

    setError('');
    setIsSubmitting(true);
    const result = await submitTalentForm(submission, attachmentFile, isEn);
    setIsSubmitting(false);

    if (!result.ok) {
      setError(
        result.errorMessage ||
          (isEn
            ? 'Failed to send your submission. Please try again.'
            : 'تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.'),
      );
      return;
    }

    setLastSubmittedAt(Date.now());
    onSubmitTalent(submission);
    setReceipt(submission);
    setFullName('');
    setAge('');
    setContact('');
    setBio('');
    setAuditionLink('');
    setAttachmentFile(null);
    setAttachmentName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setError('');
  };

  const copyRef = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (receipt) {
    return (
      <div className="rounded-2xl border border-[#0E8A8A]/35 bg-white p-6 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-11 w-11 text-[#0E8A8A]" />
        <h3 className="font-literary mt-2 text-2xl font-bold text-[#192434]">
          {isEn
            ? 'Your Talent Submission Was Received Privately'
            : 'تم إرسال موهبتك بنجاح وسرية تامة'}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-[#5C677A]">
          {isEn
            ? 'Your details and audition link have been logged exclusively for the artistic committee. Your submission is never visible to any other visitor.'
            : 'تم تسجيل بياناتك وفيديو الأداء في سجل اللجنة الفنية المغلق. لا يظهر طلبك لأي مستخدم آخر على الموقع، وسيتواصل معك فريق الاختيار في حال الترشيح لتجربة الأداء.'}
        </p>

        <div className="mx-auto mt-4 flex max-w-xs items-center justify-between rounded-xl border border-[#E8DCCB] bg-[#FFFBF4] px-4 py-2.5">
          <span className="tabular-nums font-bold text-[#0E8A8A]">
            {receipt.referenceCode}
          </span>
          <button
            type="button"
            onClick={() => copyRef(receipt.referenceCode)}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#192434]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#0E8A8A]" />
            ) : (
              <Copy className="h-4 w-4 text-[#5C677A]" />
            )}
            <span>
              {copied
                ? isEn
                  ? 'Copied'
                  : 'تم النسخ'
                : isEn
                  ? 'Copy ID'
                  : 'نسخ الرقم'}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="mt-5 rounded-xl bg-[#D6384B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#BC2A3C]"
        >
          {isEn ? 'Submit Another Application' : 'تقديم طلب موهبة جديد'}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#E8DCCB] bg-white p-5 shadow-sm sm:p-6"
    >
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-[#D6384B]/10 px-3 py-2 text-xs font-semibold text-[#D6384B]"
        >
          {error}
        </p>
      )}

      {/* Hidden anti-spam honeypot */}
      <input
        type="text"
        name="_honey"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
        <input
          type="text"
          required
          maxLength={120}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder={isEn ? 'Full Name *' : 'الاسم الكامل *'}
          className="warm-input h-10 rounded-xl px-3 text-xs sm:col-span-6"
        />
        <input
          type="number"
          required
          min={14}
          max={75}
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder={isEn ? 'Age *' : 'العمر *'}
          className="warm-input h-10 rounded-xl px-3 text-xs tabular-nums sm:col-span-2"
        />
        <div
          role="group"
          aria-label={isEn ? 'Gender' : 'النوع'}
          className="grid grid-cols-2 gap-1.5 sm:col-span-4"
        >
          {(['ذكر', 'أنثى'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGender(g)}
              className={`h-10 rounded-xl border text-xs font-bold transition-colors ${
                gender === g
                  ? 'border-[#0F4C5C] bg-[#0F4C5C] text-white'
                  : 'border-[#D9CBB7] bg-[#FAF5EC] text-[#4B6068] hover:border-[#0F4C5C]'
              }`}
            >
              {isEn ? (g === 'ذكر' ? 'Male' : 'Female') : g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="warm-input h-10 w-full rounded-xl px-3 text-xs"
        >
          {EGYPTIAN_GOVERNORATES.map((g) => (
            <option key={g} value={g}>
              {isEn ? GOVERNORATES_EN[g] || g : g}
            </option>
          ))}
        </select>
        <input
          type="text"
          required
          maxLength={120}
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={
            isEn
              ? 'Phone / WhatsApp or Email *'
              : 'رقم الهاتف / واتساب أو البريد الإلكتروني *'
          }
          className="warm-input h-10 w-full rounded-xl px-3 text-xs"
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(['تمثيل', 'كتابة سيناريو', 'إخراج'] as TalentCategory[]).map(
          (cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`h-10 rounded-xl border text-xs font-bold transition-colors ${
                category === cat
                  ? 'border-[#0E8A8A] bg-[#0E8A8A] text-white'
                  : 'border-[#E8DCCB] bg-[#FFFBF4] text-[#5C677A] hover:border-[#0E8A8A]'
              }`}
            >
              {isEn ? TALENT_CATEGORY_EN[cat] : cat}
            </button>
          ),
        )}
      </div>

      <textarea
        rows={3}
        required
        maxLength={2000}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder={
          isEn
            ? 'Short artistic bio and previous experience *'
            : 'نبذة فنية مختصرة عن موهبتك وتجاربك السابقة *'
        }
        className="warm-input w-full rounded-xl p-3 text-xs"
      />

      <div>
        <input
          type="url"
          required
          maxLength={500}
          value={auditionLink}
          onChange={(e) => setAuditionLink(e.target.value)}
          placeholder={
            isEn
              ? 'Audition Video Link (Google Drive or YouTube) *'
              : 'رابط فيديو تجربة الأداء (Google Drive أو YouTube) *'
          }
          className="warm-input h-10 w-full rounded-xl px-3 text-xs"
        />
        <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-[#5C677A]">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0E8A8A]" />
          <span>
            {isEn ? (
              <>
                For Google Drive links: please set sharing to{' '}
                <strong className="text-[#192434]">
                  Anyone with the link can view
                </strong>
              </>
            ) : (
              <>
                لروابط Google Drive: تأكد من تفعيل صلاحية{' '}
                <strong className="text-[#192434]">
                  Anyone with the link can view
                </strong>
              </>
            )}
          </span>
        </p>
      </div>

      <label className="flex h-10 cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#D3C3AA] bg-[#FFFBF4] px-3 text-xs text-[#5C677A] hover:border-[#0E8A8A]">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Paperclip className="h-3.5 w-3.5 text-[#0E8A8A]" />
          {attachmentName ||
            (isEn
              ? 'Attach CV or Headshot (Optional, max 5 MB)'
              : 'إرفاق السيرة الذاتية أو صورة شخصية (اختياري، بحد أقصى 5 ميجابايت)')}
        </span>
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFile}
          accept=".pdf,.doc,.docx,image/jpeg,image/png,image/webp"
          className="sr-only"
        />
      </label>

      <div className="flex items-center justify-between gap-3 pt-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5C677A]">
          <Lock className="h-3.5 w-3.5 text-[#0E8A8A]" />
          <span>
            {isEn
              ? 'Your details remain strictly confidential'
              : 'بياناتك سرية ولا تظهر لأي زائر آخر'}
          </span>
        </span>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D6384B] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#BC2A3C] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {isSubmitting
              ? isEn
                ? 'Sending...'
                : 'جاري الإرسال...'
              : isEn
                ? 'Submit Talent'
                : 'إرسال الموهبة'}
          </span>
        </button>
      </div>
    </form>
  );
}

/* =========================================================
   7. INTERVIEW PANEL — Icon Type Picker + Colored Socials
   ========================================================= */
export function InterviewPanel({
  requests,
  onAddRequest,
}: {
  requests: InterviewRequest[];
  onAddRequest: (r: InterviewRequest) => void;
}) {
  const {isEn} = useLanguage();
  const [requestType, setRequestType] =
    useState<InterviewRequestType>('لقاء تلفزيوني');
  const [organization, setOrganization] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [proposedDate, setProposedDate] = useState('');
  const [topics, setTopics] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);
  const [error, setError] = useState('');
  const [latest, setLatest] = useState<InterviewRequest | null>(null);
  const [copied, setCopied] = useState(false);

  const typeOptions: {
    label: InterviewRequestType;
    icon: typeof Mic;
    color: string;
  }[] = [
    {label: 'لقاء تلفزيوني', icon: Tv, color: 'text-[#0E8A8A]'},
    {label: 'بودكاست', icon: Mic, color: 'text-[#D6384B]'},
    {label: 'حوار صحفي', icon: Newspaper, color: 'text-[#D98A0C]'},
    {label: 'دعوة مهرجان أو ندوة', icon: Trophy, color: 'text-[#7C3AED]'},
    {label: 'عرض عمل فني', icon: Film, color: 'text-[#EA580C]'},
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (honeypot.trim() !== '') {
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedAt < 10_000) {
      setError(
        isEn
          ? 'Please wait a few seconds before submitting another request.'
          : 'يرجى الانتظار بضع ثوانٍ قبل إرسال طلب آخر.',
      );
      return;
    }

    if (
      !organization.trim() ||
      !contactPerson.trim() ||
      !isValidEmail(email)
    ) {
      setError(
        isEn
          ? 'Please fill in the organization, coordinator name, and a valid email address.'
          : 'يرجى إدخال اسم الجهة واسم المسؤول وبريد إلكتروني صحيح.',
      );
      return;
    }

    const req: InterviewRequest = {
      id: `req-${now}`,
      trackingNumber: `KS-${new Date().getFullYear()}-${Math.floor(
        10000 + Math.random() * 90000,
      )}`,
      requestType,
      organization: organization.trim(),
      contactPerson: contactPerson.trim(),
      email: email.trim(),
      phone: phone.trim(),
      proposedDate,
      topics: topics.trim(),
      submittedAt: new Date().toLocaleDateString(isEn ? 'en-US' : 'ar-EG'),
    };

    setError('');
    setIsSubmitting(true);
    const result = await submitInterviewForm(req, isEn);
    setIsSubmitting(false);

    if (!result.ok) {
      setError(
        result.errorMessage ||
          (isEn
            ? 'Failed to send your request. Please try again.'
            : 'تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.'),
      );
      return;
    }

    setLastSubmittedAt(Date.now());
    onAddRequest(req);
    setLatest(req);
    setOrganization('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setProposedDate('');
    setTopics('');
    setError('');
  };

  const copyTracking = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {latest ? (
        <div className="rounded-2xl border border-[#0E8A8A]/35 bg-white p-6 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-10 w-10 text-[#0E8A8A]" />
          <p className="font-literary mt-2 text-2xl font-bold text-[#192434]">
            {isEn
              ? 'Request Registered Successfully'
              : 'تم تسجيل الطلب بنجاح'}
          </p>
          <div className="mx-auto mt-4 flex max-w-xs items-center justify-between rounded-xl border border-[#E8DCCB] bg-[#FFFBF4] px-4 py-2.5">
            <span className="tabular-nums font-bold text-[#0E8A8A]">
              {latest.trackingNumber}
            </span>
            <button
              type="button"
              onClick={() => copyTracking(latest.trackingNumber)}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#192434]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#0E8A8A]" />
              ) : (
                <Copy className="h-4 w-4 text-[#5C677A]" />
              )}
              <span>
                {copied
                  ? isEn
                    ? 'Done'
                    : 'تم'
                  : isEn
                    ? 'Copy'
                    : 'نسخ'}
              </span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => setLatest(null)}
            className="mt-4 rounded-xl bg-[#D6384B] px-5 py-2 text-xs font-bold text-white"
          >
            {isEn ? 'New Request' : 'طلب جديد'}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#E8DCCB] bg-white p-5 shadow-sm"
        >
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-[#D6384B]/10 px-3 py-2 text-xs font-semibold text-[#D6384B]"
            >
              {error}
            </p>
          )}

          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {typeOptions.map(({label, icon: Icon, color}) => {
              const active = requestType === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setRequestType(label)}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-[#0E8A8A] bg-[#0E8A8A] text-white shadow-sm'
                      : 'border-[#E8DCCB] bg-[#FFFBF4] text-[#4B5568] hover:border-[#0E8A8A]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${active ? 'text-white' : color}`}
                  />
                  <span className="truncate">
                    {isEn ? INTERVIEW_TYPE_EN[label] : label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              required
              maxLength={150}
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder={
                isEn
                  ? 'Media Outlet or Production Company *'
                  : 'الجهة الإعلامية أو شركة الإنتاج *'
              }
              className="warm-input h-10 rounded-xl px-3 text-xs"
            />
            <input
              type="text"
              required
              maxLength={120}
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder={
                isEn ? 'Contact / Coordinator Name *' : 'اسم المسؤول / المنسق *'
              }
              className="warm-input h-10 rounded-xl px-3 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={isEn ? 'Email Address *' : 'البريد الإلكتروني *'}
              className="warm-input h-10 rounded-xl px-3 text-xs"
            />
            <input
              type="tel"
              maxLength={40}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={isEn ? 'Phone Number' : 'رقم الهاتف'}
              className="warm-input h-10 rounded-xl px-3 text-xs tabular-nums"
            />
            <input
              type="date"
              value={proposedDate}
              onChange={(e) => setProposedDate(e.target.value)}
              aria-label={isEn ? 'Proposed Date' : 'التاريخ المقترح'}
              className="warm-input h-10 rounded-xl px-3 text-xs tabular-nums"
            />
          </div>

          <textarea
            rows={2}
            maxLength={2000}
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder={
              isEn
                ? 'Brief overview of interview topics or invitation details'
                : 'محاور اللقاء أو تفاصيل الدعوة باختصار'
            }
            className="warm-input w-full rounded-xl p-3 text-xs"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D6384B] py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#BC2A3C] disabled:cursor-not-allowed disabled:opacity-65"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {isSubmitting
                ? isEn
                  ? 'Sending Request...'
                  : 'جاري إرسال الطلب...'
                : isEn
                  ? 'Submit Request & Generate Tracking ID'
                  : 'إرسال الطلب وإصدار رقم التتبع'}
            </span>
          </button>
        </form>
      )}

      {requests.length > 0 && (
        <div className="border-t border-[#E8DCCB] pt-4">
          <p className="text-xs font-bold text-[#0E8A8A]">
            {isEn
              ? `Your Registered Requests (${requests.length})`
              : `طلباتك المسجلة (${requests.length})`}
          </p>
          <div className="mt-2 space-y-1.5">
            {requests.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between text-xs text-[#5C677A]"
              >
                <span className="truncate font-semibold text-[#192434]">
                  {r.organization} ·{' '}
                  {isEn ? INTERVIEW_TYPE_EN[r.requestType] : r.requestType}
                </span>
                <span className="tabular-nums font-bold text-[#D98A0C]">
                  {r.trackingNumber}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-[#E8DCCB] pt-4">
        <SocialBar />
      </div>
    </div>
  );
}
