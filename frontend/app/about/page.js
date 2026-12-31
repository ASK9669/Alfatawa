import { cache, Suspense } from "react";
import { connectDB } from "@/lib/db";
import About from "@/models/About";
import { connection } from "next/server";
import { FaYoutube } from "react-icons/fa";
import { getLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import JsonLd from "@/components/JsonLd";
import { createBreadcrumbSchema, createPageMetadata, describe } from "@/lib/seo";

const getAbout = cache(async () => {
  await connection();
  await connectDB();
  return About.findOne({ key: "sheikh" }).lean();
});

export async function generateMetadata() {
  const about = await getAbout();
  const name = about?.nameOromo || "Sheekh Jibriil Qamar";
  const description =
    describe(about?.biographyOromo) ||
    "Odeeffannoo Sheekh Jibriil Qamar fi barnoota isaanii Al-Fataawaa Afaan Oromoo irratti.";

  return createPageMetadata({
    title: `Seenaa ${name}`,
    description,
    canonical: "/about",
  });
}

function normalizeAboutText(text) {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .toLowerCase();
}

const fallbackBiographyArabic =
  "وُلِد الدكتور جبريل قمر آدم سنة ١٩٧١ بالتقويم الإثيوبي (١٤٠٠هـ) في قرية أشميرة وافقا، ناحية سُودِي، بمنطقة أرسي في إقليم أوروميا، ونشأ على يد والده الحاج قمر كبير آدم ووالدته شمبا حاج حسو. وعندما بلغ سنّ التعلّم، بدأ دراسة القرآن الكريم في الحلقات القريبة من منطقته. ثم طلب علوم الشريعة، فتنقّل بين حلقات العلم في أرسي وولّو وجِمّا، ودرس التفسير والحديث والفقه والنحو والصرف وغيرها من العلوم. وبعد ذلك سافر إلى مدينة أداما للدراسة في المدارس الشرعية، والتحق بمدرسة الخلفاء الراشدين. ثم توجّه إلى السودان لمتابعة دراساته الشرعية العليا. وفي السودان أتم حفظ القرآن الكريم والدراسة الثانوية، وحصل على الدبلوم العالي والبكالوريوس في الدراسات الإسلامية، ثم الماجستير في الحديث وعلومه، كما نال الدكتوراه في الدراسات الإسلامية من جامعة الإفريقية العالمية. وإلى جانب ذلك، درس علم الحاسوب في معهد بريتش، فرع بلال. كما شارك في العديد من البرامج التدريبية والندوات المختلفة.";

const fallbackAboutListArabic = new Map(
  Object.entries({
    "Dr Jibriil Qamar Barnootaa dhuunfaa isaaniitiin alattis Biyya Sudaan keessatti hawaasa Muslimaa barsiisaa turaniiru.":
      "إلى جانب دراسته الخاصة، كان الدكتور جبريل قمر يدرّس أفراد المجتمع المسلم في السودان.",
    "University Afrikaa keessatti Gargaaaraa kolleejji Diraasaa Islaamiyyaa ta'uun tajaajilanii jiru.":
      "عمل مساعدًا في كلية الدراسات الإسلامية بالجامعة الإفريقية العالمية.",
    "University Afrikaa kolleejji Diraasaa Islaamiyyaatti barsiisaa barnoota Hadiisaafi ilmii hadiisaa ta'uun tajaajilanii jiru.":
      "درّس الحديث وعلومه في كلية الدراسات الإسلامية بالجامعة الإفريقية العالمية.",
    "Madrasaa Idilee Umar ibnu Abdulaziiz keessattis barsiisaa turanii jiru.":
      "كما عمل مدرّسًا في مدرسة عمر بن عبد العزيز الحكومية.",
    "Sagantaa barnootaa Imaamman Masjidaa, hawaasaafi Dubartootaaf kennaa turaniiru.":
      "قدّم برامج تعليمية لأئمة المساجد وأفراد المجتمع والنساء.",
    "Sagantaa Tafsiiraa, Qur’aanaa fi kitaabilee biroo masjida keessatti barsiisaa turanii jiru.":
      "قدّم دروسًا في التفسير والقرآن الكريم وكتب أخرى في المساجد.",
    "Sagantaalee Muhaadaraafi leenjii adda addaa keennaa turaniiru.":
      "قدّم محاضرات ودورات تدريبية متنوعة.",
    "Africa TV irratti Sagantaa Alfataawaa Afaaan Oromootiin Tamsaasa kallattiin kennaa turanii jiru.":
      "قدّم برنامج الفتاوى باللغة الأورومية عبر البث المباشر على قناة Africa TV.",
    "Raadiyoo Daandii waliinis Sagantaa Sagalee Alfataawaa Kennaa turaniiru.":
      "كما قدّم برنامج  الفتاوى الصوتية عبر إذاعة  راديو داندي حقا .",
    "Imaamaafi Kaxiiba Masjida Mustajiibiin (sudaan wadda-ramlii) ta'anii waggaa saddeetii oliif hojjatanii jiru.":
      "عمل إمامًا وخطيبًا في مسجد المستجيبين (ودّ رملي، السودان) لأكثر من ثماني سنوات.",
    "Pirezidaantii Koree Shuuraa, Jam'iyyaa Da’waa fi Misoomaa Hawaasa Itoophiyaa Biyya Suudaan ta'uun tajaajilaa turanii jiru.":
      "شغل منصب رئيس مجلس الشورى في جمعية الدعوة والتنمية للجالية الإثيوبية في السودان.",
    "Dr jibriil Qamar turtii waggaa 17 barnootaa , leenjiifi tajaajila hawaasa muslimaa tajaajilaa erga turanii booda bara 2013/2021 gara  Biyyaa isaanii Itiyoophiyaatti deebi'an.":
      "بعد أن أمضى الدكتور جبريل قمر اكثر من 17 عامًا في الدراسة والتدريب وخدمة المجتمع المسلم، عاد إلى وطنه إثيوبيا عام 2013/2021.",
    "Erga gara Biyyaattii deebi'anii booda Sagantaalee leenjii adda addaa  mataduree garagaraa irratti hawaasaaf , imaammaniifi du'aatotaaf, barattootaafi  dubartootaaf akkasumas sagantaalee Da'waafi Muhaadaraa kutaaalee Oromiyaa keessatti kennaa jiru .":
      "بعد عودته إلى بلاده، قدّم برامج تدريبية متنوعة في موضوعات مختلفة للمجتمع والأئمة والدعاة والطلاب والنساء، كما قدّم برامج دعوية ومحاضرات في مناطق متعددة من إقليم أوروميا.",
    "Mana Dhimmoota Islaamummaa Oromiyaatti Barreessaa Olaanaa Koree Fatwaa Oromiyaa ta'anii hojjataa jiru.":
      "يعمل أمينًا عامًا للجنة الإفتاء في إقليم أوروميا لدى المجلس الأعلى للشؤون الإسلامية في أوروميا.",
    "Universitii Imaamu Ashaafi\"iitti Itti gaafatamaa Kolleejjii Usuul addiinfi Barsiisaa Universiiti ta'anii tajaajila jiru.":
      "يعمل عميدا عن كلية أصول الدين وأستاذًا جامعيًا في جامعة الإمام الشافعي.",
    "Baankii Hojii Gamtaa Oromiyaa Damee Dhala irraa bilisaatti  Gorsaa Shari'aa ta'anii tajaajilaa jiru.":
      "يعمل مستشارًا شرعيًا في بنك أوروميا التعاوني فرع اللاربوي.",
    "Sagantaa Alfataawaa Afaan Oromootiin karaa Fooddaa Africa TV, Hamilton TV, NuuralHudaa TV, Nuur TV , Daliil TV  akkasumas karaa Chaanalii YouTube garagaraatiin kennaa turanii jiru.":
      "قدّم برنامج الفتاوى باللغة الأورومية عبر قنوات Africa TV وHamilton TV وNuuralHudaa TV وNuur TV وDaliil TV، وكذلك عبر قنوات مختلفة على YouTube facebook and tiktok.",
  }).map(([source, translation]) => [normalizeAboutText(source), translation]),
);

const fallbackTimelineArabic = new Map(
  Object.entries({
    "Walumaagalatti, Dr. Jibriil Qamar  hayyuu Islaamaa  hawaasa Muslimaatiif Fatwaalee karaa adda addaatiin, barnoota ilmii Shari'aa, muhaadaraaleefi leenjiwwan gargaraa  kennuun  tajaajilaa jiruudha. Jireenyi isaanii guutun barnoota, barsiisuu, Da'waa, leenjiifi tajaajila hawaasaaf of kennuu irratti kan hundaa'eedha. Imala barnootaa fi tajaajila hawaasaa isaanii keessatti biyyoota adda addaa keess":
      "وخلاصة القول أن الدكتور جبريل قمر عالم يخدم المجتمع المسلم بتقديم الفتاوى بوسائل مختلفة، وتعليم علوم الشريعة، وإلقاء المحاضرات وتنظيم الدورات التدريبية. وقد اعطى حياته للتعلّم والتعليم والدعوة والتدريب وخدمة المجتمع، وتنقّل في مسيرته التعليمية والخدمية بين بلدان مختلفة...",
    "Dr. Jibriil Qamar  nama beekumsa baratee qofa osoo hin taane, beekumsa argatan dhalootaaf dabarsuu fi hawaasa isaanii tajaajiluuf of kenneedha. Kaayyoon isaanii beekumsa Islaamaa sirrii, hubannoo Shari'aa fi naamusa Islaamaa hawaasa keessatti cimsuun, keessumaa dhaloota Afaan Oromoo dubbatuuf beekumsa Shari'aa afaan isaaniitiin dhiyeessuudha.":
      "الدكتور جبريل قمر  اعطى نفسه لنقل ما اكتسبه من علم إلى الأجيال وخدمة مجتمعه. ويهدف إلى ترسيخ العلم الإسلامي الصحيح وفهم الشريعة والأخلاق الإسلامية في المجتمع، ولا سيما تقديم العلوم الشرعية بلغتهم إلى الجيل الناطق بااللغة الأورومية.",
    "Kanaafuu, imalli jireenyaa fi tajaajilli isaanii fakkeenya nama barnootaaf carraaqu, beekumsa isaa hojii irra oolchu, akkasumas hawaasa isaaf bu'aa buusu ta'uun ni ibsama. Hojii isaanii kana keessatti Alfataawaa Afaan Oromoo karaa tokkoon beekumsa Shari'aa hawaasa biraan ga'uu fi gaaffiiwwan hawaasaa irratti hubannoo sirrii uumuuf gumaacha isaanii itti fufsiisaa jira.":
      "وهكذا تمثّل مسيرته في الحياة وخدمته مثالًا لمن يجتهد في طلب العلم ويعمل به وينفع مجتمعه. ومن خلال عمله في الفتاوى باللغة الأورومية، يواصل الإسهام في إيصال العلم الشرعي إلى المجتمع وتعزيز الفهم الصحيح لقضاياه.",
    "Rabbiin beekumsa isaanii keessaa barakaa haa kaaayu, hojii isaanii  irraa haa qeebalu, umrii isaanii fayyaa keessatti nuuf haa dheeressu . hawaasni Muslimaas nama beekumsa Ulamootaa fayyadamu nu haa taasisu .":
      "نسأل الله أن يبارك في علمه، ويتقبّل عمله، ويمدّ في عمره بالصحة والعافية، وأن يجعل المجتمع المسلم منتفعًا بعلم العلماء.",
  }).map(([source, translation]) => [normalizeAboutText(source), translation]),
);

function getFallbackAboutListArabic(text) {
  const normalizedText = normalizeAboutText(text);
  const exactTranslation = fallbackAboutListArabic.get(normalizedText);

  if (exactTranslation) return exactTranslation;
  if (normalizedText.includes("raadiyoo daandii waliinis")) {
    return "كما قدّم برنامج الفتاوى الصوتية عبر إذاعة  راديو داندي حقا.";
  }

  return undefined;
}

function getFallbackTimelineArabic(text) {
  const normalizedText = normalizeAboutText(text);
  const exactTranslation = fallbackTimelineArabic.get(normalizedText);

  if (exactTranslation) return exactTranslation;
  if (normalizedText.startsWith("walumaagalatti, dr. jibriil qamar")) {
    return fallbackTimelineArabic.get(
      normalizeAboutText(
        "Walumaagalatti, Dr. Jibriil Qamar hayyuu Islaamaa hawaasa Muslimaatiif Fatwaalee karaa adda addaatiin, barnoota ilmii Shari'aa, muhaadaraaleefi leenjiwwan gargaraa kennuun tajaajilaa jiruudha. Jireenyi isaanii guutun barnoota, barsiisuu, Da'waa, leenjiifi tajaajila hawaasaaf of kennuu irratti kan hundaa'eedha. Imala barnootaa fi tajaajila hawaasaa isaanii keessatti biyyoota adda addaa keess",
      ),
    );
  }

  return undefined;
}

async function AboutContent() {
  const locale = await getLocale();
  const a = await getAbout();
  if (!a) {
    return (
      <p>
        {translate(
          locale,
          "about.unavailable",
          "fuulli kun yeroo gabaaabaa keessatti gadi lakkifam",
        )}
      </p>
    );
  }
  // ...the rest of the file stays exactly the same

  const education = a.education || [];
  const works = a.works || [];
  const timeline = a.timeline || [];
  const biographyArabic = a.biographyArabic || fallbackBiographyArabic;
  const summaryOromo = `Walumaagalatti, Dr. Jibriil Qamar  hayyuu Islaamaa  hawaasa Muslimaatiif Fatwaalee karaa adda addaatiin, barnoota ilmii Shari'aa, muhaadaraaleefi leenjiwwan gargaraa  kennuun  tajaajilaa jiruudha.
 Dr. Jibriil Qamar  nama beekumsa baratee qofa osoo hin taane, beekumsa argatan dhalootaaf dabarsuu fi hawaasa isaanii tajaajiluuf of kenneedha. Kaayyoon isaanii beekumsa Islaamaa sirrii, hubannoo Shari'aa fi naamusa Islaamaa hawaasa keessatti cimsuun, keessumaa dhaloota Afaan Oromoo dubbatuuf beekumsa Shari'aa afaan isaaniitiin dhiyeessuudha.
 Hojii isaanii kana keessatti Alfataawaa Afaan Oromoo karaa tokkoon beekumsa Shari'aa hawaasa biraan ga'uu fi gaaffiiwwan hawaasaa irratti hubannoo sirrii uumuuf gumaacha isaanii itti fufsiisaa jira.
 Rabbiin beekumsa isaanii keessaa barakaa haa kaaayu, hojii isaanii  irraa haa qeebalu, umrii isaanii fayyaa keessatti nuuf haa dheeressu . hawaasni Muslimaas nama beekumsa Ulamootaa fayyadamu nu haa taasisu .`;

  return (
    <div className="space-y-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          mainEntity: {
            "@type": "Person",
            name: a.nameOromo,
            ...(a.nameArabic ? { alternateName: a.nameArabic } : {}),
            ...(a.biographyOromo
              ? { description: describe(a.biographyOromo, 500) }
              : {}),
          },
        }}
      />
      <JsonLd
        data={createBreadcrumbSchema([
          { name: "Fuula jalqabaa", path: "/" },
          { name: "Seenaa", path: "/about" },
        ])}
      />
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        {a.photoUrl && (
          <img
            src={a.photoUrl}
            alt={
              (locale === "ar" ? a.nameArabic : a.nameOromo) ||
              a.nameOromo ||
              "The Sheikh"
            }
            className="h-40 w-40 rounded-full object-cover"
          />
        )}
        <h1
          className="text-2xl font-bold"
          lang={locale === "ar" && a.nameArabic ? "ar" : "om"}
          dir={locale === "ar" && a.nameArabic ? "rtl" : "ltr"}
        >
          {(locale === "ar" ? a.nameArabic : a.nameOromo) || a.nameOromo}
        </h1>
      </div>

      {(locale === "ar" ? biographyArabic : a.biographyOromo) && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">
            {translate(locale, "about.biography", "Seenaa jireenya")}
          </h2>
          <p
            className="whitespace-pre-line text-gray-700 leading-8 text-justify"
            lang={locale === "ar" ? "ar" : "om"}
            dir={locale === "ar" ? "rtl" : "auto"}
          >
            {locale === "ar" ? biographyArabic : a.biographyOromo}
          </p>
        </section>
      )}

      {locale !== "ar" && (a.nameArabic || a.biographyArabic) && (
        <section dir="rtl" lang="ar" className="space-y-2 border-t pt-4">
          {a.nameArabic && (
            <h2 className="text-xl font-bold">{a.nameArabic}</h2>
          )}
          {a.biographyArabic && (
            <p className="whitespace-pre-line text-gray-700 leading-8 text-justify">
              {a.biographyArabic}
            </p>
          )}
        </section>
      )}

      {education.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">
            {translate(
              locale,
              "about.communitySudan",
              "Tajaajila Hawaasaa(Suudan)",
            )}
          </h2>
          <ul
            lang={locale === "ar" ? "ar" : "om"}
            dir={locale === "ar" ? "rtl" : "auto"}
            className="list-disc space-y-1 pl-5 whitespace-pre-line text-gray-700 leading-8 text-justify"
          >
            {education.map((item, i) => {
              const translatedItem =
                a.educationArabic?.[i] || getFallbackAboutListArabic(item);
              const isArabicItem = locale === "ar" && Boolean(translatedItem);

              return (
                <li
                  key={i}
                  lang={isArabicItem ? "ar" : "om"}
                  dir={isArabicItem ? "rtl" : locale === "ar" ? "ltr" : "auto"}
                >
                  {locale === "ar" ? translatedItem || item : item}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {works.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">
            {translate(
              locale,
              "about.communityEthiopia",
              "Tajaajila Hawaasaa(Itiyoophiyaa)",
            )}
          </h2>
          <ul
            lang={locale === "ar" ? "ar" : "om"}
            dir={locale === "ar" ? "rtl" : "auto"}
            className="list-disc space-y-1 pl-5 whitespace-pre-line text-gray-700 leading-8 text-justify"
          >
            {works.map((item, i) => {
              const translatedItem =
                a.worksArabic?.[i] || getFallbackAboutListArabic(item);
              const isArabicItem = locale === "ar" && Boolean(translatedItem);

              return (
                <li
                  key={i}
                  lang={isArabicItem ? "ar" : "om"}
                  dir={isArabicItem ? "rtl" : locale === "ar" ? "ltr" : "auto"}
                >
                  {locale === "ar" ? translatedItem || item : item}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {timeline.length > 0 && (
        <section className="space-y-3">
          {timeline.map((item, i) => {
            const year = typeof item === "string" ? "" : item.year;
            const text = typeof item === "string" ? item : item.text;
            const translatedText =
              (typeof item === "string" ? undefined : item.textArabic) ||
              getFallbackTimelineArabic(text);
            const isArabicText = locale === "ar" && Boolean(translatedText);

            return (
              <p
                key={i}
                className="whitespace-pre-line text-gray-700 leading-8 text-justify"
                lang={isArabicText ? "ar" : "om"}
                dir={isArabicText ? "rtl" : locale === "ar" ? "ltr" : "auto"}
              >
                {year && <strong>{year} </strong>}
                {locale === "ar" ? translatedText || text : text}
              </p>
            );
          })}
        </section>
      )}
      <p
        className="whitespace-pre-line text-gray-700 leading-8 text-justify"
        lang={locale === "ar" ? "ar" : "om"}
        dir={locale === "ar" ? "rtl" : "auto"}
      >
        {translate(locale, "about.description", summaryOromo)}
      </p>

      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {/* First video */}
        <a
          href="https://youtu.be/fUkEYT1QEII?si=grK9ck8zyoZQsF-P"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
            <FaYoutube size={30} />
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-ink group-hover:text-primary">
              {translate(
                locale,
                "about.shortBioVideo",
                "Seenaa Gabaabaa Dr Jibriil Qamar",
              )}
            </h3>
            <p
              className="mt-1 text-sm text-muted"
              lang={locale === "ar" ? "ar" : "om"}
              dir={locale === "ar" ? "rtl" : "auto"}
            >
              {translate(
                locale,
                "about.shortBioVideoDescription",
                "Africa TV waliin",
              )}
            </p>
          </div>
        </a>

        {/* Second video */}
        <a
          href="https://www.youtube.com/watch?v=ALOmFui3X8k&pp=ygUac2ltYW5uYWEgRHIgamlicm9vbCBxYW1hciA%3D"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 transition-colors group-hover:bg-red-600 group-hover:text-white">
            <FaYoutube size={30} />
          </div>

          <div className="flex-1">
            <h3 className="font-bold text-ink group-hover:text-primary">
              {translate(
                locale,
                "about.meetingVideo",
                "Simannaa Dr Jibriil Qamar",
              )}
            </h3>
            <p
              className="mt-1 text-sm text-muted"
              lang={locale === "ar" ? "ar" : "om"}
              dir={locale === "ar" ? "rtl" : "auto"}
            >
              {translate(
                locale,
                "about.meetingVideoDescription",
                "Magaalaa Adaamaatti NuralHuda TV",
              )}
            </p>
          </div>
        </a>
      </div>
    </div>
  );
}

export default async function AboutPage() {
  const locale = await getLocale();

  return (
    <main className="w-full max-w-4xl mx-auto p-6 md:p-10 bg-green-50 border border-green-200 border-l-4 border-green-500 rounded-lg shadow-md text-lg whitespace-pre-line text-gray-700 leading-8 text-justify ">
      <Suspense
        fallback={<p>{translate(locale, "about.loading", "Loading...")}</p>}
      >
        <AboutContent />
      </Suspense>
    </main>
  );
}
