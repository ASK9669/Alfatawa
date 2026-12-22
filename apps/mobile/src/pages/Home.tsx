
import { useEffect, useState } from 'react'
import '../App.css'
import { getCategories } from '../services/api'

const fallbackCategories = [
  {
    icon: '🕌',
    title: 'Ibaadaa',
    subtitle: 'Salaata, Soomana fi kkf',
    description:
      'Islaamummaa keessatti barnoota ibaadaa irratti hubannoo gahaa argachuuf.',
    slug: 'ibadaa',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Maatii',
    subtitle: 'Maatii fi Hariiroo Hawaasummaa',
    description:
      'Qajeelfama maatii, fuudhaafi heeruma hawaasa Muslimaa karaa sirrii taheen hubachuuf.',
    slug: 'maatii',
  },
  {
    icon: '🤝',
    title: "Mu'aamalaa",
    subtitle: 'Diinagdee fi Hojii Guyyaa Guyyaa',
    description:
      'Hubannoo sirrii sochii diinagdee, daldalaafi hojii guyyaa guyyaa keessatti karaa duudhaa Amantaa Islaamaa eeggateen hubachuu.',
    slug: 'muamalaa',
  },
]

const steps = [
  {
    number: '01',
    title: 'Gaafii keessan erguu',
    description:
      'Gaafii keessan karaa “Muftii Gaafadhu” jedhuun ergitu.',
  },
  {
    number: '02',
    title: 'Gaafiin keessan ilaalamuu',
    description:
      'Sheekni gaaffii keessan erga ilaalanii booda deebii qopheessu.',
  },
  {
    number: '03',
    title: 'Deebii maxxansuu',
    description:
      'Deebiin Sheekaa erga maxanfamee booda beeksifni karaa email keessanii isin qaqqaba.',
  },
  {
    number: '04',
    title: 'Deebii ilaaluu',
    description:
      'Deebii Sheekaa weebsaayitii kana irratti argachuu dandeessu.',
  },
]

const benefits = [
  {
    icon: '📚',
    title: 'Beekumsa Amantii Dabala',
    description:
      "Namni Muslimaa tokko waa'ee amantii isaa karaa sirrii taheen akka hubatuuf gargaara.",
  },
  {
    icon: '❓',
    title: 'Gaaffiiwwan Deebisa',
    description:
      'Gaaffiiwwan ibaadaa, maatii, daldalaa fi dhimma jireenyaa irratti hawaasa Muslimaa irraa ka’aniif deebii kenna.',
  },
  {
    icon: '🧭',
    title: 'Dogoggora Irraa Baraara',
    description:
      'Namni Muslimaa tokko hojii sirrii fi sirrii hin taane addaan baasee akka hubatuuf gargaara.',
  },
  {
    icon: '🤲',
    title: 'Rakkoolee Hawaasaa Fura',
    description:
      'Rakkoolee jireenya guyyaa guyyaa keessatti Muslimoonni mudatan irratti hubannoo fi qajeelfama argachuuf gargaara.',
  },
]

