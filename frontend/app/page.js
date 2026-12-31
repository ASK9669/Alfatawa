import Link from "next/link";
import Image from "next/image";
import { getLocale } from "@/lib/locale";
import { translate } from "@/lib/messages";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Al-Fataawaa Afaan Oromoo",
  description:
    "Fatwaalee, gaaffii fi deebii Islaamaa, fi barnoota Afaan Oromootiin.",
  canonical: "/",
});

const categories = [
  {
    translationKey: "ibadah",
    slug: "ibadaa",
    icon: "☪",
    title: "Ibaadaa",
    subtitle: "Salaata,Soomanafi kkf",
    description:
      "Islaamummaa keessatti barnoota ibaadaa irratti hubanoo gahaa argachuuf.",
  },
  {
    translationKey: "family",
    slug: "maatii",
    icon: "⌂",
    title: "Maatii",
    subtitle: "Maatiifi Hariiroo Hawaasummaa",
    description:
      "Qajeelfama Maatii, fuudhaafi heeruma hawaasa Muslimaa karaa sirrii taheen hubachuuf.",
  },
  {
    translationKey: "transactions",
    slug: "muamalaa",
    icon: "⚖",
    title: "Mu'aamalaa",
    subtitle: "Diinadgeefi Hojii Guyyaa Guyyaa",
    description:
      "hubannoo sirrii Sochii diinadgdee,daldalaafi hojii guyyaa guyyaa keessatti karaa duudhaa Amantaa Islaamaa eeggateen hubachuu.",
  },
];

