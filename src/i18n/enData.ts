import {
  ArtisticWork,
  AwardCategory,
  AwardItem,
  InterviewRequestType,
  LiteraryGenre,
  LiteraryWork,
  TalentCategory,
  WorkCategory,
} from '../types';
import {BiographyMilestone} from '../data/biography';
import {LatestEventItem} from '../data/socials';

export const WORK_CATEGORY_EN: Record<'الكل' | WorkCategory, string> = {
  الكل: 'All',
  سينما: 'Cinema',
  'دراما تلفزيونية': 'TV Drama',
  مسرح: 'Theater',
  إذاعة: 'Radio',
  دبلجة: 'Dubbing',
};

export const AWARD_CATEGORY_EN: Record<'الكل' | AwardCategory, string> = {
  الكل: 'All',
  سينما: 'Cinema',
  دراما: 'TV Drama',
  'مسرح وأدب': 'Theater & Literature',
  'تكريم المسيرة': 'Career Honor',
};

export const LITERARY_GENRE_EN: Record<'الكل' | LiteraryGenre, string> = {
  الكل: 'All',
  شعر: 'Poetry',
  'نص مسرحي': 'Play Script',
  'قصص قصيرة': 'Short Stories',
  مسرح: 'Theater',
};

export const TALENT_CATEGORY_EN: Record<TalentCategory, string> = {
  تمثيل: 'Acting',
  'كتابة سيناريو': 'Screenwriting',
  إخراج: 'Directing',
};

export const INTERVIEW_TYPE_EN: Record<InterviewRequestType, string> = {
  'لقاء تلفزيوني': 'TV Interview',
  بودكاست: 'Podcast',
  'حوار صحفي': 'Press Interview',
  'دعوة مهرجان أو ندوة': 'Festival / Talk',
  'عرض عمل فني': 'Artistic Offer',
};

export const GOVERNORATES_EN: Record<string, string> = {
  القاهرة: 'Cairo',
  الإسكندرية: 'Alexandria',
  الجيزة: 'Giza',
  الدقهلية: 'Dakahlia',
  الشرقية: 'Sharqia',
  القليوبية: 'Qalyubia',
  الغربية: 'Gharbia',
  المنوفية: 'Monufia',
  البحيرة: 'Beheira',
  بورسعيد: 'Port Said',
  الإسماعيلية: 'Ismailia',
  السويس: 'Suez',
  الفيوم: 'Faiyum',
  المنيا: 'Minya',
  أسيوط: 'Asyut',
  سوهاج: 'Sohag',
  قنا: 'Qena',
  الأقصر: 'Luxor',
  أسوان: 'Aswan',
  'البحر الأحمر': 'Red Sea',
  مطروح: 'Matrouh',
  دمياط: 'Damietta',
  'خارج مصر': 'Outside Egypt',
};

export const BIOGRAPHY_SUMMARY_EN = {
  fullName: 'Khaled Gamal El Sawy',
  birthDate: 'November 25, 1963',
  birthPlace: 'Alexandria, Egypt',
  education:
    'LL.B. in Law — Cairo University (1985) · B.A. in Film Directing — Academy of Arts (1993)',
  leadParagraph:
    'Born in Alexandria in 1963, Khaled El Sawy first studied Law at Cairo University and briefly practiced law, yet his passion for theater, cinema, and literature proved far stronger. He went on to study Film Directing at the Academy of Arts, writing, directing, and performing across Egypt’s independent stage.',
  secondParagraph:
    'From co-founding the independent "Al-Haraka" theater troupe and winning the Teymour Theatrical Creativity Award twice, to his landmark breakthrough in The Yacoubian Building and unforgettable roles in The Island, Keda Reda, El Farah, Ahl Cairo, The Blue Elephant, Cairo Kabul, and Flight 404 — he forged a singular acting school blending psychological depth with unmistakable Egyptian wit.',
  artisticQuote:
    '“Acting is not imitating a character from the outside — it is living their story, pain, and laughter as if they were your own.”',
};

export const BIOGRAPHY_TIMELINE_EN: BiographyMilestone[] = [
  {
    year: '1963',
    title: 'Birth & Early Roots in Alexandria',
    place: 'Alexandria',
    story:
      'Born on November 25, 1963, growing up immersed in books, poetry, and theater that shaped his artistic sensibility early on.',
  },
  {
    year: '1985',
    title: 'Cairo Law School & University Theater',
    place: 'Cairo University',
    story:
      'Graduated in Law and briefly practiced while performing on university stages and co-founding the Egyptian Society for Amateur Theater.',
  },
  {
    year: '1991 – 1992',
    title: 'Two-Time Teymour Theatrical Creativity Winner',
    place: 'Cairo',
    story:
      'Won the prestigious Mahmoud Teymour Award two consecutive years for Party of the Mad and Operetta of the Dolphins, and founded the independent "Al-Haraka" troupe.',
  },
  {
    year: '1993',
    title: 'B.A. in Film Directing',
    place: 'Academy of Arts',
    story:
      'Graduated from the Higher Institute of Cinema, working as an assistant film director and later as a TV director at Nile TV International.',
  },
  {
    year: '1999',
    title: 'Breakthrough in Umm Kulthum & Nasser',
    place: 'Egyptian Television & Cinema',
    story:
      'Captured critics and audiences portraying renowned journalist Mustafa Amin in Umm Kulthum alongside his leading film role as Gamal Abdel Nasser.',
  },
  {
    year: '2006',
    title: 'Landmark Turn in The Yacoubian Building',
    place: 'Egyptian & International Cinema',
    story:
      'Delivered one of the boldest, most nuanced performances in Arab cinema as Hatem Rashid under Marwan Hamed, sweeping major Egyptian and international honors.',
  },
  {
    year: '2007 – 2014',
    title: 'Era of Iconic Screen & TV Characters',
    place: 'Cairo',
    story:
      'Delivered a remarkable run of classics: The Island, Keda Reda, Cabaret, El Farah, Qanoun El Maraghy, Ahl Cairo, El Fagoumi, and The Blue Elephant.',
  },
  {
    year: '2017 – 2026',
    title: 'Continuous Reinvention, Honors & Mentorship',
    place: 'Egypt & Arab Festivals',
    story:
      'Continued evolving through The Originals, The Guest, Cairo Kabul, The Choice 3, Flight 404, and Sayed El Nas, while mentoring emerging acting and writing talents.',
  },
];

export const AWARDS_EN: Record<
  string,
  Pick<AwardItem, 'title' | 'organization' | 'workTitle' | 'location' | 'details'>
