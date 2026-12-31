import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { CapacitorUpdater } from "@capgo/capacitor-updater";
import { getAbout } from "../services/api";
import SocialLinks from "../components/SocialLinks";
import type { AboutVideo, SheikhAbout } from "../services/api";
import {
  useLanguage,
  type TranslationKey,
} from "../context/LanguageContext";

function normalizeAboutText(text: string) {
  return text
    .trim()
    .replace(/\s+/g, " ")
    .replace(/\s+([.,!?;:])/g, "$1")
    .toLowerCase();
}

const fallbackBiographyArabic =
  "وُلِد الدكتور جبريل قمر آدم سنة ١٩٧١ بالتقويم الإثيوبي (١٤٠٠هـ) في قرية أشميرة وافقا، ناحية سُودِي، بمنطقة أرسي في إقليم أوروميا، ونشأ على يد والده الحاج قمر كبير آدم ووالدته شمبا حاج حسو. وعندما بلغ سنّ التعلّم، بدأ دراسة القرآن الكريم في الحلقات القريبة من منطقته. ثم طلب علوم الشريعة، فتنقّل بين حلقات العلم في أرسي وولّو وجِمّا، ودرس التفسير والحديث والفقه والنحو والصرف وغيرها من العلوم. وبعد ذلك سافر إلى مدينة أداما للدراسة في المدارس الشرعية، والتحق بمدرسة الخلفاء الراشدين. ثم توجّه إلى السودان لمتابعة دراساته الشرعية العليا. وفي السودان أتم حفظ القرآن الكريم والدراسة الثانوية، وحصل على الدبلوم العالي والبكالوريوس في الدراسات الإسلامية، ثم الماجستير في الحديث وعلومه، كما نال الدكتوراه في الدراسات الإسلامية من جامعة الإفريقية العالمية. وإلى جانب ذلك، درس علم الحاسوب في معهد بريتش، فرع بلال. كما شارك في العديد من البرامج التدريبية والندوات المختلفة.";

const fallbackAboutListArabic = new Map<string, string>(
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
  }).map(([source, translation]) => [
    normalizeAboutText(source),
    translation,
  ] as const),
);

const fallbackTimelineArabic = new Map<string, string>(
  Object.entries({
    "Walumaagalatti, Dr. Jibriil Qamar hayyuu Islaamaa hawaasa Muslimaatiif Fatwaalee karaa adda addaatiin, barnoota ilmii Shari'aa, muhaadaraaleefi leenjiwwan gargaraa kennuun tajaajilaa jiruudha. Jireenyi isaanii guutun barnoota, barsiisuu, Da'waa, leenjiifi tajaajila hawaasaaf of kennuu irratti kan hundaa'eedha. Imala barnootaa fi tajaajila hawaasaa isaanii keessatti biyyoota adda addaa keess":
      "وخلاصة القول أن الدكتور جبريل قمر عالم يخدم المجتمع المسلم بتقديم الفتاوى بوسائل مختلفة، وتعليم علوم الشريعة، وإلقاء المحاضرات وتنظيم الدورات التدريبية. وقد اعطى حياته للتعلّم والتعليم والدعوة والتدريب وخدمة المجتمع، وتنقّل في مسيرته التعليمية والخدمية بين بلدان مختلفة...",
    "Dr. Jibriil Qamar nama beekumsa baratee qofa osoo hin taane, beekumsa argatan dhalootaaf dabarsuu fi hawaasa isaanii tajaajiluuf of kenneedha. Kaayyoon isaanii beekumsa Islaamaa sirrii, hubannoo Shari'aa fi naamusa Islaamaa hawaasa keessatti cimsuun, keessumaa dhaloota Afaan Oromoo dubbatuuf beekumsa Shari'aa afaan isaaniitiin dhiyeessuudha.":
      "الدكتور جبريل قمر  اعطى نفسه لنقل ما اكتسبه من علم إلى الأجيال وخدمة مجتمعه. ويهدف إلى ترسيخ العلم الإسلامي الصحيح وفهم الشريعة والأخلاق الإسلامية في المجتمع، ولا سيما تقديم العلوم الشرعية بلغتهم إلى الجيل الناطق بااللغة الأورومية.",
    "Kanaafuu, imalli jireenyaa fi tajaajilli isaanii fakkeenya nama barnootaaf carraaqu, beekumsa isaa hojii irra oolchu, akkasumas hawaasa isaaf bu'aa buusu ta'uun ni ibsama. Hojii isaanii kana keessatti Alfataawaa Afaan Oromoo karaa tokkoon beekumsa Shari'aa hawaasa biraan ga'uu fi gaaffiiwwan hawaasaa irratti hubannoo sirrii uumuuf gumaacha isaanii itti fufsiisaa jira.":
      "وهكذا تمثّل مسيرته في الحياة وخدمته مثالًا لمن يجتهد في طلب العلم ويعمل به وينفع مجتمعه. ومن خلال عمله في الفتاوى باللغة الأورومية، يواصل الإسهام في إيصال العلم الشرعي إلى المجتمع وتعزيز الفهم الصحيح لقضاياه.",
    "Rabbiin beekumsa isaanii keessaa barakaa haa kaaayu, hojii isaanii irraa haa qeebalu, umrii isaanii fayyaa keessatti nuuf haa dheeressu. hawaasni Muslimaas nama beekumsa Ulamootaa fayyadamu nu haa taasisu.":
      "نسأل الله أن يبارك في علمه، ويتقبّل عمله، ويمدّ في عمره بالصحة والعافية، وأن يجعل المجتمع المسلم منتفعًا بعلم العلماء.",
  }).map(([source, translation]) => [
    normalizeAboutText(source),
    translation,
  ] as const),
);

