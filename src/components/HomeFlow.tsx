import {
  ArrowUpLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Camera,
  Film,
  GraduationCap,
  Lock,
  MapPin,
  Mic,
  Quote,
  Sparkles,
  Theater,
  Trophy,
  UserRound,
} from 'lucide-react';
import {GENERATED_ASSETS} from '../data/assets';
import {DETAILED_AWARDS} from '../data/awards';
import {BIOGRAPHY_SUMMARY} from '../data/biography';
import {LITERARY_WORKS} from '../data/literary';
import {LATEST_EVENTS} from '../data/socials';
import {ARTISTIC_WORKS} from '../data/works';
import {useLanguage} from '../i18n/LanguageContext';
import {
  BIOGRAPHY_SUMMARY_EN,
  localizeBook,
  localizeEvent,
  localizeWork,
} from '../i18n/enData';
import {TalentSubmissionReceipt, WorkshopApplication} from '../types';
import ArabicSignature from './ArabicSignature';
import AwardFlipCard from './AwardFlipCard';
import {TalentsPanel} from './DrawerPanels';
import ResilientImage from './ResilientImage';
import SocialBar from './SocialBar';
import SpotlightHero, {AppSectionId} from './SpotlightHero';
import WikiPosterImage, {BookCoverCard} from './WikiPosterImage';

interface HomeFlowProps {
  workshopApplications: WorkshopApplication[];
  onExtend: (
    section: Exclude<AppSectionId, 'home'>,
    itemId?: string,
  ) => void;
  onScrollTo: (section: Exclude<AppSectionId, 'home'>) => void;
  onSubmitTalent: (submission: TalentSubmissionReceipt) => void;
}