> = {
  'award-catholic-pioneer': {
    title: 'Cinematic Pioneer Award',
    organization: '74th Egyptian Catholic Center Cinema Festival',
    workTitle: 'Lifetime Cinematic & Artistic Career Tribute',
    location: 'Cairo — Nile Hall of the Franciscan Fathers',
    details:
      'The festival’s highest distinction honoring pioneers of Egyptian cinema for over three decades of bold, layered performances.',
  },
  'award-best-2023': {
    title: 'Excellence & Dramatic Creativity Award',
    organization: 'Al-Afdal & Dear Guest Drama Awards',
    workTitle: 'Serroh El Batea & Diary of a Husband',
    location: 'Cairo — Al Manara International Conference Center',
    details:
      'Audience and critical acclaim for effortlessly spanning historical epic drama and warm contemporary social comedy in a single season.',
  },
  'award-alexandria-37-2021': {
    title: 'Creative Career Achievement Tribute',
    organization: '37th Alexandria Mediterranean Film Festival',
    workTitle: 'Egyptian Cinema & Stage Career',
    location: 'Alexandria — Bibliotheca Alexandrina',
    details:
      'A homecoming tribute honoring Alexandria’s own icon among Mediterranean filmmakers and stars.',
  },
  'award-catholic-sandooq-2021': {
    title: 'Best Actor Award — Sandouq El Donia',
    organization: 'Egyptian Catholic Center Cinema Festival',
    workTitle: 'Sandouq El Donia (The World Box)',
    location: 'Cairo',
    details:
      'Recognized for his deeply human, understated performance capturing the pulse and stories of downtown Cairo.',
  },
  'award-elgouna-creative-2020': {
    title: 'Career Achievement Award',
    organization: '4th El Gouna Film Festival',
    workTitle: 'Lifetime Contributions to Cinema & Theater',
    location: 'El Gouna — Red Sea',
    details:
      'Awarded the festival’s Career Achievement honor in recognition of his extraordinary body of characters in Arab cinema.',
  },
  'award-tallinn-guest-2019': {
    title: 'International Audience Award',
    organization: 'Tallinn Black Nights Film Festival (PÖFF)',
    workTitle: 'The Guest (Dr. Yehia El Tigani)',
    location: 'Tallinn — Estonia',
    details:
      'Won the International Audience Award with European critical praise for El Sawy’s razor-sharp intellectual and theatrical performance.',
  },
  'award-film-assoc-blue-elephant-2015': {
    title: 'Best Film Actor Award',
    organization: 'Egyptian Film Association & National Film Festival',
    workTitle: 'The Blue Elephant (Dr. Sherif El Kurdy)',
    location: 'Cairo Opera House — Cairo',
    details:
      'Honored for his astonishing psychological and physical transformation in Marwan Hamed’s landmark thriller.',
  },
  'award-alexandria-fagoumi-2011': {
    title: 'Special Honor for Best Biographical Performance',
    organization: 'Alexandria International Film Festival',
    workTitle: 'El Fagoumi (Poet Ahmed Fouad Negm)',
    location: 'Alexandria',
    details:
      'Celebrating his soulful, poetic embodiment of Egypt’s iconic vernacular poet Ahmed Fouad Negm.',
  },
  'award-ahl-cairo-2010': {
    title: 'Best TV Drama Actor of Ramadan',
    organization: 'Critics Polls & Dear Guest Awards',
    workTitle: 'Ahl Cairo (Col. Hassan Mahfouz)',
    location: 'Cairo',
    details:
      'Unanimous audience and critical acclaim for Detective Hassan Mahfouz, a turning point in modern Arab detective drama.',
  },
  'award-el-farah-2010': {
    title: 'Acting Excellence Award — El Farah',
    organization: 'National Egyptian Film Festival & Film Association',
    workTitle: 'El Farah (Zeinhem)',
    location: 'Cairo',
    details:
      'For his heartbreaking, authentic portrayal of microbus driver Zeinhem staging a fake wedding to survive crushing debt.',
  },
  'award-arab-media-maraghy-2009': {
    title: 'Golden Award for Best Lead Actor',
    organization: 'Cairo Arab Media Festival',
    workTitle: 'Qanoun El Maraghy (Lawyer Hesham El Maraghy)',
    location: 'Media Production City — Cairo',
    details:
      'Awarded Gold for charting the moral awakening of a brilliant defense attorney in his first solo Ramadan TV lead.',
  },
  'award-dubai-poetry-2009': {
    title: 'Arabic Poetry Literary Recognition',
    organization: 'Dubai Cultural Magazine & Poetry Forums',
    workTitle: 'A Prophet Without Followers & Poetic Works',
    location: 'Dubai — UAE',
    details:
      'Recognizing his distinctive poetic voice combining philosophical insight with dramatic rebellion.',
  },
  'award-cabaret-2008': {
    title: 'Best Acting Performance — Cabaret',
    organization: 'Egyptian Cinema & Critics Awards',
    workTitle: 'Cabaret (Baloum)',
    location: 'Cairo',
    details:
      'For his unforgettable portrayal of fading shaabi singer Baloum, blending vocal nuance with tragic pride.',
  },
  'award-yacoubian-2006': {
    title: 'Best Supporting Actor — The Yacoubian Building',
    organization: 'Catholic Center Cinema Festival & Critics Awards',
    workTitle: 'The Yacoubian Building (Hatem Rashid)',
    location: 'Cairo',
    details:
      'A milestone in Arab cinema earning multiple Egyptian and Arab awards for courage and human empathy.',
  },
  'award-teymour-1992': {
    title: 'Mahmoud Teymour Theatrical Creativity Award',
    organization: 'Mahmoud Teymour Playwriting Prize',
    workTitle: 'Party of the Mad & Operetta of the Dolphins',
    location: 'Cairo',
    details:
      'Early landmark playwriting award highlighting his avant-garde theatrical voice prior to his screen stardom.',
  },
};

export const EVENTS_EN: Record<
  string,
  Pick<
    LatestEventItem,
    'festivalName' | 'edition' | 'date' | 'location' | 'summary' | 'highlightQuote'
  >
> = {
  'ciff-47-2026': {
    festivalName: 'Cairo International Film Festival',
    edition: '47th Edition',
    date: 'November 2026',
    location: 'Cairo Opera House — Cairo',
    summary:
      'A memorable red-carpet appearance at the 47th opening gala, where Khaled El Sawy recalled his Cinema Institute student days chasing festival invitations and his late father’s enduring bond with Egyptian cinema.',
    highlightQuote:
      '“Early in my journey I used to search everywhere for a single invitation to watch a film at Cairo Film Festival — today I feel deep gratitude for every moment here.”',
  },
  'elgouna-9-2026': {
    festivalName: 'El Gouna Film Festival',
    edition: '9th Edition (Cinema for Humanity)',
    date: 'October 2026',
    location: 'El Gouna Conference & Culture Center — Red Sea',
    summary:
      'Distinguished presence on the red carpet, premieres, and panel discussions of the 9th edition, championing bold independent cinema and emerging young filmmakers.',
    highlightQuote:
      '“Festivals are never just red carpets — they are living spaces to discover new cinematic voices and bridge generations.”',
  },
  'catholic-center-74-2026': {
    festivalName: 'Egyptian Catholic Center Cinema Festival',
    edition: '74th Edition — Cinematic Pioneer Award',
    date: 'April 2026',
    location: 'Nile Hall of the Franciscan Fathers — Downtown Cairo',
    summary:
      'An emotional career tribute chaired by Father Boutros Daniel, where Khaled El Sawy received the Cinematic Pioneer Shield celebrating over three decades of artistic devotion.',
    highlightQuote:
      '“The greatest honor an actor can receive is when a character continues living in people’s hearts years after the credits roll.”',
  },
  'elgouna-4-2020': {
    festivalName: 'El Gouna Film Festival — Career Achievement Talk',
    edition: '4th Edition (Career Achievement Tribute)',
    date: 'October 2020',
    location: 'El Gouna — Red Sea',
    summary:
      'Honored with the Career Achievement Award alongside a packed public masterclass moderated by leading critics, candidly discussing his craft in acting, directing, and poetry.',
    highlightQuote:
      '“True achievement is still feeling the exact same passion and butterflies every time I step in front of a camera or onto a stage.”',
  },
};

export const LITERARY_EN: Record<
  string,
  Pick<
    LiteraryWork,
    'title' | 'publisher' | 'synopsis' | 'excerptTitle' | 'excerptLines' | 'criticalNote'
  >
> = {
  'atlal-2025': {
    title: 'Ruins (Atlal)',
    publisher: 'Fasela Publishing House — Cairo',
    synopsis:
      'Khaled El Sawy’s latest literary release: mature contemplative poems and prose revisiting memory, places, and dreams with poetic clarity and candor.',
    excerptTitle: 'From "Ruins"',
    excerptLines: [
      'We do not stand upon ruins to weep over what has passed,',
      'We stand to read our own footsteps upon the sand,',
      'And realize that every house we loved…',
      'Still keeps a lamp burning quietly within us.',
    ],
    criticalNote:
      'A reflective, mature chapter in El Sawy’s poetic voice balancing nostalgic warmth with philosophical depth.',
  },
  'yawmeyat-khaloud-2019': {
    title: 'Kholoud’s Diaries (Yawmeyat Kholoud)',
    publisher: 'Fasela Publishing House — Cairo',
    synopsis:
      'Witty literary diaries and social reflections blending everyday Egyptian humor, candid personal snapshots, and sharp observation of life and art.',
    excerptTitle: 'From "Kholoud’s Diaries"',
    excerptLines: [
      'I write down my days so they do not slip away without a trace,',
      'A bit of laughter in the face of exhaustion… and a bit of stubbornness before the ordinary,',
      'And between one line and the next, the child who loves storytelling still looks out at the world.',
    ],
    criticalNote:
      'A warm, intimate book bringing readers closer to Khaled El Sawy’s spontaneous voice beyond the screen.',
  },
  'kalam-morsal-2013': {
    title: 'Free-Flowing Words (Kalam Morsal)',
    publisher: 'Dar Al-Shorouk — Cairo',
    synopsis:
      'A vibrant collection of Egyptian vernacular poetry capturing the pulse of the street, irony, love, and rebellion with sharp theatrical rhythm.',
    excerptTitle: 'From "Free-Flowing Words"',
    excerptLines: [
      'Do not measure a person by the loudness of their applause,',
      'Measure them by the silence that remains when the theater lights go out…',
      'There alone, the truth speaks without makeup.',
    ],
    criticalNote:
      'Showcases El Sawy’s mastery of Egyptian colloquial musicality and sharp social wit.',
  },
  'nabi-bela-atbaa-2009': {
    title: 'A Prophet Without Followers (Nabi Bela Atbaa)',
    publisher: 'Dar Al-Ain Publishing — Cairo',
    synopsis:
      'A bold philosophical poetry collection examining solitude, rebellion, existential doubt, and the artist’s quest for truth in a noisy world.',
    excerptTitle: 'From "A Prophet Without Followers"',
    excerptLines: [
      'I carry my lantern in broad daylight,',
      'Searching not for a crowd to applaud me,',
      'But for a single honest soul who dares to ask: why?',
    ],
    criticalNote:
      'Widely acclaimed across Arab literary circles and recognized by Dubai Cultural Magazine.',
  },
  'agras-2007': {
    title: 'Bells (Agras)',
    publisher: 'Cairo Cultural Editions',
    synopsis:
      'An evocative collection of poems ringing like wake-up bells for conscience, memory, and love amid shifting times.',
    excerptTitle: 'From "Bells"',
    excerptLines: [
      'Every bell rings once to awaken the sleeping city,',
      'And rings a second time to remind the heart',
      'That silence too is a kind of speech.',
    ],
    criticalNote:
      'Bridges classical poetic cadence with modern dramatic imagery.',
  },
  'leab-fel-demagh-book': {
    title: 'Playing With the Mind (El Leab Fel Demagh)',
    publisher: 'Egyptian General Book Organization',
    synopsis:
      'The complete published play script of El Sawy’s hit avant-garde satire staged at Al-Hanager Theater, dissecting media illusions and collective consciousness.',
    excerptTitle: 'Scene Excerpt',
    excerptLines: [
      '“Narrator: Welcome to the grand factory of ready-made opinions!',
      'Step right up — trade your own question for ten comfortable illusions,',
      'Guaranteed never to keep you awake at night.”',
    ],
    criticalNote:
      'A benchmark text of Egypt’s independent theater movement of the 2000s.',
  },
  'operette-el-darafeel-book': {
    title: 'Operetta of the Dolphins (Operette El Darafeel)',
    publisher: 'Independent Theater Series — Cairo',
    synopsis:
      'A musical satirical play script weaving colloquial verse, allegory, and social fantasy — winner of the Mahmoud Teymour Playwriting Award.',
    excerptTitle: 'Chorus Excerpt',
    excerptLines: [
      '“The sea belongs to those who swim against the tide,',
      'Not those who wait on shore for a borrowed compass.”',
    ],
    criticalNote:
      'Demonstrates El Sawy’s early gift for blending lyrical verse with stagecraft.',
  },
  'haflat-el-maganeen-book': {
    title: 'Party of the Mad (Haflat El Maganeen)',
    publisher: 'General Authority for Cultural Palaces',
    synopsis:
      'An absurdist theatrical text questioning the razor-thin line between sanity and madness in a world full of contradictions; winner of the 1992 Teymour Award.',
    excerptTitle: 'Act One Excerpt',
    excerptLines: [
      '“Patient: Tell me, doctor — if everyone outside shouts and no one listens,',
      'Are we the ones locked inside, or are they?”',
    ],
    criticalNote:
      'A founding pillar of the "Al-Haraka" troupe and modern Egyptian absurdist theater.',
  },
  'el-mazad-book': {
    title: 'The Auction (El Mazad)',
    publisher: 'Al-Haraka Independent Theater — Cairo',
    synopsis:
      'An early experimental play script examining the commodification of dreams, values, and human dignity on an auction block.',
    excerptTitle: 'Opening Monologue',
    excerptLines: [
      '“Auctioneer: Who bids higher for a gently used dream?',
      'Youthful hopes on sale at bargain prices…',
      'Yet the only true winner walks out still holding their own heart!”',
    ],
    criticalNote:
      'The earliest published seed of Khaled El Sawy’s independent theatrical journey.',
  },
};

