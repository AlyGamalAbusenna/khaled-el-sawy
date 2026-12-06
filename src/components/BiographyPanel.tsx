import {GraduationCap, MapPin, Quote} from 'lucide-react';
import {GENERATED_ASSETS} from '../data/assets';
import {BIOGRAPHY_SUMMARY, BIOGRAPHY_TIMELINE} from '../data/biography';
import {useLanguage} from '../i18n/LanguageContext';
import {BIOGRAPHY_SUMMARY_EN, BIOGRAPHY_TIMELINE_EN} from '../i18n/enData';

export default function BiographyPanel() {
  const {isEn} = useLanguage();
  const bio = isEn ? BIOGRAPHY_SUMMARY_EN : BIOGRAPHY_SUMMARY;
  const timeline = isEn ? BIOGRAPHY_TIMELINE_EN : BIOGRAPHY_TIMELINE;

  return (
    <div className="space-y-8">
      {/* Identity Header Card: Sticker + Main Bio Narrative */}
      <div className="overflow-hidden rounded-3xl border border-[#E8A84C]/30 bg-gradient-to-br from-[#0A343E] via-[#13474C] to-[#262321] p-6 text-[#FAF8F4] shadow-md sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="relative flex justify-center lg:col-span-5">
            <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(232,168,76,0.22)_0%,transparent_72%)] blur-2xl" />
            <img
              src={GENERATED_ASSETS.khaledBioSticker}
              alt={isEn ? 'Khaled El Sawy' : 'الفنان خالد الصاوي'}
              className="photo-sticker-shadow relative z-10 h-auto w-[280px] max-w-full select-none object-contain sm:w-[350px]"
            />
          </div>

          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-bold text-[#F2C36B]">
              {isEn ? 'Complete Biography' : 'السيرة الذاتية الكاملة'}
            </p>
            <h2 className="font-signature-ar text-4xl font-bold text-white sm:text-5xl">
              {bio.fullName}
            </h2>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#CBE2E3]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#F2C36B]" />
                {bio.birthPlace} · {bio.birthDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-[#6CE0D4]" />
                {bio.education}
              </span>
            </div>

            <p className="text-sm leading-8 text-[#E5F2F2]">
              {bio.leadParagraph}
            </p>
            <p className="text-sm leading-8 text-[#CCE1E2]">
              {bio.secondParagraph}
            </p>

            <div className="rounded-2xl border border-[#E8A84C]/28 bg-white/8 p-4">
              <p className="font-display flex items-start gap-2 text-base font-medium leading-relaxed text-[#FFE3AA] sm:text-lg">
                <Quote className="mt-1 h-4 w-4 shrink-0 text-[#F2C36B]" />
                <span>{bio.artisticQuote}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Chronological Life & Career Timeline */}
      <div className="rounded-3xl border border-[#DFD2BE] bg-white/92 p-6 shadow-sm sm:p-7">
        <p className="text-xs font-bold text-[#E02A4A]">
          {isEn ? 'Timeline' : 'خط الزمن'}
        </p>
        <h3 className="font-signature-ar mt-1 text-3xl font-bold text-[#171739]">
          {isEn ? 'Key Career Milestones' : 'أهم المحطات في مشواره'}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {timeline.map((step) => (
            <div
              key={step.year}
              className="rounded-2xl border border-[#E7DCC9] bg-gradient-to-br from-[#FFFDF9] to-[#F6EFE6] p-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="tabular-nums font-black text-[#E02A4A]">
                  {step.year}
                </span>
                <span className="font-semibold text-[#0F8F96]">
                  {step.place}
                </span>
              </div>
              <h4 className="font-literary mt-1.5 text-lg font-bold text-[#171739]">
                {step.title}
              </h4>
              <p className="mt-1.5 text-xs leading-6 text-[#505775]">
                {step.story}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