function SectionHeader({
  icon: Icon,
  iconColor,
  kicker,
  title,
  extendLabel,
  onExtend,
  tone = 'dark',
}: {
  icon: typeof Film;
  iconColor: string;
  kicker: string;
  title: string;
  extendLabel: string;
  onExtend: () => void;
  tone?: 'dark' | 'light';
}) {
  const {isEn} = useLanguage();
  const isDark = tone === 'dark';

  return (
    <div
      className={`mb-8 flex flex-wrap items-end justify-between gap-4 border-b pb-4 ${
        isDark ? 'border-white/15' : 'border-[#D2BFA2]'
      }`}
    >
      <div>
        <p
          className={`inline-flex items-center gap-1.5 text-xs font-bold ${
            isDark ? 'text-[#F2C36B]' : 'text-[#0F6E75]'
          }`}
        >
          <Icon className={`h-4 w-4 ${iconColor}`} />
          <span>{kicker}</span>
        </p>
        <h2
          className={`font-signature-ar mt-1 text-3xl font-bold sm:text-4xl ${
            isDark ? 'text-white' : 'text-[#14272D]'
          }`}
        >
          {title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onExtend}
        className={`group inline-flex min-h-[42px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
          isDark
            ? 'border border-white/25 bg-white/10 text-white hover:border-[#E8A84C] hover:bg-[#E8A84C] hover:text-[#0B2127]'
            : 'border border-[#CEBCA1] bg-white/85 text-[#14272D] shadow-sm hover:border-[#0F4C5C] hover:bg-[#0F4C5C] hover:text-white'
        }`}
      >
        <span>{extendLabel}</span>
        {isEn ? (
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        ) : (
          <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </button>
    </div>
  );
}

export default function HomeFlow({
  onExtend,
  onScrollTo,
  onSubmitTalent,
}: HomeFlowProps) {
  const {isEn} = useLanguage();
  const bio = isEn ? BIOGRAPHY_SUMMARY_EN : BIOGRAPHY_SUMMARY;
  const marqueeWorks = ARTISTIC_WORKS.slice(0, 26).map((w) =>
    localizeWork(w, isEn),
  );
  const latestTwoAwards = DETAILED_AWARDS.slice(0, 2);
  const latestFestival = localizeEvent(LATEST_EVENTS[0], isEn);
  const localizedBooks = LITERARY_WORKS.map((b) => localizeBook(b, isEn));
  const marqueeBooks = [...localizedBooks, ...localizedBooks];

  return (
    <div className="space-y-0">
      {/* 1. HERO: User Photo Cutout Sticker + Animated Counters */}
      <SpotlightHero onExtend={onExtend} onScrollTo={onScrollTo} />

      {/* 2. BIOGRAPHY SECTION: Who is Khaled El Sawy */}
      <section
        id="biography-section"
        className="band-bio scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <SectionHeader
            icon={UserRound}
            iconColor="text-[#F2C36B]"
            kicker={
              isEn
                ? 'From Alexandria to the Stage & Silver Screen'
                : 'من إسكندرية لخشبة المسرح والشاشة الكبيرة'
            }
            title={isEn ? 'Biography' : 'سيرته الذاتية'}
            extendLabel={
              isEn
                ? 'Read Full Biography & Milestones'
                : 'اقرأ السيرة والمحطات كاملة'
            }
            onExtend={() => onExtend('biography')}
            tone="dark"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Khaled El Sawy transparent portrait sticker */}
            <div className="relative flex items-end justify-center lg:col-span-5">
              <div className="pointer-events-none absolute inset-x-10 bottom-2 top-8 rounded-full bg-[radial-gradient(circle,rgba(232,168,76,0.22)_0%,rgba(28,124,132,0.16)_52%,transparent_75%)] blur-2xl" />
              <img
                src={GENERATED_ASSETS.khaledBioSticker}
                alt={isEn ? 'Khaled El Sawy' : 'الفنان خالد الصاوي'}
                className="photo-sticker-shadow relative z-10 h-auto w-[300px] max-w-full select-none object-contain sm:w-[370px] lg:w-[410px]"
              />
            </div>

            {/* Main Biographical Narrative */}
            <div className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#CBE2E3]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#F2C36B]" />
                    {bio.birthPlace} · {bio.birthDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-[#6CE0D4]" />
                    {isEn
                      ? 'Cairo University Law · Academy of Arts'
                      : 'حقوق القاهرة · أكاديمية الفنون'}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
                  {isEn
                    ? 'The Story of an Egyptian Artist Who Chose the Most Honest Path'
                    : 'حكاية فنان مصري اختار الطريق الأصعب والأصدق'}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#E1EFF0]">
                  {bio.leadParagraph}
                </p>
                <p className="mt-3 text-sm leading-8 text-[#C8DFE0]">
                  {bio.secondParagraph}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#E8A84C]/28 bg-white/6 p-4">
                <p className="font-display flex items-start gap-2 text-base font-medium leading-relaxed text-[#FFE3AA] sm:text-lg">
                  <Quote className="mt-1 h-4 w-4 shrink-0 text-[#F2C36B]" />
                  <span>{bio.artisticQuote}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WORKS SECTION: Screen, Stage, Radio & Dubbing Conveyor Marquee */}
      <section
        id="works-section"
        className="band-works scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <SectionHeader
            icon={Film}
            iconColor="text-[#FFA394]"
            kicker={
              isEn
                ? 'Cinema · TV Drama · Theater · Radio · Dubbing'
                : 'سينما · دراما تليفزيونية · مسرح · إذاعة · دبلجة'
            }
            title={isEn ? 'Artistic Works' : 'أعماله الفنية'}
            extendLabel={
              isEn
                ? `View All Works (${ARTISTIC_WORKS.length})`
                : `شوف كل الأعمال (${ARTISTIC_WORKS.length} عمل)`
            }
            onExtend={() => onExtend('works')}
            tone="dark"
          />
        </div>

        <div
          dir="ltr"
          className="marquee-container relative w-full overflow-hidden py-3"
        >
          <div className="marquee-track gap-4 px-2">
            {[...marqueeWorks, ...marqueeWorks].map((work, idx) => (
              <button
                key={`${work.id}-${idx}`}
                type="button"
                dir={isEn ? 'ltr' : 'rtl'}
                onClick={() => onExtend('works', work.id)}
                className="group relative h-[285px] w-[190px] shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-[#141718] text-start shadow-lg transition-transform duration-200 hover:-translate-y-1.5 hover:border-[#E8A84C] sm:h-[315px] sm:w-[210px]"
              >
                <WikiPosterImage
                  posterUrl={work.posterUrl}
                  fallbackSrc={work.featuredImage}
                  alt={work.title}
                  title={work.title}
                  subtitle={String(work.year)}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1314]/94 via-[#0D1314]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="font-display truncate text-sm font-bold text-white sm:text-base">
                    {work.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] font-semibold text-[#F2C36B] tabular-nums">
                    {work.year} · {work.character}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOOKS & POETRY: Right after Works — Literary Output Conveyor Belt */}
      <section
        id="literature-section"
        className="band-books scroll-mt-24 py-16 text-[#14272D]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <SectionHeader
            icon={BookOpen}
            iconColor="text-[#B45309]"
            kicker={
              isEn
                ? 'Poetry Collections · Play Scripts · Short Stories'
                : 'دواوين شعر · نصوص مسرحية · قصص'
            }
            title={isEn ? 'Books & Poetry' : 'الكتب والدواوين'}
            extendLabel={
              isEn
                ? 'Open Library & Read Excerpts'
                : 'افتح المكتبة واقرأ مقتطفات'
            }
            onExtend={() => onExtend('literature')}
            tone="light"
          />
        </div>

        <div
          dir="ltr"
          className="marquee-container relative w-full overflow-hidden py-3"
        >
          <div className="marquee-track-books gap-5 px-2">
            {[...marqueeBooks, ...marqueeBooks].map((book, idx) => (
              <button
                key={`${book.id}-${idx}`}
                type="button"
                dir={isEn ? 'ltr' : 'rtl'}
                onClick={() => onExtend('literature', book.id)}
                className="group relative h-[290px] w-[196px] shrink-0 overflow-hidden rounded-2xl border border-[#CBB698] shadow-lg transition-transform duration-200 hover:-translate-y-1.5 hover:border-[#0F4C5C] hover:shadow-xl sm:h-[315px] sm:w-[214px]"
              >
                <BookCoverCard book={book} compact className="h-full w-full" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AWARDS SECTION: Recognition & Trophies (Latest 2 Interactive Flip Cards) */}
      <section
        id="awards-section"
        className="band-awards scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <SectionHeader
            icon={Trophy}
            iconColor="text-[#F2C36B]"
            kicker={
              isEn
                ? 'Egyptian, Arab & International Honors'
                : 'تكريمات مصرية وعربية ودولية'
            }
            title={isEn ? 'Latest Awards & Honors' : 'أحدث الجوائز والتكريمات'}
            extendLabel={
              isEn
                ? `View All Awards (${DETAILED_AWARDS.length})`
                : `شوف كل الجوائز (${DETAILED_AWARDS.length})`
            }
            onExtend={() => onExtend('awards')}
            tone="dark"
          />

          <div className="mx-auto grid max-w-[780px] grid-cols-1 gap-6 sm:grid-cols-2">
            {latestTwoAwards.map((award) => (
              <AwardFlipCard key={award.id} award={award} size="lg" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. FESTIVALS SECTION: Latest Red-Carpet Appearance + Chronological Archive */}
      <section
        id="events-section"
        className="band-events scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <SectionHeader
            icon={Camera}
            iconColor="text-[#6CE0D4]"
            kicker={
              isEn ? 'Latest Red Carpet Appearance' : 'أحدث ظهور على السجادة الحمراء'
            }
            title={isEn ? 'Festivals' : 'المهرجانات'}
            extendLabel={
              isEn
                ? `All Festivals (${LATEST_EVENTS.length})`
                : `شوف كل المهرجانات (${LATEST_EVENTS.length})`
            }
            onExtend={() => onExtend('events')}
            tone="dark"
          />

          <article className="glass-panel overflow-hidden rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[380px]">
                <ResilientImage
                  src={latestFestival.image}
                  alt={latestFestival.festivalName}
                  fallbackTitle={latestFestival.festivalName}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2228]/80 via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#0D2B31]/40 lg:via-transparent" />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-bold text-[#F2C36B]">
                    {latestFestival.edition}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                    {latestFestival.festivalName}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#CBE2E3]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[#FFA394]" />
                      {latestFestival.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#6CE0D4]" />
                      {latestFestival.date}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-8 text-[#E0EFF0]">
                    {latestFestival.summary}
                  </p>

                  <blockquote className="font-display mt-5 rounded-2xl border border-[#E8A84C]/25 bg-white/6 p-4 text-sm font-medium leading-7 text-[#FFE3AA]">
                    {latestFestival.highlightQuote}
                  </blockquote>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onExtend('events')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#E8A84C] px-5 py-2 text-xs font-bold text-[#092127] transition-colors hover:bg-[#D99535]"
                  >
                    <span>
                      {isEn ? 'Explore All Festivals' : 'شوف باقي المهرجانات'}
                    </span>
                    {isEn ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowUpLeft className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 7. ACTING & WRITING WORKSHOPS: Minimal "قريباً ...." / "Coming Soon ...." */}
      <section
        id="workshops-section"
        className="band-workshops scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <div className="mb-8 border-b border-white/15 pb-4">
            <h2 className="font-signature-ar inline-flex items-center gap-2.5 text-3xl font-bold text-white sm:text-4xl">
              <Theater className="h-6 w-6 text-[#6CE0D4]" />
              <span>
                {isEn ? 'Acting & Writing Workshops' : 'ورش التمثيل والكتابة'}
              </span>
            </h2>
          </div>

          <div className="glass-panel flex min-h-[210px] items-center justify-center rounded-3xl px-6 py-14 text-center sm:min-h-[240px]">
            <p className="font-signature-ar text-5xl font-bold tracking-wide text-[#F2C36B] drop-shadow-[0_6px_26px_rgba(232,168,76,0.3)] sm:text-7xl lg:text-8xl">
              {isEn ? 'Coming Soon ....' : 'قريباً ....'}
            </p>
          </div>
        </div>
      </section>

      {/* 8. PRIVATE TALENT SUBMISSION FORM */}
      <section
        id="talents-section"
        className="band-talents scroll-mt-24 py-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 md:pr-16 lg:px-8">
          <SectionHeader
            icon={Sparkles}
            iconColor="text-[#F2C36B]"
            kicker={
              isEn
                ? 'Direct & Confidential Artistic Committee Submission'
                : 'تقديم سري ومباشر للجنة الفنية'
            }
            title={isEn ? 'Submit Your Talent' : 'قدّم موهبتك'}
            extendLabel={
              isEn ? 'Open Dedicated Page' : 'افتحها في صفحة لوحدها'
            }
            onExtend={() => onExtend('talents')}
            tone="dark"
          />

          <div className="glass-panel mb-4 flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold text-[#F0F5F5]">
            <Lock className="h-4 w-4 shrink-0 text-[#6CE0D4]" />
            <span>
              {isEn
                ? 'This form is completely private; your profile and audition link go straight to the artistic committee and are never visible to any other visitor.'
                : 'الاستمارة دي سرية بالكامل؛ بياناتك وفيديو الأداء بيتبعتوا للجنة الفنية مباشرة ومفيش أي زائر أو متقدم تاني يقدر يشوفهم.'}
            </span>
          </div>

          <TalentsPanel onSubmitTalent={onSubmitTalent} />
        </div>
      </section>

      {/* 9. INTERVIEW CTA & EGYPTIAN NIGHT FOOTER */}
      <footer
        id="interview-section"
        className="band-footer scroll-mt-24 pb-12 pt-16 text-[#F7F6F2]"
      >
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:pr-16 lg:px-10">
          <div className="glass-panel flex flex-col items-start justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F2C36B]">
                <Mic className="h-4 w-4 text-[#FFA394]" />
                <span>
                  {isEn
                    ? 'Official Press & Production Office'
                    : 'المكتب الإعلامي والإنتاج الفني'}
                </span>
              </p>
              <h2 className="font-signature-ar mt-1 text-3xl font-bold text-white sm:text-4xl">
                {isEn
                  ? 'Request an Interview or Festival Invitation'
                  : 'اطلب مقابلة أو دعوة مهرجان'}
              </h2>
              <p className="mt-2 max-w-xl text-xs leading-6 text-[#D2E5E6] sm:text-sm">
                {isEn
                  ? 'For TV appearances, podcasts, press interviews, festival invitations, or artistic collaborations with an instant tracking number.'
                  : 'للقاءات التليفزيونية، البودكاست، الحوارات الصحفية، دعوات المهرجانات أو عروض الأعمال الفنية مع رقم متابعة فوري لطلبك.'}
              </p>
              <div className="mt-5">
                <SocialBar />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onExtend('interview')}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#D9533F] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#BF3E2B]"
            >
              <Mic className="h-4 w-4" />
              <span>
                {isEn ? 'Open Interview Request Form' : 'افتح نموذج طلب المقابلة'}
              </span>
              {isEn ? (
                <ArrowUpRight className="h-4 w-4" />
              ) : (
                <ArrowUpLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="egyptian-divider mt-10" />

          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <ArabicSignature size="nav" tone="light" />
            <p className="text-xs font-medium text-[#A9C7CA]">
              {isEn
                ? 'Official Platform of Khaled El Sawy — Cairo · Alexandria'
                : 'المنصة الرسمية للفنان خالد الصاوي — القاهرة · الإسكندرية'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