export interface WorkEnTranslation {
  title: string;
  director?: string;
  character: string;
  synopsis?: string;
  psychologicalAnalysis?: string;
  notableAward?: string;
  iconicQuote?: string;
}

export const WORKS_EN: Record<string, WorkEnTranslation> = {
  'saqr-w-kanaria': {
    title: 'Saqr & Kanaria',
    director: 'Hussein El Menbawy',
    character: 'Yakan',
    synopsis: 'A contemporary Egyptian action-comedy chase packed with twists and high-stakes surprises.',
    psychologicalAnalysis: 'El Sawy blends classic gravitas with dry humor, anchoring the film’s fast-paced comedy and action.',
  },
  'bahr-aswad-2026': {
    title: 'The Black Sea (El Bahr El Aswad)',
    director: 'Alaa Ismail',
    character: 'Leading Cinema Role',
    synopsis: 'A gripping 2026 suspense thriller exploring buried secrets and fateful confrontations.',
    psychologicalAnalysis: 'A weighty, taut performance balancing quiet control with sudden dramatic intensity.',
  },
  'leila-bazet-khales-2026': {
    title: 'A Night Gone Completely Wrong',
    director: 'Egyptian Cinema',
    character: 'Lead Comedic Role',
    synopsis: 'A social comedy unfolding across one chaotic night of wild coincidences and mishaps.',
    psychologicalAnalysis: 'Brisk comedic timing harnessing El Sawy’s unmistakable deadpan wit.',
  },
  'hadouta-2026': {
    title: 'A Tale (Hadouta)',
    director: 'Egyptian Cinema',
    character: 'Metwally (Special Appearance)',
    synopsis: 'A warm contemporary social story weaving together interconnected lives.',
    psychologicalAnalysis: 'A concise, memorable guest turn proving his ability to command the screen in any span.',
  },
  'shamshoun-w-dalila-2026': {
    title: 'Samson & Delilah (Shamshoun w Dalila)',
    director: 'Raouf El Sayed',
    character: 'El Dawly',
    synopsis: 'A crowd-pleasing action-comedy adventure filled with playful rivalries and chases.',
    psychologicalAnalysis: 'Commanding yet playful charisma giving "El Dawly" an unmistakable comic aura.',
  },
  'awlad-el-raei-2026': {
    title: 'Sons of El Raei (Awlad El Raei)',
    director: 'Ahmed Khaled Moussa',
    character: 'Moussa El Raei',
    synopsis: 'A gripping 2026 family drama tracing inheritance battles, power, and blood ties.',
    psychologicalAnalysis: 'Masterful balance between patriarchal authority and deep human vulnerability.',
  },
  'ras-el-afaa-2026': {
    title: 'Head of the Viper (Ras El Afaa)',
    director: 'Peter Mimi',
    character: 'Lead Dramatic Role',
    synopsis: 'A high-stakes 2026 intelligence and political thriller tracking covert conspiracies.',
    psychologicalAnalysis: 'Disciplined, razor-sharp screen presence built on subtle glances and tension.',
  },
  'el-qessa-el-kamela-2026': {
    title: 'The Full Story (El Qessa El Kamela)',
    director: 'Egyptian TV Drama',
    character: 'Lead — "Beni Mazar" Story',
    synopsis: 'An anthology crime-thriller series inspired by gripping real-life mysteries.',
    psychologicalAnalysis: 'Grounded psychological tension elevating true-crime storytelling.',
  },
  'mabyenfaash-seyana-2026': {
    title: 'Beyond Repair (Mabyenfaash Maah Seyana)',
    director: 'Egyptian TV Drama',
    character: 'Lead Social Comedy Role',
    synopsis: 'A sharp social satire following everyday family and workplace absurdities in Egypt.',
    psychologicalAnalysis: 'Effortless Egyptian spontaneity blending warmth with biting social observation.',
  },
  'mamlaket-el-nour-radio': {
    title: 'Kingdom of Light (Radio Drama)',
    director: 'Egyptian Radio Network',
    character: 'Lead Voice Performance',
    synopsis: 'A Ramadan radio drama blending suspense and humanity across the Egyptian airwaves.',
    psychologicalAnalysis: 'Rich vocal color and theatrical pacing painting entire worlds through sound alone.',
  },
  'el-shater-2025': {
    title: 'El Shater',
    director: 'Ahmed El Gendy',
    character: 'El Meallem Samak',
    synopsis: 'An action-comedy caper packed with absurd turns and larger-than-life characters.',
    psychologicalAnalysis: 'Playful comic charisma driven by razor-sharp timing and physical humor.',
  },
  'siko-siko-2025': {
    title: 'Siko Siko',
    director: 'Omar El Mohandes',
    character: 'Hatem Harfoush',
    synopsis: 'Two cousins uncover an unexpected inheritance that drags them into a hilarious spiral.',
    psychologicalAnalysis: 'Scene-stealing satirical flair drawing on his sharp theatrical instincts.',
  },
  'el-dashash-2025': {
    title: 'El Dashash',
    director: 'Sameh Abdel Aziz',
    character: 'Dr. Awny',
    synopsis: 'A gritty social thriller following a man confronting his past in search of redemption.',
    psychologicalAnalysis: 'A renewed collaboration with Sameh Abdel Aziz showcasing volatile, unpredictable intensity.',
  },
  'asl-el-hekaya-2025': {
    title: 'The Root of the Story (Asl El Hekaya)',
    director: 'Mohamed Amin',
    character: 'The Father',
    synopsis: 'A bold social drama peeling back the hidden tensions inside a contemporary Egyptian family.',
    psychologicalAnalysis: 'Nuanced realist acting examining patriarchal control and generational fracture.',
  },
  'el-maddah-2025': {
    title: 'El Maddah: Legend of the Covenant',
    director: 'Ahmed Samir Farag',
    character: 'The Red King',
    synopsis: 'In the fifth installment, Saber El Maddah faces unprecedented supernatural trials.',
    psychologicalAnalysis: 'Commanding theatrical vocal power and mesmerizing visual presence.',
  },
  'sayed-el-nas-2025': {
    title: 'Sayed El Nas',
    director: 'Mohamed Samy',
    character: 'Roshdy Abo El Abbas',
    synopsis: 'A high-voltage Ramadan family drama driven by buried secrets and power struggles.',
    psychologicalAnalysis: 'Formidable patriarchal gravitas anchoring the entire series’ dramatic stakes.',
  },
  'esh-esh-2025': {
    title: 'Esh Esh',
    director: 'Mohamed Samy',
    character: 'Hassan (Special Appearance)',
    synopsis: 'A popular social drama following a young woman fighting to rewrite her destiny.',
    psychologicalAnalysis: 'Quiet, economical warmth proving that lasting impact never depends on screen time.',
  },
  'flight-404': {
    title: 'Flight 404',
    director: 'Hani Khalifa',
    character: 'Tarek',
    synopsis: 'Days before her pilgrimage, Ghada must raise an urgent sum by revisiting figures from her past.',
    psychologicalAnalysis: 'In a brief yet unforgettable turn, El Sawy conveys quiet weight and haunting reproach.',
    notableAward: 'Egypt’s Official Entry for the 2025 Academy Awards',
  },
  'esabet-el-max-2024': {
    title: 'The Max Gang (Esabet El Max)',
    director: 'Hossam Soliman',
    character: 'El Helw (Plastic Surgeon)',
    synopsis: 'An improvised gang embarks on a chaotic smuggling mission across the desert.',
    psychologicalAnalysis: 'A hilariously eccentric cameo proving his flair for smart, stylized comedy.',
  },
  'leh-teesha-lewahdak-2024': {
    title: 'Why Live It Alone?!',
    director: 'Hossam El Gohary',
    character: 'Omar El Shahawy',
    synopsis: 'A tender drama celebrating an unlikely friendship between a doctor and his patient.',
    psychologicalAnalysis: 'Warm, deeply moving sincerity illuminating vulnerability, humor, and loyalty.',
  },
  'waqt-edafy-2024': {
    title: 'Extra Time (Waqt Edafy)',
    director: 'Raouf El Sayed',
    character: 'Shams',
    synopsis: 'Three friends hatch a bold scheme inside a retirement home, triggering heartfelt chaos.',
    psychologicalAnalysis: 'Affectionate, witty performance pairing gentle wisdom with light humor.',
  },
  'sodfa-2024': {
    title: 'Coincidence (Sodfa)',
    director: 'Sameh Abdel Aziz',
    character: 'Fouad Mahran',
    synopsis: 'A wealthy businessman’s orderly life is upended by a spirited teacher who reveals a family secret.',
    psychologicalAnalysis: 'A lively blend of family drama and warm Egyptian social comedy.',
  },
  'shamareekh': {
    title: 'Flares (Shamareekh)',
    director: 'Amr Salama',
    character: 'Selim Ahl',
    synopsis: 'A man seeking his ruthless father’s recognition crosses paths with a lawyer fighting to survive.',
    psychologicalAnalysis: 'Aristocratic chill and paternal cruelty lending tragic stature to the thriller.',
  },
  'wesh-f-wesh-2023': {
    title: 'Face to Face (Wesh f Wesh)',
    director: 'Waleed El Halfawy',
    character: 'Galal El Nemr (Dalia’s Lawyer)',
    synopsis: 'Two families accidentally get locked in one apartment for a night of comic confrontations.',
    psychologicalAnalysis: 'Witty legal eloquence playfully channeling El Sawy’s real-life law background.',
  },
  'al-zero-2023': {
    title: 'At Zero (Al Zero)',
    director: 'Mohamed Gamal El Adl',
    character: 'Tharwat',
    synopsis: 'A desperate father ventures into a perilous underworld to afford treatment for his sick child.',
    psychologicalAnalysis: 'A cool-headed antagonist commanding fear through quiet composure.',
  },
  'moghmarat-koko-2023': {
    title: 'Koko’s Adventures',
    director: 'Ismail Farouk',
    character: 'Dr. Fawzy',
    synopsis: 'A family fantasy comedy unfolding inside a veterinary clinic seen through animals’ eyes.',
    psychologicalAnalysis: 'Joyful, playful energy tailored for family audiences.',
  },
  'shams-2023': {
    title: 'Shams',
    director: 'Moawad Ismail',
    character: 'The Father',
    synopsis: 'A young man wakes in an isolated villa searching for his missing love and fractured memory.',
    psychologicalAnalysis: 'Eerie psychological composure escalating suspense frame by frame.',
  },
  'serroh-el-batea': {
    title: 'His Eternal Secret (Serroh El Batea)',
    director: 'Khaled Youssef',
    character: 'Sheikh Selim',
    synopsis: 'Inspired by Youssef Idris, interweaving modern mystery with resistance during the French expedition.',
    psychologicalAnalysis: 'Epic folk cadence lending spiritual dignity and resolve to the character.',
  },
  'mozakerat-zog-2023': {
    title: 'Diary of a Husband',
    director: 'Tamer Nady',
    character: 'Dr. Taha Ayad',
    synopsis: 'Adapted from Ahmed Bahgat, a warm comedy-drama about midlife crisis and rediscovering love.',
    psychologicalAnalysis: 'Philosophical warmth and humor making Dr. Taha an instant audience favorite.',
  },
  'gat-salima-2023': {
    title: 'Gat Salima',
    director: 'Islam Khairy',
    character: 'Sultan Tamaan',
    synopsis: 'A young woman journeys through a magical book into a whimsical kingdom to save her brother.',
    psychologicalAnalysis: 'Delightfully theatrical comic panache brightening a Ramadan fantasy tale.',
  },
  'el-katiba-101-2023': {
    title: 'Battalion 101 (El Katiba 101)',
    director: 'Mohamed Salama',
    character: 'Sheikh Moussa',
    synopsis: 'A patriotic drama chronicling the heroism of Battalion 101 and Sinai residents.',
    psychologicalAnalysis: 'Dignified, heartfelt tribute to the resilience and honor of Sinai’s people.',
  },
  'balto-2023': {
    title: 'Lab Coat (Balto)',
    director: 'Omar El Mohandes',
    character: 'Dr. Ashraf (Guest Star)',
    synopsis: 'A newly graduated doctor unexpectedly finds himself running a rural clinic amid comic chaos.',
    psychologicalAnalysis: 'An iconic opening-episode cameo that sparked laughs across Egypt.',
  },
  'hakawy-el-sawy-radio': {
    title: 'El Sawy’s Tales (Hakawy El Sawy)',
    director: 'Nogoum FM Radio',
    character: 'Host & Storyteller',
    synopsis: 'A daily Ramadan storytelling show sharing reflections, memories, and warm Egyptian humor.',
    psychologicalAnalysis: 'Intimate vocal warmth turning each episode into a heartfelt fireside story.',
  },
  'el-bab-el-akhdar-2022': {
    title: 'The Green Door (El Bab El Akhdar)',
    director: 'Raouf Abdel Aziz',
    character: 'Dr. Abbas',
    synopsis: 'Based on Osama Anwar Okasha’s final screenplay about cultural identity and integrity in the 1990s.',
    psychologicalAnalysis: 'Thoughtful literary poise reviving the rich dialogue tradition of Okasha.',
  },
  'tamaseeh-el-nil-2022': {
    title: 'Nile Crocodiles',
    director: 'Sameh Abdel Aziz',
    character: 'Raafat El Fargany',
    synopsis: 'A comedic heist unfolds aboard a luxury Nile cruise between Luxor and Aswan.',
    psychologicalAnalysis: 'Agile situational comedy with longtime collaborator Sameh Abdel Aziz.',
  },
  'el-thamania-2022': {
    title: 'The Eight (El Thamania)',
    director: 'Ahmed Medhat',
    character: 'Nasser El Menshawy',
    synopsis: 'A betrayed operative wages an international vendetta against a ruthless criminal syndicate.',
    psychologicalAnalysis: 'Ice-cold authority grounding a global action-thriller.',
  },
  'aamel-eh-2022': {
    title: 'What Do I Do? (Aamel Eh?)',
    director: 'Ahmed Abdel Hamid',
    character: 'Abdallah El Foulany',
    synopsis: 'A 45-episode family comedy-drama about a Maspero sound engineer raising four daughters.',
    psychologicalAnalysis: 'One of his warmest, most relatable roles portraying modern Egyptian fatherhood.',
    notableAward: 'Beloved Family Hit — Acclaimed Duo with Sabreen',
  },
  'el-ekhteyar-3': {
    title: 'The Choice 3 (El Ekhteyar 3)',
    director: 'Peter Mimi',
    character: 'Khairat El Shater',
    synopsis: 'A docudrama chronicling Egypt’s pivotal political and security events of 2012–2013.',
    psychologicalAnalysis: 'Meticulous vocal restraint and disciplined physical precision.',
  },
  '200-geneh-2021': {
    title: '200 Pounds (200 Geneh)',
    director: 'Mohamed Amin',
    character: 'Mohsen',
    synopsis: 'Follows a single 200-pound banknote passing through the lives of everyday Egyptians.',
    psychologicalAnalysis: 'Quiet, poignant humanity making his vignette one of the film’s emotional anchors.',
  },
  '30-mars-2021': {
    title: 'March 30',
    director: 'Ahmed Khaled Moussa',
    character: 'Adel',
    synopsis: 'A murder mystery built on shifting perspectives and psychological deception.',
    psychologicalAnalysis: 'Masterful ambiguity heightening every twist of the investigation.',
  },
  'lel-egar': {
    title: 'For Rent (Lel Egar)',
    director: 'Islam Belal',
    character: 'Mokhtar',
    synopsis: 'In wintry Alexandria, a retired sea captain rents a room in his apartment to a mysterious tenant.',
    psychologicalAnalysis: 'Intimate, tender minimalism carrying an atmospheric chamber drama.',
  },
  'ahmed-notre-dame-2021': {
    title: 'Ahmed Notre-Dame',
    director: 'Mahmoud Karim',
    character: 'Nazmy',
    synopsis: 'A journalist impersonates a serial killer to lure out the real culprit in a zany comedy.',
    psychologicalAnalysis: 'Gleefully theatrical comic parody of classic thriller tropes.',
  },
  'cairo-kabul': {
    title: 'Cairo Kabul',
    director: 'Hossam Ali',
    character: 'Adel',
    synopsis: 'Four childhood friends from one Cairo neighborhood collide across counterterrorism, media, and extremism.',
    psychologicalAnalysis: 'Mature, layered performance torn between duty and shattered friendship.',
  },
  'elly-maloush-kebeer': {
    title: 'Elly Maloush Kebeer',
    director: 'Mostafa Fekry',
    character: 'Abed Taymour',
    synopsis: 'A woman battles to break free from a controlling marriage to a powerful tycoon.',
    psychologicalAnalysis: 'Chilling portrait of polished narcissism — one of modern Egyptian TV’s most memorable villains.',
  },
  'sandouq-el-donia-2020': {
    title: 'The World Box (Sandouq El Donia)',
    director: 'Emad El Bahat',
    character: 'Adam Hammam',
    synopsis: 'Intersecting portraits of dreams and heartbreak across downtown Cairo.',
    psychologicalAnalysis: 'Deeply empathetic intimacy capturing old Cairo’s living soul.',
  },
  'layalina-80-2020': {
    title: 'Our Nights in the 80s (Layalina 80)',
    director: 'Ahmed Saleh',
    character: 'Galal',
    synopsis: 'Set in 1981, tracing two Egyptian families forever linked after a fateful accident.',
    psychologicalAnalysis: 'Warm nostalgic charm steeped in the spirit of 1980s Cairo.',
  },
  'madrasat-el-hob-3-2020': {
    title: 'School of Love — Season 3',
    director: 'Tamer Ishak',
    character: 'Aziz Haddad ("The Auction" Story)',
    synopsis: 'A pan-Arab romantic anthology exploring love, intrigue, and human conflict.',
    psychologicalAnalysis: 'Intense emotional craft tailored to a tightly paced mini-story.',
  },
  'el-deif': {
    title: 'The Guest (El Deif)',
    director: 'Hadi El Bagoury',
    character: 'Dr. Yehia El Tigani',
    synopsis: 'A controversial thinker welcomes his daughter’s suitor to dinner, igniting an ideological standoff.',
    psychologicalAnalysis: 'A gripping cerebral tour de force exposing an intellectual’s quiet terror when tested at home.',
    notableAward: 'Audience Award — Tallinn Black Nights Film Festival',
  },
  'blue-elephant-2': {
    title: 'The Blue Elephant 2',
    director: 'Marwan Hamed',
    character: 'Dr. Sherif El Kurdy',
    synopsis: 'Dr. Yehia returns to Ward 8 West to confront a sinister new mystery.',
    psychologicalAnalysis: 'Haunting whispered intensity reconnecting the saga’s darkest threads.',
  },
  'khayal-maata-2019': {
    title: 'Scarecrow (Khayal Maata)',
    director: 'Khaled Marei',
    character: 'El Qaisar',
    synopsis: 'Old friends reunite decades after stealing Umm Kulthum’s storied brooch.',
    psychologicalAnalysis: 'Nimble comedic chemistry blending cunning with pure Egyptian charm.',
  },
  'welad-rizk-2': {
    title: 'Sons of Rizk 2',
    director: 'Tarek Al Eryan',
    character: 'Kamal',
    synopsis: 'The Rizk brothers are drawn back into Cairo’s high-stakes criminal underworld.',
    psychologicalAnalysis: 'Silent, lethal gravitas giving the action blockbuster genuine dramatic menace.',
  },
  'el-felous-2019': {
    title: 'The Money (El Felous)',
    director: 'Said El Marouk',
    character: 'Selim',
    synopsis: 'A con artist and a shadowy tycoon lock horns in a web of betrayals between Cairo and Beirut.',
    psychologicalAnalysis: 'Cool strategic poise anchoring an international heist thriller.',
  },
  'etlaooly-barra-2018': {
    title: 'Step Out of the Book (Etlaooly Barra)',
    director: 'Wael Ehsan',
    character: 'Kiki',
    synopsis: 'Characters leap off the pages of a mysterious book into a young man’s chaotic life.',
    psychologicalAnalysis: 'Exuberant absurdist comedy bursting with playful imagination.',
  },
  'karma-2018': {
    title: 'Karma',
    director: 'Khaled Youssef',
    character: 'Dr. Yassin',
    synopsis: 'Parallel lives of a wealthy businessman and a humble craftsman illuminate Egypt’s social divide.',
    psychologicalAnalysis: 'Articulate, grounded performance exploring questions of justice and identity.',
  },
  'akhlaq-el-abeed-2017': {
    title: 'Slave Morality (Akhlaq El Abeed)',
    director: 'Ayman Makram',
    character: 'Radwan El Gamal',
    synopsis: 'A businessman battling severe psychological trauma returns home to face buried family wounds.',
    psychologicalAnalysis: 'A fearless psychological lead dissecting inner collapse and resilience.',
  },
  'el-asleyeen': {
    title: 'The Originals (El Asleyeen)',
    director: 'Marwan Hamed',
    character: 'Roshdy Abaza',
    synopsis: 'An ordinary clerk is recruited into a shadowy surveillance agency claiming to preserve Egypt’s essence.',
    psychologicalAnalysis: 'Mesmerizing, philosophical calm powered by resonant vocal command.',
  },
  'heya-w-davinci': {
    title: 'She & Da Vinci',
    director: 'Abdel Aziz Hashad',
    character: 'Da Vinci',
    synopsis: 'A prominent lawyer’s reality blurs when an enigmatic painter enters her life.',
    psychologicalAnalysis: 'Surreal, poetic magnetism drawing directly on El Sawy’s artistic spirit.',
  },
  'el-saalouk-2015': {
    title: 'The Vagabond (El Saalouk)',
    director: 'Ahmed Saleh',
    character: 'Mohy',
    synopsis: 'A humble street porter stands up to a ruthless business empire with street smarts and conscience.',
    psychologicalAnalysis: 'Fiery working-class charm deeply rooted in the Egyptian street.',
  },
  'blue-elephant': {
    title: 'The Blue Elephant',
    director: 'Marwan Hamed',
    character: 'Dr. Sherif El Kurdy',
    synopsis: 'Psychiatrist Yehia Rashid returns to Abbasiya Hospital to investigate his old friend’s dark case.',
    psychologicalAnalysis: 'An unforgettable physical and psychological metamorphosis between clinical calm and haunting possession.',
    notableAward: 'Best Actor — Egyptian Film Association & Critics Awards',
    iconicQuote: '“You fail to see the truth because you seek it with your mind alone… some doors only open in the dark.”',
  },
  'el-gezeera-2': {
    title: 'The Island 2 (El Gezeera 2)',
    director: 'Sherif Arafa',
    character: 'Gen. Roshdy',
    synopsis: 'Mansour El Hefny escapes prison to reclaim his empire amid sweeping national upheaval.',
    psychologicalAnalysis: 'Weathered, complex authority revealing the toll of a decades-long rivalry.',
  },
  'tofahat-adam-2014': {
    title: 'Adam’s Apple (Tofahat Adam)',
    director: 'Ali Idris',
    character: 'Adam / Taher',
    synopsis: 'A master con artist of countless disguises plays cat-and-mouse with a relentless pursuer.',
    psychologicalAnalysis: 'A dazzling chameleon showcase switching personas seamlessly within a single series.',
  },
  'el-haramy-wel-abeet': {
    title: 'The Thief & The Fool',
    director: 'Mohamed Mostafa',
    character: 'Salah Roussy',
    synopsis: 'A ruthless hoodlum exploits his naive friend in a stark portrait of urban survival.',
    psychologicalAnalysis: 'Darkly comic ferocity balancing menace with hypnotic charisma.',
  },
  'ala-kaf-afreet-2013': {
    title: 'On a Genie’s Palm (Ala Kaf Afreet)',
    director: 'Kamal Mansour',
    character: 'Fadel Abo El Rous',
    synopsis: 'A modest outsider enters the gilded circles of corrupt tycoons after 2011.',
    psychologicalAnalysis: 'Biting social satire delivered with sharp comedic rhythm.',
  },
  'el-fagoumi': {
    title: 'El Fagoumi',
    director: 'Essam El Shamaa',
    character: 'Ahmed Fouad Negm',
    synopsis: 'The spirited biography of Egypt’s legendary vernacular poet Ahmed Fouad Negm.',
    psychologicalAnalysis: 'Rare spiritual and intellectual embodiment rooted in El Sawy’s own poetic soul.',
    notableAward: 'Special Honor — Alexandria International Film Festival',
  },
  'khatem-soleiman': {
    title: 'Solomon’s Ring (Khatem Soleiman)',
    director: 'Ahmed Abdel Hamid',
    character: 'Dr. Soleiman El Ereeny',
    synopsis: 'An upright surgeon framed by a corrupt syndicate fights to clear his name.',
    psychologicalAnalysis: 'Subtle moral evolution from idealistic healer to fiercely determined avenger.',
  },
  'el-kobar-2010': {
    title: 'The Big Shots (El Kobar)',
    director: 'Mohamed Gamal El Adl',
    character: 'Mohamed Ahmed El Hag',
    synopsis: 'An honest prosecutor takes on a powerful cartel threatening his family.',
    psychologicalAnalysis: 'Polished corporate menace masking ruthless corruption.',
  },
  'ahl-cairo': {
    title: 'People of Cairo (Ahl Cairo)',
    director: 'Mohamed Ali',
    character: 'Col. Hassan Mahfouz',
    synopsis: 'A weary, razor-sharp detective investigates a celebrity murder on her wedding night.',
    psychologicalAnalysis: 'One of Arab TV’s finest creations — mordant wit fused with aching humanity.',
    notableAward: 'Best Ramadan TV Drama Actor — 2010 Critics Polls',
  },
  'el-saffah-2009': {
    title: 'The Serial Killer (El Saffah)',
    director: 'Saad Hendawy',
    character: 'Abo Raad (Co-Screenwriter)',
    synopsis: 'Inspired by real events tracking a fugitive across Cairo and Beirut.',
    psychologicalAnalysis: 'A rare synergy of screenwriter’s insight and magnetic screen presence.',
  },
  'adrenaline-2009': {
    title: 'Adrenaline',
    director: 'Mahmoud Kamel',
    character: 'Lt. Col. Mahmoud Abo El Leil',
    synopsis: 'A medical-mystery thriller unraveling a cryptic murder inside forensic corridors.',
    psychologicalAnalysis: 'Sharp investigative intensity foreshadowing his iconic detective roles.',
  },
  'mecano-2009': {
    title: 'Mecano',
    director: 'Mahmoud Kamel',
    character: 'Waleed El Shahawy',
    synopsis: 'A devoted elder brother cares for his brilliant architect sibling suffering short-term memory loss.',
    psychologicalAnalysis: 'Tender, conflicted humanity torn between devotion and personal ambition.',
  },
  'el-farah': {
    title: 'The Wedding (El Farah)',
    director: 'Sameh Abdel Aziz',
    character: 'Zeinhem',
    synopsis: 'Over 24 hours in a Cairo alley, a staged wedding becomes a searing mirror of everyday survival.',
    psychologicalAnalysis: 'Raw tragic brilliance balancing street toughness with silent heartbreak.',
    notableAward: 'Landmark Performance of Egyptian Realist Cinema',
    iconicQuote: '“I’m no crook… I just wanted to live one day without the world breaking my back.”',
  },
  'qanoun-el-maraghy': {
    title: 'El Maraghy’s Law',
    director: 'Ahmed Abdel Hamid',
    character: 'Hesham El Maraghy',
    synopsis: 'A star attorney who defended the corrupt faces a personal tragedy that reawakens his conscience.',
    psychologicalAnalysis: 'Eloquent courtroom command enriched by El Sawy’s real-life legal training.',
    notableAward: 'Golden Award for Best Lead Actor — Arab Media Festival 2009',
  },
  'cabaret': {
    title: 'Cabaret',
    director: 'Sameh Abdel Aziz',
    character: 'Baloum',
    synopsis: 'In a single night inside a Cairo nightclub, workers’ and patrons’ fates collide.',
    psychologicalAnalysis: 'Extraordinary vocal and physical craft blending fading pride with quiet sorrow.',
    notableAward: 'Acting Excellence Award — Egyptian Cinema Awards 2008',
    iconicQuote: '“The night strips everyone bare… whoever laughs loudest usually hides the deepest ache.”',
  },
  'hassan-tayara-2008': {
    title: 'Hassan Tayara',
    director: 'Sameh Abdel Aziz',
    character: 'Amgad El Hawary',
    synopsis: 'A spirited working-class romance colliding with privilege and social barriers.',
    psychologicalAnalysis: 'The spark of his celebrated creative partnership with Sameh Abdel Aziz.',
  },
  'el-gezeera': {
    title: 'The Island (El Gezeera)',
    director: 'Sherif Arafa',
    character: 'Roshdy',
    synopsis: 'An epic Upper Egypt saga inspired by real events tracing a fierce battle over power.',
    psychologicalAnalysis: 'Cool political pragmatism sparring against towering arrogance.',
    notableAward: 'One of Egyptian Cinema’s Most Iconic Blockbusters',
  },
  'keda-reda': {
    title: 'That’s Reda (Keda Reda)',
    director: 'Ahmed Nader Galal',
    character: 'Dr. Soleiman El Halaby',
    synopsis: 'Triplets sharing one identity stumble into a scheming psychiatrist’s hilarious trap.',
    psychologicalAnalysis: 'Unforgettable comedic versatility and infectious verbal satire.',
  },
  'oyoun-w-ramad-2007': {
    title: 'Eyes & Ashes (Oyoun w Ramad)',
    director: 'Tayseer Abboud',
    character: 'Qadry',
    synopsis: 'A tense social drama exploring ambition, family rivalry, and hidden motives.',
    psychologicalAnalysis: 'A pivotal television turn paving the way for his solo Ramadan leads.',
  },
  'hend-allam-2007': {
    title: 'Who Shot Hend Allam?',
    director: 'Khaled Bahgat',
    character: 'Featured Dramatic Role',
    synopsis: 'An assassination attempt on a scientist uncovers a web of high-level intrigue.',
    psychologicalAnalysis: 'Focused dramatic authority in a classic Egyptian mystery series.',
  },
  'yacoubian-building': {
    title: 'The Yacoubian Building',
    director: 'Marwan Hamed',
    character: 'Hatem Rashid',
    synopsis: 'Adapted from Alaa Al Aswany’s novel, chronicling modern Egypt through a storied downtown building.',
    psychologicalAnalysis: 'One of Arab cinema’s bravest, most empathetic psychological portraits.',
    notableAward: 'Best Supporting Actor — Catholic Center & Critics Awards',
    iconicQuote: '“Loneliness is not an empty room — it is failing to convince your heart that anyone will stay.”',
  },
  'zarf-tareq-2006': {
    title: 'Tarek’s Circumstance (Zarf Tareq)',
    director: 'Wael Ehsan',
    character: 'Fady',
    synopsis: 'A telecom employee falls for a woman over the phone, setting off a joyful romantic comedy.',
    psychologicalAnalysis: 'Light-footed comedic flair in one of Ahmed Helmy’s beloved classics.',
  },
  'el-eyal-herbet-2006': {
    title: 'The Guys Escaped (El Eyal Herbet)',
    director: 'Magdy El Hawary',
    character: 'El Basha',
    synopsis: 'Three young friends chasing big dreams tumble into hilarious misadventures.',
    psychologicalAnalysis: 'Charismatic comic presence adding punch to a lively youth caper.',
  },
  'mohema-saaba-2006': {
    title: 'Difficult Mission (Mohema Saaba)',
    director: 'Ehab Rady',
    character: 'Adham Seif El Din',
    synopsis: 'A lawyer defending an innocent man confronts a dangerous criminal syndicate.',
    psychologicalAnalysis: 'Resolute dramatic presence in classic crime cinema.',
  },
  'nour-el-sabah-2006': {
    title: 'Morning Light (Nour El Sabah)',
    director: 'Samir Seif',
    character: 'Key Dramatic Role',
    synopsis: 'A resilient woman defends her family and principles against mounting adversity.',
    psychologicalAnalysis: 'Measured dramatic poise under veteran director Samir Seif.',
  },
  'mobarat-zawgeya-2006': {
    title: 'A Marital Match (Mobarat Zawgeya)',
    director: 'Inaam El Gritly',
    character: 'Guest Star',
    synopsis: 'Lighthearted comedic episodes exploring the quirks of Egyptian married life.',
    psychologicalAnalysis: 'Spontaneous comedic ease on the small screen.',
  },
  'abo-aly-2005': {
    title: 'Abo Aly',
    director: 'Ahmed Nader Galal',
    character: 'Officer Said El Eraqy',
    synopsis: 'A wrongly accused man goes on the run across Egypt pursued by a crooked, hilarious cop.',
    psychologicalAnalysis: 'A beloved comic villain whose catchphrases entered Egyptian pop culture.',
  },
  'ghawy-hob-2005': {
    title: 'In Love With Love (Ghawy Hob)',
    director: 'Ahmed El Badry',
    character: 'Detective',
    synopsis: 'A famous singer reunites with his childhood love amid a shadowy plot.',
    psychologicalAnalysis: 'Poised supporting turn during his mid-2000s cinematic rise.',
  },
  'donia-2005': {
    title: 'Donia',
    director: 'Jocelyne Saab',
    character: 'Hazem',
    synopsis: 'A young literature student in Cairo searches for her poetic voice and personal freedom.',
    psychologicalAnalysis: 'A daring arthouse selection aligning with his literary sensibility.',
  },
  'el-leab-fel-demagh': {
    title: 'Playing With the Mind',
    director: 'Khaled El Sawy',
    character: 'Playwright, Director & Star',
    synopsis: 'A wildly successful black-comedy satire staged at Al-Hanager Theater.',
    psychologicalAnalysis: 'The pinnacle of his independent theater vision, seamlessly breaking the fourth wall.',
    notableAward: 'Landmark Hit of Al-Hanager Independent Theater',
  },
  'el-basha-telmiz-2004': {
    title: 'El Basha Telmiz',
    director: 'Wael Ehsan',
    character: 'Gamal (Vice President)',
    synopsis: 'A young police officer goes undercover as a university student to bust a drug ring.',
    psychologicalAnalysis: 'Effortless wit helping cement his mainstream comedic appeal.',
  },
  'mahmoud-el-masry-2004': {
    title: 'Mahmoud El Masry',
    director: 'Magdy Abo Emeira',
    character: 'Kamal Hassan El Masry',
    synopsis: 'An ambitious Alexandrian rises from humble streets into business and politics.',
    psychologicalAnalysis: 'Confident screen weight holding his own alongside legend Mahmoud Abdel Aziz.',
  },
  'ashab-el-maqam-2004': {
    title: 'People of High Standing',
    director: 'Ali Abdel Khalek',
    character: 'Dramatic Role',
    synopsis: 'A social drama examining class ambition and moral compromises.',
    psychologicalAnalysis: 'Composed dramatic strength under acclaimed director Ali Abdel Khalek.',
  },
  'fagr-leilet-seif-2004': {
    title: 'Dawn of a Summer Night',
    director: 'Maged El Sherbiny',
    character: 'Refky',
    synopsis: 'Intertwining family destinies navigating ambition and loyalty.',
    psychologicalAnalysis: 'Grounded, heartfelt performance in classical Egyptian TV drama.',
  },
  'dub-incredibles-2004': {
    title: 'The Incredibles (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Mr. Incredible / Sobhy Shabar (Voice)',
    synopsis: 'A family of retired superheroes returns secretly to save the world.',
    psychologicalAnalysis: 'One of the most celebrated Disney Arabic voice roles ever recorded, fusing heroism with Egyptian dad humor.',
  },
  'finding-nemo-2003': {
    title: 'Finding Nemo (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Nigel the Pelican / Nagi (Voice)',
    synopsis: 'Pixar’s beloved ocean adventure following a father searching for his lost son.',
    psychologicalAnalysis: 'Vibrant vocal warmth infusing Nigel with unforgettable Egyptian charm.',
  },
  'dub-jungle-book-2-2003': {
    title: 'The Jungle Book 2 (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Shere Khan (Voice)',
    synopsis: 'Mowgli longs for the jungle while the vengeful tiger Shere Khan plots his return.',
    psychologicalAnalysis: 'Resonant, velvety menace crafting a regal animated villain.',
  },
  'ragol-el-aqdar-2003': {
    title: 'Man of Destiny (Ragol El Aqdar)',
    director: 'Wafiq Wagdy',
    character: 'Roman Commander Arcadius',
    synopsis: 'A historical epic chronicling Amr ibn al-As and the opening of Egypt.',
    psychologicalAnalysis: 'Commanding Classical Arabic eloquence drawn from his theatrical training.',
  },
  'zonoub-el-abreyaa-2003': {
    title: 'Sins of the Innocent',
    director: 'Khaled Bahgat',
    character: 'Dramatic Role',
    synopsis: 'Ordinary people confront the fallout of mistakes they never committed.',
    psychologicalAnalysis: 'Earnest dramatic commitment to socially conscious television.',
  },
  'shabab-online-2-2003': {
    title: 'Youth Online — Season 2',
    director: 'Hala Khalil',
    character: 'Alaa El Gerby (Ep. 19)',
    synopsis: 'Young entrepreneurs run an early internet startup amid hilarious daily encounters.',
    psychologicalAnalysis: 'Quick-witted sitcom cameo cherished by early-2000s audiences.',
  },
  'asefa-men-el-mady-2003': {
    title: 'A Storm From the Past (TV Special)',
    director: 'Inaam El Gritly',
    character: 'Yousry El Maadawy',
    synopsis: 'Long-buried family secrets resurface in a taut single-evening television drama.',
    psychologicalAnalysis: 'Crisp dramatic economy tailored to classic Egyptian TV specials.',
  },
  'qasem-amin-2002': {
    title: 'Qasem Amin',
    director: 'Inaam Mohamed Ali',
    character: 'Historical Dramatic Role',
    synopsis: 'The life of Egyptian reformer Qasem Amin and his struggle for women’s education.',
    psychologicalAnalysis: 'Cultured poise in his second collaboration with director Inaam Mohamed Ali.',
  },
  'qasr-nazar-2002': {
    title: 'Nearsightedness (Short Film)',
    director: 'Khaled El Sawy',
    character: 'Writer & Director',
    synopsis: 'A concise satirical short film examining how perspective shapes our reality.',
    psychologicalAnalysis: 'Independent filmmaking expression reflecting his dual love of writing and directing.',
  },
  'noheb-eshet-el-horreya-2001': {
    title: 'We Love Living Free',
    director: 'Adel El Aasar',
    character: 'Baher',
    synopsis: 'A social drama capturing Egyptian youths’ dreams and struggles.',
    psychologicalAnalysis: 'Restrained honesty signaling an actor poised for major stardom.',
  },
  'el-hob-masraheya-2001': {
    title: 'Love Is a Three-Act Play',
    director: 'Khaled El Sawy',
    character: 'Writer & Director',
    synopsis: 'An inventive cinematic experiment dividing a love story into three distinct theatrical acts.',
    psychologicalAnalysis: 'Blends stage architecture with intimate visual storytelling.',
  },
  'we-hayat-qalby-2000': {
    title: 'By My Heart and Joys',
    director: 'Ashraf Fahmy',
    character: 'Officer Mahmoud',
    synopsis: 'A turn-of-the-millennium romantic social drama directed by Ashraf Fahmy.',
    psychologicalAnalysis: 'Composed authority establishing his trademark poise in law-enforcement roles.',
  },
  'el-mohareboun-2000': {
    title: 'The Warriors (El Mohareboun)',
    director: 'Khaled Bahgat',
    character: 'Dramatic Role',
    synopsis: 'A turn-of-the-century social drama about integrity facing systemic adversity.',
    psychologicalAnalysis: 'Earnest dramatic grounding early in his television career.',
  },
  'dub-tigger-movie-2000': {
    title: 'The Tigger Movie (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Tigger / Namour (Voice)',
    synopsis: 'Tigger bounces across the Hundred Acre Wood searching for his family tree.',
    psychologicalAnalysis: 'Boundless, infectious joy showing remarkable vocal versatility.',
  },
  'gamal-abdel-nasser-1999': {
    title: 'Gamal Abdel Nasser',
    director: 'Anwar El Qawadry',
    character: 'Gamal Abdel Nasser',
    synopsis: 'A sweeping historical biopic tracing the life and legacy of Egypt’s late president.',
    psychologicalAnalysis: 'Commanding historical stature and rhetorical gravity in his first major film lead.',
  },
  'el-serir-1999': {
    title: 'The Dream & Other Things: The Bed',
    director: 'Ali Badrakhan',
    character: 'Gaber',
    synopsis: 'A poetic auteur drama exploring memory, dreams, and Egyptian society.',
    psychologicalAnalysis: 'Refined artistic collaboration under cinema master Ali Badrakhan.',
  },
  'umm-kulthum': {
    title: 'Umm Kulthum',
    director: 'Inaam Mohamed Ali',
    character: 'Mustafa Amin',
    synopsis: 'The landmark biographical epic celebrating Egypt’s legendary "Star of the East."',
    psychologicalAnalysis: 'His breakout television turn displaying rare dignity and classical articulation.',
  },
  'nesr-el-sharq-1999': {
    title: 'Eagle of the East (Nesr El Sharq)',
    director: 'Hossam El Din Mostafa',
    character: 'King Amalric I',
    synopsis: 'A grand historical drama recounting the era of Saladin.',
    psychologicalAnalysis: 'Stately theatrical projection in classical Arabic historical drama.',
  },
  'el-ayam-el-makhmoura': {
    title: 'The Drunken Days (Theater)',
    director: 'Khaled Galal',
    character: 'Stage Lead',
    synopsis: 'A poetic stage adaptation of Saadallah Wannous exploring love and memory.',
    psychologicalAnalysis: 'Electric harmony between El Sawy and director Khaled Galal.',
  },
  'antorio-w-kilo-batta-1998': {
    title: 'Antorio & a Kilo of Duck (Theater)',
    director: 'Khaled El Sawy',
    character: 'Playwright & Director',
    synopsis: 'A cheeky Egyptian folk parody reimagining Antony and Cleopatra.',
    psychologicalAnalysis: 'Sharp satirical deconstruction merging high culture with street humor.',
  },
  'dub-bugs-life-1998': {
    title: 'A Bug’s Life (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Hopper / Habbar (Voice)',
    synopsis: 'An inventive ant rallies circus bugs to defend his colony from tyrannical grasshoppers.',
    psychologicalAnalysis: 'A chilling, darkly sarcastic vocal turn still quoted by fans across Egypt.',
  },
  'el-milad-1997': {
    title: 'The Birth (El Milad — Theater)',
    director: 'Experimental Stage',
    character: 'Stage Lead',
    synopsis: 'An experimental 1990s play exploring renewal and existential meaning.',
    psychologicalAnalysis: 'Part of his dedicated search for philosophical stagecraft.',
  },
  'toqous-el-esharat': {
    title: 'Rituals of Signs & Transformations',
    director: 'Hassan El Wazir',
    character: 'Abdallah',
    synopsis: 'An acclaimed Egyptian National Theater staging of Saadallah Wannous’s masterpiece.',
    psychologicalAnalysis: 'Classical theatrical command on the National Theater stage.',
  },
  'qeshr-el-bondoq-1995': {
    title: 'Hazelnut Shells (Qeshr El Bondoq)',
    director: 'Khairy Beshara',
    character: 'Early Film Role',
    synopsis: 'A biting satire of consumerism and class divide sparked by an absurd hotel contest.',
    psychologicalAnalysis: 'Early immersion in Egypt’s New Realist cinema under Khairy Beshara.',
  },
  'kart-ahmar-1994': {
    title: 'Red Card (Kart Ahmar)',
    director: 'Osama El Kerdawy',
    character: 'Officer Hamed',
    synopsis: 'A 1990s social crime drama centered on justice and everyday struggles.',
    psychologicalAnalysis: 'Early screen discipline signaling his strong vocal and physical presence.',
  },
  'al-soqout-fel-haweya-1994': {
    title: 'Fall Into the Abyss',
    director: 'Ibrahim El Shaqanqiry',
    character: 'Maged',
    synopsis: 'A mid-90s cautionary drama exploring greed and family bonds.',
    psychologicalAnalysis: 'Early showcase of his gift for intense, conflicted characters.',
  },
  'operette-el-darafeel': {
    title: 'Operetta of the Dolphins (Theater)',
    director: 'Khaled El Sawy',
    character: 'Playwright & Director',
    synopsis: 'An award-winning musical satire blending colloquial poetry with stage fantasy.',
    psychologicalAnalysis: 'Early proof of his holistic talent across verse, music, and direction.',
    notableAward: 'Playwriting Creativity Award — Independent Theater',
  },
  'el-hob-fel-thalaga-1992': {
    title: 'Love in the Refrigerator',
    director: 'Said Hamed',
    character: 'Early Appearance',
    synopsis: 'An avant-garde social fantasy starring Yehia El Fakharany about frozen dreams.',
    psychologicalAnalysis: 'One of his earliest steps in bold, satirical Egyptian cinema.',
  },
  'fares-el-madina-1992': {
    title: 'Knight of the City (Fares El Madina)',
    director: 'Mohamed Khan',
    character: 'Early Appearance',
    synopsis: 'Mohamed Khan’s beloved Cairo odyssey starring Mahmoud Hemida.',
    psychologicalAnalysis: 'Valuable early experience with Mohamed Khan’s street-level realism.',
  },
  'haflat-el-maganeen': {
    title: 'Party of the Mad (Theater)',
    director: 'Khaled El Sawy',
    character: 'Playwright & Director',
    synopsis: 'A foundational absurdist work for the "Al-Haraka" independent theater troupe.',
    psychologicalAnalysis: 'First major showcase of his philosophical, darkly comic voice.',
    notableAward: 'Mahmoud Teymour Theatrical Creativity Award 1992',
  },
  'el-qanoun-la-yaaref-1991': {
    title: 'The Law Knows No Love',
    director: 'Ahmed El Nahas',
    character: 'Police Officer',
    synopsis: 'An early 1990s crime drama pitting duty against emotion.',
    psychologicalAnalysis: 'Early step forging his commanding posture before the camera.',
  },
  'keid-el-awalem-1991': {
    title: 'Scheming of the Dancers',
    director: 'Ahmed Sakr',
    character: 'Assistant Investigator',
    synopsis: 'A 1990s drama unraveling rivalries behind traditional entertainment circles.',
    psychologicalAnalysis: 'Foundational screen role during his measured rise in cinema.',
  },
  'hasal-ya-saadet-el-beh-1991': {
    title: 'Yes, Your Excellency',
    director: 'Medhat El Sebai',
    character: 'Dr. Omar',
    synopsis: 'A social satire poking fun at bureaucracy and everyday absurdities.',
    psychologicalAnalysis: 'Early blend of grounded acting and gentle social irony.',
  },
  'el-kelma-el-helwa-1991': {
    title: 'The Kind Word (TV Special)',
    director: 'Egyptian Television',
    character: 'TV Special Role',
    synopsis: 'A warm 1990s television drama celebrating empathy and family harmony.',
    psychologicalAnalysis: 'Early warm presence on classic Egyptian television.',
  },
  'naharak-abyad-1991': {
    title: 'Have a Bright Day (TV Special)',
    director: 'Egyptian Television',
    character: 'TV Special Role',
    synopsis: 'A lighthearted social comedy following an Egyptian household’s daily quirks.',
    psychologicalAnalysis: 'Early glimpse of his natural television comedy.',
  },
  'darb-el-rahba-1990': {
    title: 'Path of Dread (Darb El Rahba)',
    director: 'Ali Abdel Khalek',
    character: 'Police Officer',
    synopsis: 'A gritty early-90s suspense drama marking his big-screen debut.',
    psychologicalAnalysis: 'The historical starting point of a three-decade cinematic career.',
  },
  'ahlam-el-omr-1990': {
    title: 'Dreams of a Lifetime',
    director: 'Egyptian Television',
    character: 'Hamza',
    synopsis: 'A 1990 social drama tracing youthful ambition against hard reality.',
    psychologicalAnalysis: 'Early expressive fire hinting at the dramatic powerhouse to come.',
  },
  'el-mazad': {
    title: 'The Auction (Theater)',
    director: 'Khaled El Sawy',
    character: 'Director & Performer',
    synopsis: 'An experimental play with "Al-Haraka" examining the commodification of human values.',
    psychologicalAnalysis: 'The birthplace of his disciplined improvisational theater laboratory.',
  },
  'ostaz-kleinov-1989': {
    title: 'Professor Kleinov (Theater)',
    director: 'University & Independent Theater',
    character: 'Stage Lead',
    synopsis: 'One of Khaled El Sawy’s earliest stage performances in late-1980s independent theater.',
    psychologicalAnalysis: 'Forged his foundational stage craft prior to screen acting.',
  },
  'sowar-men-el-hayat-1988': {
    title: 'Portraits of Life: Mother of the Determined',
    director: 'Egyptian Television',
    character: 'Alia’s Son',
    synopsis: 'A touching television story celebrating maternal devotion — his first recorded TV role.',
    psychologicalAnalysis: 'The earliest television milestone preceding his stage and film triumphs.',
  },
  'dub-oliver-company-1988': {
    title: 'Oliver & Company (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Roscoe / Rosto (Voice)',
    synopsis: 'An orphaned kitten joins a clever pack of street dogs in New York City.',
    psychologicalAnalysis: 'Memorable vocal characterization rich with classic Egyptian dubbing personality.',
  },
  'el-ghafeer-1984': {
    title: 'The Watchman (El Ghafeer — Theater)',
    director: 'Khaled El Sawy',
    character: 'Playwright, Director & Actor',
    synopsis: 'His earliest comprehensive university theater production in 1984.',
    psychologicalAnalysis: 'The spark of his lifelong identity as a complete theater artist.',
  },
  'dub-fox-hound-1981': {
    title: 'The Fox and the Hound (Egyptian Arabic Dub)',
    director: 'Disney Arabic Dubbing',
    character: 'Boomer / Naqqar (Voice)',
    synopsis: 'A heartwarming tale of an unlikely childhood friendship between a fox and a hound.',
    psychologicalAnalysis: 'Playful, light-footed vocal humor brightening a timeless Disney classic.',
  },
};