function LiveUpdatesDisclosure() {
  const { language, t } = useLanguage();
  const [versions, setVersions] = useState<{
    native: string;
    bundle?: string;
  } | null>(null);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let active = true;

    void Promise.all([
      CapacitorUpdater.current(),
      CapacitorUpdater.getBuiltinVersion(),
    ])
      .then(([{ bundle }, { version }]) => {
        if (!active) return;

        setVersions({
          native: version,
          bundle: bundle.id === "builtin" ? undefined : bundle.version,
        });
      })
      .catch((error: unknown) => {
        console.error("Could not load live update versions:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      className="about-section"
      dir={language === "arabic" ? "rtl" : undefined}
      lang={language === "arabic" ? "ar" : "om"}
    >
      <h3>{t("liveUpdatesTitle")}</h3>
      <p>{t("liveUpdatesDisclosure")}</p>
      {versions && (
        <p>
          <strong>{t("appVersion")}:</strong> {versions.native}
          {versions.bundle && (
            <>
              {" · "}
              <strong>{t("liveUpdateVersion")}:</strong> {versions.bundle}
            </>
          )}
        </p>
      )}
    </section>
  );
}

function getFallbackAboutListArabic(text: string) {
  const normalizedText = normalizeAboutText(text);
  const exactTranslation = fallbackAboutListArabic.get(normalizedText);

  if (exactTranslation) return exactTranslation;
  if (normalizedText.includes("raadiyoo daandii waliinis")) {
    return "كما قدّم برنامج الفتاوى الصوتية عبر إذاعة  راديو داندي حقا.";
  }

  return undefined;
}

function About() {
  const { language, t } = useLanguage();
  const [about, setAbout] = useState<SheikhAbout | null>(null);
  const [videos, setVideos] = useState<AboutVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<TranslationKey | "">("");
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    let active = true;

    getAbout()
      .then((data) => {
        if (!active) return;

        setAbout(data.about);
        setVideos(data.videos || []);
      })
      .catch((err) => {
        console.error("About loading error:", err);

        if (active) {
          setError("loadingAboutError");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <main className="content-page">
        <div className="page-loading">{t("loadingAbout")}</div>
        <div className="content-page-container">
          <LiveUpdatesDisclosure />
        </div>
      </main>
    );
  }

  if (error || !about) {
    return (
      <main className="content-page">
        <div className="content-page-container">
          <p className="page-error">
            {t(error || "aboutNotFound")}
          </p>
          <LiveUpdatesDisclosure />
        </div>
      </main>
    );
  }

  const photoUrl = "/images/doctor-profile.webp";
  const biographyArabic = about.biographyArabic || fallbackBiographyArabic;

  return (
    <main className="content-page">
      <div className="content-page-container">
        <header className="page-heading">
          <p className="page-eyebrow">{t("quranTitle")}</p>
          <div className="page-heading-line" />
        </header>

        <article className="content-panel about-panel">
          <div className="about-profile">
            {photoUrl && !photoFailed ? (
              <img
                className="about-photo"
                src={photoUrl}
                alt={
                  language === "arabic"
                    ? about.nameArabic || about.nameOromo || t("aboutSheikh")
                    : about.nameOromo || t("aboutSheikh")
                }
                loading="lazy"
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div
                className="about-photo-placeholder"
                aria-label={t("noPhoto")}
              >
                📖
              </div>
            )}

            <div className="about-profile-info">
              {language === "arabic" && about.nameArabic ? (
                <p className="about-arabic-name" dir="rtl" lang="ar">
                  {about.nameArabic}
                </p>
              ) : (
                <h2
                  dir={language === "arabic" ? "ltr" : undefined}
                  lang="om"
                >
                  {about.nameOromo}
                </h2>
              )}
            </div>
          </div>

          {language === "arabic" && biographyArabic ? (
            <section className="about-section" dir="rtl" lang="ar">
              <h3>{t("biography")}</h3>
              <p className="about-arabic-text">{biographyArabic}</p>
            </section>
          ) : about.biographyOromo ? (
            <section className="about-section">
              <h3>{t("biography")}</h3>
              <p
                dir={language === "arabic" ? "ltr" : undefined}
                lang="om"
              >
                {about.biographyOromo}
              </p>
            </section>
          ) : null}

          {about.education?.length > 0 && (
            <section className="about-section">
              <h3>{t("sudanCommunityWork")}</h3>
              <ul>
                {about.education.map((item, index) => {
                  const translatedItem =
                    about.educationArabic?.[index] ||
                    getFallbackAboutListArabic(item);
                  const isArabicItem =
                    language === "arabic" && Boolean(translatedItem);

                  return (
                    <li
                      key={index}
                      dir={
                        isArabicItem
                          ? "rtl"
                          : language === "arabic"
                            ? "ltr"
                            : undefined
                      }
                      lang={isArabicItem ? "ar" : "om"}
                    >
                      {language === "arabic" ? translatedItem || item : item}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {about.works?.length > 0 && (
            <section className="about-section">
              <h3>{t("ethiopiaCommunityWork")}</h3>
              <ul>
                {about.works.map((item, index) => {
                  const translatedItem =
                    about.worksArabic?.[index] ||
                    getFallbackAboutListArabic(item);
                  const isArabicItem =
                    language === "arabic" && Boolean(translatedItem);

                  return (
                    <li
                      key={index}
                      dir={
                        isArabicItem
                          ? "rtl"
                          : language === "arabic"
                            ? "ltr"
                            : undefined
                      }
                      lang={isArabicItem ? "ar" : "om"}
                    >
                      {language === "arabic" ? translatedItem || item : item}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {about.timeline?.length > 0 && (
            <section className="about-section">
              <div className="about-timeline">
                {about.timeline.map((item, index) => {
                  const year = typeof item === "string" ? "" : item.year;
                  const description =
                    typeof item === "string" ? item : item.text;
                  const descriptionArabic =
                    (typeof item === "string" ? undefined : item.textArabic) ||
                    fallbackTimelineArabic.get(
                      normalizeAboutText(description),
                    );
                  const isArabicText =
                    language === "arabic" && Boolean(descriptionArabic);

                  return (
                    <div className="about-timeline-item" key={index}>
                      <span className="about-timeline-marker" />

                      <div
                        className="about-timeline-content"
                        dir={
                          isArabicText
                            ? "rtl"
                            : language === "arabic"
                              ? "ltr"
                              : undefined
                        }
                        lang={isArabicText ? "ar" : "om"}
                      >
                        {year && (
                          <strong className="about-timeline-year">
                            {year}
                          </strong>
                        )}
                        <p>
                          {isArabicText ? descriptionArabic : description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </article>

        <LiveUpdatesDisclosure />

        {videos.length > 0 && (
          <section className="about-videos-section">
            <h2 className="page-section-title">{t("aboutVideos")}</h2>

            <div className="about-videos-grid">
              {videos.map((video, index) => {
                const normalizedTitle = normalizeAboutText(video.title);
                const normalizedDescription = normalizeAboutText(
                  video.description,
                );
                const titleArabic =
                  video.titleArabic ||
                  (normalizedTitle.startsWith("seenaa gabaabaa")
                    ? "نبذة مختصرة عن الدكتور جبريل قمر"
                    : normalizedTitle.startsWith("simannaa")
                      ? "استقبال الدكتور جبريل قمر"
                      : undefined);
                const descriptionArabic =
                  video.descriptionArabic ||
                  (normalizedDescription.includes("africa tv")
                    ? "مع قناة Africa TV"
                    : normalizedDescription.includes("nuralhuda")
                      ? "قناة نور الهدى في مدينة أداما"
                      : undefined);

                return (
                  <a
                    key={index}
                    className="about-video-card"
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="about-video-icon">▶</span>

                    <span className="about-video-info">
                      <strong
                        dir={
                          language === "arabic" && titleArabic
                            ? "rtl"
                            : language === "arabic"
                              ? "ltr"
                              : undefined
                        }
                        lang={
                          language === "arabic" && titleArabic ? "ar" : "om"
                        }
                      >
                        {language === "arabic"
                          ? titleArabic || video.title
                          : video.title}
                      </strong>
                      <small
                        dir={
                          language === "arabic" && descriptionArabic
                            ? "rtl"
                            : language === "arabic"
                              ? "ltr"
                              : undefined
                        }
                        lang={
                          language === "arabic" && descriptionArabic
                            ? "ar"
                            : "om"
                        }
                      >
                        {language === "arabic"
                          ? descriptionArabic || video.description
                          : video.description}
                      </small>
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        <section className="about-mission">
          <h2>{t("mission")}</h2>
          <p>
            {t("missionDescription")}
          </p>
        </section>
        <SocialLinks />
      </div>
    </main>
  );
}

export default About;