export default async function HomePage() {
  const locale = await getLocale();

  return (
    <main className="min-h-screen overflow-hidden bg-[#fafaf5]">
      {/* HERO SECTION */}
      <section className="relative bg-[#064e35] text-white">
        {/* QURAN VERSE */}
        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-5xl rounded-3xl border border-[#e5d4a1] bg-white px-6 py-10 text-center shadow-sm sm:px-12">
            <p className="text-sm font-bold tracking-widest text-[#a78328]">
              <span className="mt-4 inline-block rounded-md border border-red-200 bg-red-100 px-4 py-2 text-3xl font-extrabold leading-tight tracking-tight text-red-500 sm:text-3xl lg:text-6xl">
                {translate(locale, "home.testing", "SAMPLE AND TESTING PHASE")}
              </span>
            </p>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-6xl">
              {translate(locale, "home.title", "Al-Fataawaa Afaan Oromoo")}
            </h1>

            <h2
              className="mt-6 text-2xl font-bold leading-loose text-[#064e35] sm:text-4xl"
              dir="rtl"
            >
              {translate(
                locale,
                "home.verse1",
                "وَمَآ أَرْسَلْنَا مِن قَبْلِكَ إِلَّا رِجَالًا نُّوحِىٓ إِلَيْهِمْ ۚ فَسْـَٔلُوٓا۟ أَهْلَ ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ",
              )}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base  text-[#064e35] sm:text-lg">
              {translate(
                locale,
                "home.verse1Meaning",
                '"Siin duratti nama tokkoyyuu hin ergine gama isaatti beeksisa goonu malee, yoo kan hin beekne taatan Warroota beekumsa kennaman Gaafadhaa"',
              )}
            </p>

            <p className="mt-4 font-semibold text-[#a78328]">
              (Surah An-Nahl, 16:43)
            </p>
          </div>
        </section>

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div className="mx-auto w-full max-w-[480px]">
            <div className="overflow-hidden rounded-3xl border-4 border-[#d9b85b] shadow-2xl">
              <Image
                src="/Al-Fataawaa.png"
                alt="Posterii sagantaa Al-Fataawaa fi Sheekh Jibriil Qamar"
                width={1024}
                height={1024}
                priority
                className="h-auto w-full"
              />
            </div>
          </div>

          <div>
            <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {translate(locale, "home.heroTitle", "Al-Fataawaa")}
              <span className="mt-2 block text-[#e8c66b]">
                {translate(locale, "home.heroSubtitle", "Afaan Oromoo")}
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-green-50 sm:text-lg">
              {locale === "ar" ? (
                translate(locale, "home.description", "")
              ) : (
                <>
                  Amantiin Islaama bekumsatti nu ajaja. Ulamaa&apos;ota gaafannee
                  akka hubannu nu barsiisa. Beekumsa sirrii barbaaduufi dhimma
                  amantii irratti Ulamaa&apos;ota gaafatanii barahuun barbaachisaadha.
                  Weebsaayitiin kun Barnoota Amantaa Islaamaa fi qajeelfama
                  shari&apos;aa Afaan Oromootiin isiniif dhiyeessa. Weebsayitii kana
                  irratti gaafilee Shari&apos;aa gaafachuu, Fatwaalee armaan duraa{" "}
                  <strong>
                    <i>Doktor Jibriil Qamar </i>
                  </strong>
                  iin kennaman ilaaluufi Sagantaalee Barnootaa akkasumas
                  Muhaadaraaleefi gorsa gaggababoo karaa salphaan argachuu
                  dandeessan.
                </>
              )}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/ask"
                className="rounded-xl bg-[#e8c66b] px-3 py-3.5 font-bold text-[#064e35] shadow-lg transition hover:bg-[#f3d987] hover:text-black hover:shadow-xl"
              >
                {translate(locale, "home.ask", "Muftii Gaafadhu")}
              </Link>

              <Link
                href="/fatwas"
                className="rounded-xl border border-white/50 px-3 py-3.5 font-semibold text-white transition hover:bg-white/10 hover:text-[#e8c66b] hover:shadow-lg"
              >
                {translate(locale, "home.browse", "Fatawaa Dubbisi")}
              </Link>
            </div>
          </div>

          {/* Hero poster */}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[#f0f5ed] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="mt-3 text-3xl font-bold text-[#064e35]">
              {translate(locale, "home.categoriesTitle", "RAMADDII FATWAALEE")}
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              {translate(
                locale,
                "home.categoriesIntro",
                "Weebsaayitii kana irratti Fatwaaleen Ramaddii armaan gadiitiin Ramadamu",
              )}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={`/fatwas?category=${category.slug}`}
                className="group rounded-2xl border border-[#e3dfce] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#c6a84f] hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf3e9] text-3xl text-[#075c3b]">
                  {category.icon}
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#064e35]">
                  {translate(
                    locale,
                    `home.category.${category.translationKey}`,
                    category.title,
                  )}
                </h3>

                <p className="mt-1 text-sm font-medium text-[#a78328]">
                  {translate(
                    locale,
                    `home.category.${category.translationKey}Subtitle`,
                    category.subtitle,
                  )}
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {translate(
                    locale,
                    `home.category.${category.translationKey}Description`,
                    category.description,
                  )}
                </p>

                <span className="mt-6 inline-block font-semibold text-[#087443] group-hover:underline">
                  {translate(locale, "home.category.browse", "Fatwaa Ilaali")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* HOW IT WORKS */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="mt-3 text-3xl font-bold text-[#064e35]">
              {translate(locale, "home.howTitle", "Al-Fataawaan akkamiin hojjata")}
            </h2>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: translate(locale, "home.step1Title", "Gaafii keessan erguu"),
                description:
                  translate(locale, "home.step1Description", "gaafii keessan karaa Muftii gaafadhu jedhuun ergitu"),
              },
              {
                number: "02",
                title: translate(locale, "home.step2Title", "Gaafiin keessan ilaalamuu"),
                description:
                  translate(locale, "home.step2Description", "Sheekni Gaafii keessan erga ilaalanii booda deebii ni maxxansu"),
              },
              {
                number: "03",
                title: translate(locale, "home.step3Title", "Deebii Erguu"),
                description:
                  translate(locale, "home.step3Description", "Deebiin Sheekaa erga maxxanfamee booda beeksifni karaa email keessanii isin qaqqaba"),
              },
              {
                number: "04",
                title: translate(locale, "home.step4Title", "Deebii Ilaaluu"),
                description:
                  translate(locale, "home.step4Description", "Deebiin Sheekaa erga maxxanfamee booda weebsaayitii kana irratti argachuu dandeessu"),
              },
            ].map((step) => (
              <div key={step.number} className="text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#064e35] text-xl font-bold text-[#e8c66b]">
                  {step.number}
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#064e35]">
                  {step.title}
                </h3>

                <p className="mt-1 text-sm  text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANCE OF ISLAMIC KNOWLEDGE */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="mt-3 text-2xl font-bold text-[#064e35]">
              {translate(locale, "home.importanceTitle", "Barbaachisummaa Fatwaa")}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="text-3xl"></span>

              <h3 className="mt-5 font-bold text-[#064e35]">
                {translate(locale, "home.benefit1Title", "Beekumsa Amantii Dabala")}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {translate(locale, "home.benefit1Description", "Namni muslimaa tokko waa'ee amantii isaa karaa sirrii taheen akka hubatuuf gargaara.")}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="text-3xl"></span>

              <h3 className="mt-5 font-bold text-[#064e35]">
                {translate(locale, "home.benefit2Title", "Gaaffiiwwan deebisa")}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {translate(locale, "home.benefit2Description", "Gaaffiiwwan ibaadaa, maatii, daldalaa fi dhimma jireenyaa irratti hawaasa muslimaa irraa ka'aniif deebii kenna.")}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="text-3xl"></span>

              <h3 className="mt-5 font-bold text-[#064e35]">
                {translate(locale, "home.benefit3Title", "Dogoggora irraa baraara")}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {translate(locale, "home.benefit3Description", "Namni Muslimaa tokko hojii sirriifi sirrii hin taane addaan baase akka hubatuuf gargaara.")}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="text-3xl"></span>

              <h3 className="mt-5 font-bold text-[#064e35]">
                {translate(locale, "home.benefit4Title", "Rakkoolee hawaasaa fura")}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {translate(locale, "home.benefit4Description", "Rakkoolee jireenya guyyaa guyyaa keessatti Muslimoonni mudatan irratti qajeelfamaafi furmaataa ni kenna.")}
              </p>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
              <span className="text-3xl"></span>

              <h3 className="mt-5 font-bold text-[#064e35]">
                {translate(locale, "home.benefit5Title", "Qur'aanaafi Hadiisa Hubachiisa")}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {translate(locale, "home.benefit5Description", "hawaasni muslimaa qur'aana kabajamaafi Hadiisaa ergamaa rabbi (SAW) karaa sirriin akka hubatan ni taasisa")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND QURAN VERSE */}
      <section className="bg-[#064e35] px-5 py-16 text-white sm:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#e8c66b]">
            {translate(locale, "home.knowledgeTitle", "Barbaachisummaa Beekumsa Islaamaa")}
          </span>

          <h2
            className="mt-6 text-3xl font-bold leading-relaxed sm:text-4xl"
            dir="rtl"
          >
            فَلَوۡلَا نَفَرَ مِن كُلِّ فِرۡقَةٖ مِّنۡهُمۡ طَآئِفَةٞ
            لِّيَتَفَقَّهُواْ فِي ٱلدِّينِ وَلِيُنذِرُواْ قَوۡمَهُمۡ إِذَا
            رَجَعُوٓاْ إِلَيۡهِمۡ لَعَلَّهُمۡ يَحۡذَرُونَ
          </h2>

          <p className="mx-auto mt-6 max-w-3xl leading-8 text-green-50">
            {translate(locale, "home.verse2Meaning", "“Garee tokko irraa murni muraasni deemanii beekumsa Amantii Islaamaa haa baratanii,akka booda gara tuuta isaanii deebi'anii isaandinniinaniif”")}
          </p>

          <p className="mt-5 font-semibold text-[#e8c66b]">
            (Surah At-Tawbah, 9:122)
          </p>

          <div className="mx-auto mt-8 max-w-3xl border-t border-white/20 pt-8">
            <h3 className="mt-5 text-2xl leading-loose" dir="rtl">
              مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ
            </h3>

            <p className="mt-4 leading-8 text-green-50">
              “{translate(locale, "home.hadithMeaning", "nama Rabbiin Keyrii guutuu isaaf fedhe beeka diinii(faqiiha) isa taasisa")}”
            </p>

            <p className="mt-4 text-sm font-semibold text-[#e8c66b]">
              (Sahih al-Bukhari 71)
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
// sagantaaa Ukuwwaa
// aasar azzunubi
// sharhArbaiina Annawaiw
// Rahmatan Lilalamiin
// malayasau taajira jahluhu
//
