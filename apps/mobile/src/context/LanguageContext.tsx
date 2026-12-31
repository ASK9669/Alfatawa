import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

const messages = {
  oromo: {
    home: 'Mana',
    fatwas: 'Fatwaalee',
    askMufti: 'Muftii Gaafadhu',
    videos: 'Viidiyoo',
    about: 'Seenaa',
    lightMode: 'Gara ifaatti jijjiiri',
    darkMode: 'Gara dukkanaatti jijjiiri',
    lightModeTitle: 'Ifa',
    darkModeTitle: 'Dukkana',
    switchToArabic: 'العربية',
    switchToOromo: 'Afaan Oromoo',
    appTitle: 'Al-Fataawaa',
    appSubtitle: 'Dr Jibriil Qamar',
    quranTitle: 'Al-Fataawaa Afaan Oromoo',
    quranReference: '(Surah An-Nahl, 16:43)',
    quranTranslation: '"Siin duratti nama tokkoyyuu hin ergine gama isaatti beeksisa goonu malee, yoo kan hin beekne taatan Warroota beekumsa kennaman Gaafadhaa"',
    introductionTitle: 'Al-Fataawaa',
    languageName: 'Afaan Oromoo',
    introduction:
      "Amantiin Islaama beekumsatti nu ajaja. Ulamaa'ota gaafannee akka hubannu nu barsiisa. Beekumsa sirrii barbaaduufi dhimma amantii irratti Ulamaa'ota gaafatanii barachuun barbaachisaadha. Weebsaayitiin kun Barnoota Amantaa Islaamaa fi qajeelfama shari'aa Afaan Oromootiin isiniif dhiyeessa. Weebsayitii kana irratti gaafilee Shari'aa gaafachuu, Fatwaalee armaan duraa Doktor Jibriil Qamar iin kennaman ilaaluufi Sagantaalee Barnootaa, Muhaadaraaleefi gorsa gaggababoo karaa salphaan akka argachuu dandeessan isin gargaara.",
    askButton: 'Muftii Gaafadhu',
    readFatwas: 'Fatawaa Dubbisi',
    categoriesHeading: 'Ramaddii Fatwaalee',
    categoriesDescription:
      'Weebsaayitii kana irratti Fatwaaleen ramaddii armaan gadiitiin qoodamu.',
    categoryWorship: 'Ibaadaa',
    categoryWorshipSubtitle: 'Salaata, Soomana fi kkf',
    categoryWorshipDescription:
      'Islaamummaa keessatti barnoota ibaadaa irratti hubannoo gahaa argachuuf.',
    categoryFamily: 'Maatii',
    categoryFamilySubtitle: 'Maatii fi Hariiroo Hawaasummaa',
    categoryFamilyDescription:
      'Qajeelfama maatii, fuudhaafi heeruma hawaasa Muslimaa karaa sirrii taheen hubachuuf.',
    categoryTransactions: "Mu'aamalaa",
    categoryTransactionsSubtitle: 'Diinagdee fi Hojii Guyyaa Guyyaa',
    categoryTransactionsDescription:
      'Hubannoo sirrii sochii diinagdee, daldalaafi hojii guyyaa guyyaa keessatti karaa duudhaa Amantaa Islaamaa eeggateen hubachuu.',
    viewFatwas: 'Fatwaalee ilaali',
    categoryNotAvailable: 'Ramaddii Fatwaa',
    howItWorks: 'Al-Fataawaan akkamiin hojjata?',
    howItWorksDescription:
      "Adeemsa salphaa taheen gaaffii keessan ergaa, deebii Ulamaa'otaa argadhaa.",
    stepSendTitle: 'Gaafii keessan erguu',
    stepSendDescription:
      'Gaafii keessan karaa “Muftii Gaafadhu” jedhuun ergitu.',
    stepReviewTitle: 'Gaafiin keessan ilaalamuu',
    stepReviewDescription:
      'Sheekni gaaffii keessan erga ilaalanii booda deebii qopheessu.',
    stepPublishTitle: 'Deebii maxxansuu',
    stepPublishDescription:
      'Deebiin Sheekaa erga maxanfamee booda beeksifni karaa email keessanii isin qaqqaba.',
    stepReadTitle: 'Deebii ilaaluu',
    stepReadDescription:
      'Deebii Sheekaa weebsaayitii kana irratti argachuu dandeessu.',
    importanceHeading: 'Barbaachisummaa Fatwaa',
    importanceDescription:
      'Fatwaan beekumsa amantii fi qajeelfama jireenya Muslimaa keessatti gahee guddaa qaba.',
    benefitKnowledgeTitle: 'Beekumsa Amantii Dabala',
    benefitKnowledge:
      "Namni Muslimaa tokko waa'ee amantii isaa karaa sirrii taheen akka hubatuuf gargaara.",
    benefitAnswersTitle: 'Gaaffiiwwan Deebisa',
    benefitAnswers:
      'Gaaffiiwwan ibaadaa, maatii, daldalaa fi dhimma jireenyaa irratti hawaasa Muslimaa irraa ka’aniif deebii kenna.',
    benefitGuidanceTitle: 'Dogoggora Irraa Baraara',
    benefitGuidance:
      'Namni Muslimaa tokko hojii sirrii fi sirrii hin taane addaan baasee akka hubatuuf gargaara.',
    benefitCommunityTitle: 'Rakkoolee Hawaasaa Fura',
    benefitCommunity:
      'Rakkoolee jireenya guyyaa guyyaa keessatti Muslimoonni mudatan irratti hubannoo fi qajeelfama argachuuf gargaara.',
    footerDescription: "Beekumsa Islaamaa fi qajeelfama Shari'aa.",
    socialMedia: 'Miidiyaalee hawaasaa',
    socialMediaTitle: 'Miidiyaalee hawaasaa Dr jibriil Qamar',
    socialMediaLinks: 'Hidhamtoota miidiyaalee hawaasaa',
    searchPlaceholder:
      'fatwaa lakkoofsaan ykn jechaan barbaadi',
    searchFatwas: 'Fatwaalee barbaadi',
    allFatwas: 'Fatwaalee Hunda',
    showAll: 'hundaa laali',
    fatwaCount: 'Fatwaa',
    searchFor: 'Jecha kanaaf barbaaddee',
    clear: 'haqi',
    loadingFatwas: "Fatwaalee fe'aa jira...",
    loadFatwasError: "Fatwaalee fe'uun hin danda'amne.",
    noFatwaFound: 'Fatwaa hin argamne',
    tryAnotherSearch: 'Jecha biraa yaali. Fatwaan barbaadde hin argamne.',
    noFatwasInCategory: 'Ramaddii kana keessatti ammaaf Fatwaan hin jiru.',
    viewAllFatwas: 'Fatwaa Hunda Laali',
    readFatwa: 'Fatwaa Dubbisi',
    fatwaNumber: 'Fatwaa #{number}',
    fatwaPages: 'Fuulota Fatwaa',
    previous: 'Duraan',
    next: 'Itti aanu',
    page: 'Fuula',
    of: 'kan',
    back: 'Bahi',
    fatwaNotFound: 'Fatwaan hin argamne.',
    loadFatwaError: 'Fatwaa kana feʼuun hin dandaʼamne.',
    question: 'Gaaffii',
    answer: 'Deebii',
    watchVideo: 'Viidiyoo ilaalchisee',
    videoTitle: 'Viidiyoo Fatwaa',
    otherFatwas: 'Fatwaalee biroo ilaali',
    questionRecordingUnsupported:
      'Meeshaan galmee sagalee hin deeggaru.',
    recordingTooLarge:
      'Galmeen sagalee 2 MB caale. Maaloo yeroo gabaabaa irra deebiʼi.',
    microphoneError: 'Maaykirofoonii fayyadamuun hin dandaʼamne.',
    questionMinLength: 'Gaaffii kee yoo xiqqaate qubee 5 barreessi.',
    recordQuestionFirst: 'Gaaffii kee iira deebiin waraabi.',
    questionSentError:
      'Gaaffii erguun hin dandaʼamne. Intarneetii kee ilaali.',
    success: 'Milkaaʼeera!',
    questionSent: 'Gaaffiin kee milkaaʼinaan ergameera. Galatoomi.',
    emailFollowup:
      'Gaaffiin kee ilaalamee deebiin isaa karaa email keetiin si qaqqaba.',
    askAnotherQuestion: 'Gaaffii biraa gaafadhu',
    askByTextOrVoice:
      'Gaaffii kee karaa barreeffamaa ykn sagaleetiin gaafadhu.',
    written: 'Barreeffamaan',
    spoken: 'Sagaleen',
    writeQuestion: 'Gaafii kee barreessi',
    questionPlaceholder: 'Gaaffii kee asitti barreessi...',
    recordQuestion: 'Gaaffii kee waraabi',
    recording: 'Sagaleen waraabamaa jira...',
    recordingReady: 'Waraabni kee qophaaʼeera',
    recordQuestionByVoice: 'Gaaffii kee sagaleen waraabi',
    minutesTwo: 'daqiiqaa 2',
    stop: 'Dhaabi',
    startRecording: 'Waraabuu jalqabi',
    recordingDuration: 'Waraabni: {seconds} sekondii',
    audioUnavailable: 'Sagalee kana dhaggeeffachuun hin dandaʼamne.',
    retry: 'Irra deebiʼi',
    emailOptional: 'Email (dirqama miti)',
    notifyByEmail: 'Deebiin karaa Emailii na beeksisaa.',
    sending: 'Ergaa jira...',
    sendQuestion: 'Gaaffii ergi',
    askFooter:
      'gaafileen keessan erga ilaalamanii booda deebiin Dr jibriil Qamariin ni laatama . sana booda deebiin isaa karaa email keessaniin isin qaqqaba',
    programsHeading: 'Sagantaalee You Tube',
    programsDescription:
      'Sagantaalee Barnootaafi Muhaadaaraalee Dr jibriil Qamar',
    loading: 'Maaloo eegaa...',
    ourPrograms: 'Sagantaalee keenya',
    noPrograms: 'Ammaaf sagantaan hin jiru.',
    programDescription: 'Sagantaa barnoota Islaamaa',
    episodeCount: 'kutaa {count} qaba',
    viewProgram: 'Sagantaa ilaali',
    episodesHeading: 'Kutaalee sagantaa kanaa',
    noEpisodes: 'Sagantaan kun kutaa hin qabu.',
    episode: 'Kutaa',
    previousEpisode: 'Kutaa duraa',
    nextEpisode: 'Kutaa itti aanu',
    allEpisodes: 'Kutaalee hunda',
    loadingProgramsError: "Sagantaalee feʼuun hin dandaʼamne.",
    loadingProgramError: "Sagantaa kana feʼuun hin dandaʼamne.",
    loadingVideoError: "Viidiyoo kana feʼuun hin dandaʼamne.",
    loadingAbout: 'Odeeffannoo feʼaa jira...',
    loadingAboutError:
      'Odeeffannoon waaʼee Sheekhaa feʼuun hin dandaʼamne.',
    aboutNotFound: 'Odeeffannoo hin argamne.',
    aboutSheikh: 'Sheekhaa',
    noPhoto: 'Suuraa hin jiru',
    biography: 'Seenaa jireenyaa',
    sudanCommunityWork: 'Tajaajila Hawaasaa (Suudan)',
    ethiopiaCommunityWork: 'Tajaajila Hawaasaa (Itiyoophiyaa)',
    aboutVideos: 'Viidiyoowwan waaʼee Sheekhaa',
    mission: 'Kaayyoo Al-Fataawaa',
    missionDescription:
      'Beekumsa Amantaa Islaamaa karaa sirrii Afaan Oromootiin hawaasa biraan gaʼuu, gaaffiiwwan hawaasaa irratti hubannoo sirrii uumuufi tajaajila fatwaa karaa salphaan hawaasaaf kennuudha.',
    liveUpdatesTitle: 'Fooyya’iinsa kallattii',
    liveUpdatesDisclosure:
      'Appiin Al-Fataawaa sirreeffama dogoggoraa fi fooyya’iinsa xixiqqaa yeroo haaromsi App Store ykn Google Play hin baane geessuuf Capgo fayyadama. Fooyya’iinsi kallattii qabiyyee weebii appii kanaa qofa jijjiira. Amaloonni haaraan fi hayyamoonni haaraan haaromsa store tiin gadhiifamu barbaadu.',
    appVersion: 'Gosa appii',
    liveUpdateVersion: 'Gosa fooyya’iinsaa',
    share: 'Qoodi',
    linkCopied: 'Hidhamiinsi garagalfameera.',
    shareFailed: 'Hidhamiinsa kana qooduun hin dandaʼamne.',
  },
  arabic: {
    home: 'الرئيسية',
    fatwas: 'الفتاوى',
    askMufti: 'اسأل المفتي',
    videos: 'الفيديوهات',
    about: 'السيرة',
    lightMode: 'التبديل إلى الوضع الفاتح',
    darkMode: 'التبديل إلى الوضع الداكن',
    lightModeTitle: 'الوضع الفاتح',
    darkModeTitle: 'الوضع الداكن',
    switchToArabic: 'العربية',
    switchToOromo: 'Afaan Oromoo',
    appTitle: 'الفتاوى',
    appSubtitle: 'الدكتور جبريل قمر',
    quranTitle: 'الفتاوى باللغة الأورومية',
    quranReference: '(سورة النحل، ١٦:٤٣)',
    quranTranslation:
      '«وما أرسلنا في السابقين قبلك -أيها الرسول- إلا رسلًا من الرجال لا من الملائكة، نوحي إليهم، وإن كنتم لا تصدقون بذلك فاسألوا أهل الكتب السابقة، يخبروكم أن الأنبياء كانوا بشرًا، إن كنتم لا تعلمون أنهم بشر.',
    introductionTitle: 'الفتاوى',
    languageName: 'اللغة الأورومية',
    introduction:
      'يدعونا الإسلام إلى طلب العلم، ويعلّمنا أن نسأل العلماء لنتفقه في ديننا. ومن المهم طلب العلم الصحيح وسؤال العلماء عن أمور الدين. يقدم هذا الموقع دروسًا في العقيدة الإسلامية وإرشادات شرعية باللغة الأورومية، كما يتيح لكم إرسال الأسئلة الشرعية والاطلاع على فتاوى الدكتور جبريل قمر، ومتابعة الدروس والمحاضرات والنصائح بسهولة.',
    askButton: 'اسأل المفتي',
    readFatwas: 'تصفح الفتاوى',
    categoriesHeading: 'أقسام الفتاوى',
    categoriesDescription: 'تُصنَّف الفتاوى في هذا الموقع ضمن الأقسام التالية.',
    categoryWorship: 'العبادات',
    categoryWorshipSubtitle: 'الصلاة والصيام وغيرها',
    categoryWorshipDescription:
      'للحصول على فهم كافٍ لأحكام العبادات في الإسلام.',
    categoryFamily: 'الأسرة',
    categoryFamilySubtitle: 'الأسرة والعلاقات الاجتماعية',
    categoryFamilyDescription:
      'إرشادات لفهم شؤون الأسرة والزواج في المجتمع المسلم على الوجه الصحيح.',
    categoryTransactions: 'المعاملات',
    categoryTransactionsSubtitle: 'الاقتصاد وشؤون الحياة اليومية',
    categoryTransactionsDescription:
      'فهم صحيح للاقتصاد والتجارة وشؤون الحياة اليومية وفق تعاليم الإسلام.',
    viewFatwas: 'عرض الفتاوى',
    categoryNotAvailable: 'قسم الفتاوى',
    howItWorks: 'كيف تعمل الفتاوى؟',
    howItWorksDescription:
      'أرسل سؤالك بخطوات بسيطة واحصل على إجابة من العلماء.',
    stepSendTitle: 'إرسال السؤال',
    stepSendDescription: 'أرسل سؤالك عبر خيار «اسأل المفتي».',
    stepReviewTitle: 'مراجعة السؤال',
    stepReviewDescription: 'يراجع الشيخ سؤالك ثم يُعد الإجابة.',
    stepPublishTitle: 'نشر الإجابة',
    stepPublishDescription:
      'بعد نشر إجابة الشيخ، يصلك إشعار عبر بريدك الإلكتروني.',
    stepReadTitle: 'قراءة الإجابة',
    stepReadDescription: 'يمكنك الاطلاع على إجابة الشيخ في هذا الموقع.',
    importanceHeading: 'أهمية الفتوى',
    importanceDescription:
      'للفتوى دور مهم في العلم بالدين والإرشاد في حياة المسلم.',
    benefitKnowledgeTitle: 'زيادة المعرفة الدينية',
    benefitKnowledge:
      'تساعد المسلم على فهم دينه فهمًا صحيحًا.',
    benefitAnswersTitle: 'الإجابة عن الأسئلة',
    benefitAnswers:
      'تجيب عن أسئلة المجتمع المسلم في العبادات والأسرة والتجارة وشؤون الحياة.',
    benefitGuidanceTitle: 'الوقاية من الخطأ',
    benefitGuidance:
      'تساعد المسلم على التمييز بين العمل الصحيح والخطأ.',
    benefitCommunityTitle: 'معالجة قضايا المجتمع',
    benefitCommunity:
      'تقدم الفهم والإرشاد للمشكلات التي يواجهها المسلمون في حياتهم اليومية.',
    footerDescription: 'العلم الإسلامي والإرشاد الشرعي.',
    socialMedia: 'وسائل التواصل الاجتماعي',
    socialMediaTitle: 'حسابات الدكتور جبريل قمر على مواقع التواصل',
    socialMediaLinks: 'روابط وسائل التواصل الاجتماعي',
    searchPlaceholder: 'ابحث عن فتوى برقمها أو بكلمة',
    searchFatwas: 'البحث في الفتاوى',
    allFatwas: 'جميع الفتاوى',
    showAll: 'عرض الكل',
    fatwaCount: 'فتوى',
    searchFor: 'نتائج البحث عن',
    clear: 'مسح',
    loadingFatwas: 'جارٍ تحميل الفتاوى...',
    loadFatwasError: 'تعذر تحميل الفتاوى.',
    noFatwaFound: 'لم يتم العثور على فتوى',
    tryAnotherSearch: 'جرّب كلمة أخرى. لم نعثر على الفتوى المطلوبة.',
    noFatwasInCategory: 'لا توجد فتاوى في هذا القسم حاليًا.',
    viewAllFatwas: 'عرض جميع الفتاوى',
    readFatwa: 'اقرأ الفتوى',
    fatwaNumber: 'الفتوى رقم {number}',
    fatwaPages: 'صفحات الفتاوى',
    previous: 'السابق',
    next: 'التالي',
    page: 'الصفحة',
    of: 'من',
    back: 'رجوع',
    fatwaNotFound: 'لم يتم العثور على الفتوى.',
    loadFatwaError: 'تعذر تحميل هذه الفتوى.',
    question: 'السؤال',
    answer: 'الإجابة',
    watchVideo: 'فيديو توضيحي',
    videoTitle: 'فيديو الفتوى',
    otherFatwas: 'عرض فتاوى أخرى',
    questionRecordingUnsupported: 'هذا الجهاز لا يدعم تسجيل الصوت.',
    recordingTooLarge:
      'تجاوز حجم التسجيل الصوتي 2 ميغابايت. يُرجى تسجيل مقطع أقصر.',
    microphoneError: 'تعذر استخدام الميكروفون.',
    questionMinLength: 'اكتب سؤالك في خمسة أحرف على الأقل.',
    recordQuestionFirst: 'سجّل سؤالك أولًا.',
    questionSentError: 'تعذر إرسال السؤال. تحقق من اتصالك بالإنترنت.',
    success: 'تم بنجاح!',
    questionSent: 'تم إرسال سؤالك بنجاح. شكرًا لك.',
    emailFollowup:
      'ستتم مراجعة سؤالك وإرسال الإجابة إليك عبر البريد الإلكتروني.',
    askAnotherQuestion: 'اسأل سؤالًا آخر',
    askByTextOrVoice: 'أرسل سؤالك كتابةً أو بصوتك.',
    written: 'كتابةً',
    spoken: 'صوتيًا',
    writeQuestion: 'اكتب سؤالك',
    questionPlaceholder: 'اكتب سؤالك هنا...',
    recordQuestion: 'سجّل سؤالك',
    recording: 'جارٍ تسجيل الصوت...',
    recordingReady: 'تسجيلك جاهز',
    recordQuestionByVoice: 'سجّل سؤالك بصوتك',
    minutesTwo: 'دقيقتان',
    stop: 'إيقاف',
    startRecording: 'بدء التسجيل',
    recordingDuration: 'مدة التسجيل: {seconds} ثانية',
    audioUnavailable: 'تعذر تشغيل هذا التسجيل الصوتي.',
    retry: 'إعادة التسجيل',
    emailOptional: 'البريد الإلكتروني (اختياري)',
    notifyByEmail: 'أرسل إليّ الإجابة عبر البريد الإلكتروني.',
    sending: 'جارٍ الإرسال...',
    sendQuestion: 'إرسال السؤال',
    askFooter:
      'بعد مراجعة أسئلتكم، يجيب عنها الدكتور جبريل قمر، ثم تصلكم الإجابة عبر البريد الإلكتروني.',
    programsHeading: 'برامج يوتيوب',
    programsDescription: 'الدروس والمحاضرات العلمية للدكتور جبريل قمر',
    loading: 'يرجى الانتظار...',
    ourPrograms: 'برامجنا',
    noPrograms: 'لا توجد برامج حاليًا.',
    programDescription: 'برنامج في تعليم الإسلام',
    episodeCount: 'يضم {count} حلقة',
    viewProgram: 'عرض البرنامج',
    episodesHeading: 'حلقات هذا البرنامج',
    noEpisodes: 'لا توجد حلقات لهذا البرنامج.',
    episode: 'الحلقة',
    previousEpisode: 'الحلقة السابقة',
    nextEpisode: 'الحلقة التالية',
    allEpisodes: 'جميع الحلقات',
    loadingProgramsError: 'تعذر تحميل البرامج.',
    loadingProgramError: 'تعذر تحميل هذا البرنامج.',
    loadingVideoError: 'تعذر تحميل هذا الفيديو.',
    loadingAbout: 'جارٍ تحميل المعلومات...',
    loadingAboutError: 'تعذر تحميل معلومات الشيخ.',
    aboutNotFound: 'لم يتم العثور على المعلومات.',
    aboutSheikh: 'الشيخ',
    noPhoto: 'لا توجد صورة',
    biography: 'السيرة الذاتية',
    sudanCommunityWork: 'العمل المجتمعي (السودان)',
    ethiopiaCommunityWork: 'العمل المجتمعي (إثيوبيا)',
    aboutVideos: 'فيديوهات عن الشيخ',
    mission: 'رسالة الفتاوى',
    missionDescription:
      'إيصال العلم الشرعي الصحيح إلى المجتمع باللغة الأورومية، ونشر الفهم الصحيح لقضايا المجتمع، وتقديم خدمة الإفتاء بيسر.',
    liveUpdatesTitle: 'التحديثات المباشرة',
    liveUpdatesDisclosure:
      'يستخدم تطبيق الفتاوى خدمة Capgo لإيصال إصلاحات الأخطاء والتحسينات البسيطة بين إصدارات App Store وGoogle Play. تقتصر التحديثات المباشرة على محتوى الويب داخل التطبيق؛ أما الميزات الجديدة والأذونات فتصل عبر تحديث من المتجر.',
    appVersion: 'إصدار التطبيق',
    liveUpdateVersion: 'إصدار التحديث المباشر',
    share: 'مشاركة',
    linkCopied: 'تم نسخ الرابط.',
    shareFailed: 'تعذرت مشاركة الرابط.',
  },
} as const

export type Language = keyof typeof messages
export type TranslationKey = keyof typeof messages.oromo

interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  t: (key: TranslationKey) => string
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('alfataawaa-language')
    return savedLanguage === 'arabic' ? 'arabic' : 'oromo'
  })

  useEffect(() => {
    document.documentElement.lang = language === 'arabic' ? 'ar' : 'om'
    document.documentElement.dir = language === 'arabic' ? 'rtl' : 'ltr'
    localStorage.setItem('alfataawaa-language', language)
  }, [language])

  const t = (key: TranslationKey) => messages[language][key]

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }

  return context
}