export function localizeWork(work: ArtisticWork, isEn: boolean): ArtisticWork {
  if (!isEn) return work;
  const en = WORKS_EN[work.id];
  if (!en) return work;
  return {
    ...work,
    title: en.title,
    director: en.director || work.director,
    character: en.character,
    synopsis: en.synopsis || work.synopsis,
    psychologicalAnalysis: en.psychologicalAnalysis || work.psychologicalAnalysis,
    notableAward: en.notableAward || (work.notableAward ? en.notableAward : undefined),
    iconicQuote: en.iconicQuote || work.iconicQuote,
  };
}

export function localizeBook(book: LiteraryWork, isEn: boolean): LiteraryWork {
  if (!isEn) return book;
  const en = LITERARY_EN[book.id];
  if (!en) return book;
  return {
    ...book,
    title: en.title,
    publisher: en.publisher,
    synopsis: en.synopsis,
    excerptTitle: en.excerptTitle,
    excerptLines: en.excerptLines,
    criticalNote: en.criticalNote,
  };
}

export function localizeAward(award: AwardItem, isEn: boolean): AwardItem {
  if (!isEn) return award;
  const en = AWARDS_EN[award.id];
  if (!en) return award;
  return {
    ...award,
    title: en.title,
    organization: en.organization,
    workTitle: en.workTitle,
    location: en.location,
    details: en.details,
  };
}

export function localizeEvent(ev: LatestEventItem, isEn: boolean): LatestEventItem {
  if (!isEn) return ev;
  const en = EVENTS_EN[ev.id];
  if (!en) return ev;
  return {
    ...ev,
    festivalName: en.festivalName,
    edition: en.edition,
    date: en.date,
    location: en.location,
    summary: en.summary,
    highlightQuote: en.highlightQuote,
  };
}