function Home() {
  // Start with the existing categories as a fallback.
  const [categories, setCategories] = useState(fallbackCategories)

  // Load the latest categories from the backend.
  useEffect(() => {
    getCategories()
  .then((apiCategories) => {
    console.log('BACKEND CONNECTED! Categories:', apiCategories)

    setCategories(
          apiCategories.map((apiCategory) => {
            const fallback = fallbackCategories.find(
              (category) => category.slug === apiCategory.slug
            )

            return {
              icon: fallback?.icon ?? '📚',
              title: apiCategory.nameOromo,
              subtitle: fallback?.subtitle ?? '',
              description: fallback?.description ?? '',
              slug: apiCategory.slug,
            }
          })
        )
      })
      .catch((error) => {
        console.error('Could not load categories:', error)
      })
  }, [])

  return (
    <main className="app">
      {/* Hero section */}
      <section className="hero-section">
        <div className="quran-section">
          <div className="quran-card">
            <h1 className="quran-title">
              Al-Fataawaa Afaan Oromoo
            </h1>

            <h2 className="quran-arabic" dir="rtl">
              وَمَآ أَرْسَلْنَا مِن قَبْلِكَ إِلَّا رِجَالًا
              نُّوحِىٓ إِلَيْهِمْ ۚ فَسْـَٔلُوٓا۟ أَهْلَ
              ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ
            </h2>

            <p className="quran-translation">
              "Siin duratti nama tokkoyyuu hin ergine gama
              isaatti beeksisa goonu malee, yoo kan hin beekne
              taatan Warroota beekumsa kennaman Gaafadhaa"
            </p>

            <p className="quran-reference">
              (Surah An-Nahl, 16:43)
            </p>
          </div>
        </div>

        <div className="introduction-section">
          <div className="introduction-image-wrapper">
            <img
              src="/images/Al-Fataawaa.png"
              alt="Al-Fataawaa Afaan Oromoo"
              className="introduction-image"
            />
          </div>

          <div className="introduction-content">
            <h2>
              Al-Fataawaa
              <span>Afaan Oromoo</span>
            </h2>

            <p>
              Amantiin Islaama bekumsatti nu ajaja. Ulamaa'ota
              gaafannee akka hubannu nu barsiisa. Beekumsa sirrii
              barbaaduufi dhimma amantii irratti Ulamaa'ota
              gaafatanii barachuun barbaachisaadha.

              Weebsaayitiin kun Barnoota Amantaa Islaamaa fi
              qajeelfama shari'aa Afaan Oromootiin isiniif
              dhiyeessa. Weebsayitii kana irratti gaafilee
              Shari'aa gaafachuu, Fatwaalee armaan duraa{' '}
              <strong>
                <em>Doktor Jibriil Qamar</em>
              </strong>
              iin kennaman ilaaluufi Sagantaalee Barnootaa
              akkasumas Muhaadaraaleefi gorsa gaggababoo karaa
              salphaan argachuu dandeessan.
            </p>

            <div className="introduction-actions">
              <a href="/ask" className="ask-button">
                Muftii Gaafadhu
              </a>

              <a href="/fatwas" className="fatwas-button">
                Fatawaa Dubbisi
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fatwa categories */}
      <section className="content-section categories-section" id="categories">
        <div className="section-heading">
          <span className="section-eyebrow">BARNOOTA ISLAAMAA</span>
          <h2>Ramaddii Fatwaalee</h2>
          <p>
            Weebsaayitii kana irratti Fatwaaleen ramaddii armaan
            gadiitiin qoodamu.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <a
              className="category-card"
              href={`/fatwas?category=${category.slug}`}
              key={category.slug}
            >
              <span className="category-icon" aria-hidden="true">
                {category.icon}
              </span>

              <h3>{category.title}</h3>
              <span className="category-subtitle">
                {category.subtitle}
              </span>

              <p>{category.description}</p>

              <span className="category-link">
                Fatwaalee ilaali <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="content-section process-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-eyebrow">ADEEMSA HOJII</span>
          <h2>Al-Fataawaan akkamiin hojjata?</h2>
          <p>
            Adeemsa salphaa taheen gaaffii keessan ergaa,
            deebii Ulamaa'otaa argadhaa.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Importance of fatwa */}
      <section className="content-section benefits-section" id="importance">
        <div className="section-heading">
          <span className="section-eyebrow">FAAYDAA FATWAA</span>
          <h2>Barbaachisummaa Fatwaa</h2>
          <p>
            Fatwaan beekumsa amantii fi qajeelfama jireenya
            Muslimaa keessatti gahee guddaa qaba.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <span className="benefit-icon" aria-hidden="true">
                {benefit.icon}
              </span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="app-footer">
        <h2>Al-Fataawaa Afaan Oromoo</h2>
        <p>Beekumsa Islaamaa fi qajeelfama Shari'aa.</p>
        <span>© {new Date().getFullYear()} Al-Fataawaa</span>
      </footer>
    </main>
  )
}

export default Home
