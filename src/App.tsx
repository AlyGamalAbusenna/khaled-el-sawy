import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import BiographyPanel from './components/BiographyPanel';
import {
  AwardsPanel,
  EventsPanel,
  InterviewPanel,
  LiteraturePanel,
  TalentsPanel,
  WorkshopsPanel,
  WorksPanel,
} from './components/DrawerPanels';
import HomeFlow from './components/HomeFlow';
import Navbar from './components/Navbar';
import {FrozenRightSocialRail} from './components/SocialBar';
import {AppSectionId} from './components/SpotlightHero';
import {useLanguage} from './i18n/LanguageContext';
import {
  InterviewRequest,
  TalentSubmissionReceipt,
  WorkshopApplication,
} from './types';

const STORAGE_KEYS = {
  workshops: 'ks_workshop_applications_v1',
  talentInbox: 'ks_private_talent_inbox_v1',
  interviews: 'ks_interview_requests_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const SECTION_HEADINGS: Record<
  Exclude<AppSectionId, 'home'>,
  {ar: string; en: string}
> = {
  biography: {
    ar: 'سيرته الذاتية والمحطات',
    en: 'Biography & Career Milestones',
  },
  works: {
    ar: 'كل أعماله الفنية والبوسترات',
    en: 'Complete Filmography & Stage Archive',
  },
  literature: {
    ar: 'الكتب والدواوين الشعرية',
    en: 'Books, Poetry & Play Scripts',
  },
  awards: {
    ar: 'الجوائز والتكريمات',
    en: 'Awards & Honors',
  },
  events: {
    ar: 'المهرجانات بالترتيب الزمني',
    en: 'Film Festivals Timeline',
  },
  workshops: {
    ar: 'ورش التمثيل والكتابة',
    en: 'Acting & Writing Workshops',
  },
  talents: {
    ar: 'قدّم موهبتك',
    en: 'Submit Your Talent',
  },
  interview: {
    ar: 'طلب مقابلة رسمية',
    en: 'Official Interview Request',
  },
};

export default function App() {
  const {isEn} = useLanguage();
  const [activeSection, setActiveSection] = useState<AppSectionId>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [workshopApplications, setWorkshopApplications] = useState<
    WorkshopApplication[]
  >(() => readStorage<WorkshopApplication[]>(STORAGE_KEYS.workshops, []));

  const [interviewRequests, setInterviewRequests] = useState<InterviewRequest[]>(
    () => readStorage<InterviewRequest[]>(STORAGE_KEYS.interviews, []),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.workshops,
        JSON.stringify(workshopApplications),
      );
    } catch {
      // ignore
    }
  }, [workshopApplications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.interviews,
        JSON.stringify(interviewRequests),
      );
    } catch {
      // ignore
    }
  }, [interviewRequests]);

  // Write-only private talent submission sink (never displayed publicly to any user)
  const handlePrivateTalentSubmit = (submission: TalentSubmissionReceipt) => {
    try {
      const existing = readStorage<TalentSubmissionReceipt[]>(
        STORAGE_KEYS.talentInbox,
        [],
      );
      window.localStorage.setItem(
        STORAGE_KEYS.talentInbox,
        JSON.stringify([submission, ...existing]),
      );
    } catch {
      // ignore
    }
  };

  const handleExtend = (
    section: Exclude<AppSectionId, 'home'>,
    itemId?: string,
  ) => {
    setSelectedItemId(itemId || null);
    setActiveSection(section);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigate = (section: AppSectionId) => {
    setSelectedItemId(null);
    setActiveSection(section);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleScrollToSection = (section: Exclude<AppSectionId, 'home'>) => {
    const el = document.getElementById(`${section}-section`);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      handleExtend(section);
    }
  };

  return (
    <div className="min-h-screen bg-[#071F26] text-[#14272D]">
      {/* Frozen Floating Glass Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onScrollToSection={handleScrollToSection}
      />

      {/* Frozen RIGHT Vertical Social Media Rail */}
      <FrozenRightSocialRail />

      <main>
        {activeSection === 'home' ? (
          <HomeFlow
            workshopApplications={workshopApplications}
            onExtend={handleExtend}
            onScrollTo={handleScrollToSection}
            onSubmitTalent={handlePrivateTalentSubmit}
          />
        ) : (
          <div className="band-extended-page min-h-screen">
            <div className="band-hero pb-8 pt-24 text-white sm:pt-28">
              <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6 md:pr-16 lg:px-8">
                <h1 className="font-signature-ar text-3xl font-bold text-white sm:text-4xl">
                  {isEn
                    ? SECTION_HEADINGS[activeSection].en
                    : SECTION_HEADINGS[activeSection].ar}
                </h1>

                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:border-[#E8A84C] hover:bg-[#E8A84C] hover:text-[#092127]"
                >
                  {isEn ? (
                    <ArrowLeft className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                  <span>{isEn ? 'Back to Home' : 'الرجوع للرئيسية'}</span>
                </button>
              </div>
            </div>

            <section className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 md:pr-16 lg:px-8 lg:py-10">
              {activeSection === 'biography' && <BiographyPanel />}
              {activeSection === 'works' && (
                <WorksPanel
                  key={selectedItemId || 'default'}
                  initialWorkId={selectedItemId}
                />
              )}
              {activeSection === 'awards' && <AwardsPanel />}
              {activeSection === 'events' && <EventsPanel />}
              {activeSection === 'literature' && (
                <LiteraturePanel
                  key={selectedItemId || 'default'}
                  initialBookId={selectedItemId}
                />
              )}
              {activeSection === 'workshops' && (
                <WorkshopsPanel
                  key={selectedItemId || 'default'}
                  initialWorkshopId={selectedItemId}
                  applications={workshopApplications}
                  onAddApplication={(app) =>
                    setWorkshopApplications((prev) => [app, ...prev])
                  }
                />
              )}
              {activeSection === 'talents' && (
                <TalentsPanel onSubmitTalent={handlePrivateTalentSubmit} />
              )}
              {activeSection === 'interview' && (
                <InterviewPanel
                  requests={interviewRequests}
                  onAddRequest={(r) =>
                    setInterviewRequests((prev) => [r, ...prev])
                  }
                />
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
