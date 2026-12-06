import {GENERATED_ASSETS} from './assets';

export interface OfficialSocialAccount {
  id: 'instagram' | 'facebook' | 'x' | 'imdb';
  platform: string;
  handle: string;
  url: string;
}

export const OFFICIAL_SOCIAL_ACCOUNTS: OfficialSocialAccount[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@khaledelsawyofegypt',
    url: 'https://www.instagram.com/khaledelsawyofegypt/',
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'khaledalsawy',
    url: 'https://www.facebook.com/khaledalsawy',
  },
  {
    id: 'x',
    platform: 'X',
    handle: '@khaledalsawy',
    url: 'https://x.com/khaledalsawy',
  },
  {
    id: 'imdb',
    platform: 'IMDb',
    handle: 'nm0252753',
    url: 'https://www.imdb.com/name/nm0252753/',
  },
];

export interface LatestEventItem {
  id: string;
  festivalName: string;
  edition: string;
  date: string;
  location: string;
  summary: string;
  highlightQuote: string;
  image: string;
}

export const LATEST_EVENTS: LatestEventItem[] = [
  {
    id: 'ciff-47-2026',
    festivalName: 'مهرجان القاهرة السينمائي الدولي',
    edition: 'الدورة الـ 47',
    date: 'نوفمبر 2026',
    location: 'دار الأوبرا المصرية — القاهرة',
    summary:
      'ظهور لافت لخالد الصاوي على السجادة الحمراء لحفل افتتاح الدورة الـ47، استعاد فيه ذكرياته مع المهرجان من أيام الدراسة في معهد السينما، وحكى عن ارتباط والده الراحل بالمهرجان وغرفة صناعة السينما.',
    highlightQuote:
      '«كنت في بداياتي بدوّر على دعوة عشان أدخل أشوف فيلم في مهرجان القاهرة، والنهاردة بحس بامتنان كبير لكل لحظة في المكان ده.»',
    image: GENERATED_ASSETS.festivalCiff47,
  },
  {
    id: 'elgouna-9-2026',
    festivalName: 'مهرجان الجونة السينمائي',
    edition: 'الدورة الـ 9 (سينما من أجل الإنسانية)',
    date: 'أكتوبر 2026',
    location: 'مركز الجونة للمؤتمرات والثقافة — البحر الأحمر',
    summary:
      'حضور مميز على السجادة الحمراء وفي عروض الأفلام والندوات الحوارية للدورة التاسعة، مع اهتمامه الدائم بدعم التجارب السينمائية الجديدة والمخرجين الشباب.',
    highlightQuote:
      '«المهرجانات مش بس سجادة حمراء، دي مساحة حقيقية نكتشف فيها أصوات سينمائية جديدة ونتبادل الخبرة بين الأجيال.»',
    image: GENERATED_ASSETS.festivalElGouna9,
  },
  {
    id: 'catholic-center-74-2026',
    festivalName: 'مهرجان المركز الكاثوليكي المصري للسينما',
    edition: 'الدورة الـ 74 — جائزة الريادة السينمائية',
    date: 'أبريل 2026',
    location: 'قاعة النيل للآباء الفرنسيسكان — وسط القاهرة',
    summary:
      'لحظة تكريم استثنائية على مسرح المركز الكاثوليكي للسينما برئاسة الأب بطرس دانيال، حيث تسلّم خالد الصاوي درع وجائزة الريادة السينمائية تقديراً لمسيرته الفنية الطويلة.',
    highlightQuote:
      '«أجمل تكريم للفنان هو إن الدور يفضل عايش مع الناس بعد سنين طويلة من عرضه.»',
    image: GENERATED_ASSETS.festivalAwardsStage,
  },
  {
    id: 'elgouna-4-2020',
    festivalName: 'مهرجان الجونة السينمائي — ندوة الإنجاز الإبداعي',
    edition: 'الدورة الـ 4 (تكريم الإنجاز الإبداعي)',
    date: 'أكتوبر 2020',
    location: 'الجونة — البحر الأحمر',
    summary:
      'تُوج بجائزة الإنجاز الإبداعي عن مجمل مشواره الفني وأقيمت له ندوة مفتوحة أدارها نقاد وسينمائيون وسط حضور جماهيري كبير، تحدث فيها بصراحة عن منهجه في التمثيل والكتابة.',
    highlightQuote:
      '«الإنجاز الحقيقي إني لسه بحس بنفس الشغف والرهبة أول ما أقف قدّام الكاميرا أو على خشبة المسرح.»',
    image: GENERATED_ASSETS.festivalElGounaTalk,
  },
];
