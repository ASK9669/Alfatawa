
import { useEffect, useState } from 'react'
import '../App.css'
import SocialLinks from '../components/SocialLinks'
import { getCategories } from '../services/api'
import { useLanguage, type TranslationKey } from '../context/LanguageContext'

type HomeCategory = {
  icon: string
  title: string
  titleArabic?: string
  subtitle: string
  subtitleKey?: TranslationKey
  description: string
  descriptionKey?: TranslationKey
  slug: string
}

const fallbackCategories: HomeCategory[] = [
  {
    icon: '🕌',
    title: 'Ibaadaa',
    titleArabic: 'العبادات',
    subtitle: 'Salaata, Soomana fi kkf',
    subtitleKey: 'categoryWorshipSubtitle',
    description:
      'Islaamummaa keessatti barnoota ibaadaa irratti hubannoo gahaa argachuuf.',
    descriptionKey: 'categoryWorshipDescription',
    slug: 'ibadaa',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Maatii',
    titleArabic: 'الأسرة',
    subtitle: 'Maatii fi Hariiroo Hawaasummaa',
    subtitleKey: 'categoryFamilySubtitle',
    description:
      'Qajeelfama maatii, fuudhaafi heeruma hawaasa Muslimaa karaa sirrii taheen hubachuuf.',
    descriptionKey: 'categoryFamilyDescription',
    slug: 'maatii',
  },
  {
    icon: '🤝',
    title: "Mu'aamalaa",
    titleArabic: 'المعاملات',
    subtitle: 'Diinagdee fi Hojii Guyyaa Guyyaa',
    subtitleKey: 'categoryTransactionsSubtitle',
    description:
      'Hubannoo sirrii sochii diinagdee, daldalaafi hojii guyyaa guyyaa keessatti karaa duudhaa Amantaa Islaamaa eeggateen hubachuu.',
    descriptionKey: 'categoryTransactionsDescription',
    slug: 'muamalaa',
  },
]

const steps: Array<{
  number: string
  title: TranslationKey
  description: TranslationKey
}> = [
  {
    number: '01',
    title: 'stepSendTitle',
    description: 'stepSendDescription',
  },
  {
    number: '02',
    title: 'stepReviewTitle',
    description: 'stepReviewDescription',
  },
  {
    number: '03',
    title: 'stepPublishTitle',
    description: 'stepPublishDescription',
  },
  {
    number: '04',
    title: 'stepReadTitle',
    description: 'stepReadDescription',
  },
]

const benefits: Array<{
  icon: string
  title: TranslationKey
  description: TranslationKey
}> = [
  {
    icon: '📚',
    title: 'benefitKnowledgeTitle',
    description: 'benefitKnowledge',
  },
  {
    icon: '❓',
    title: 'benefitAnswersTitle',
    description: 'benefitAnswers',
  },
  {
    icon: '🧭',
    title: 'benefitGuidanceTitle',
    description: 'benefitGuidance',
  },
  {
    icon: '🤲',
    title: 'benefitCommunityTitle',
    description: 'benefitCommunity',
  },
]

function Home() {
  const { language, t } = useLanguage()
  // Start with the existing categories as a fallback.
  const [categories, setCategories] = useState<HomeCategory[]>(fallbackCategories)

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
              titleArabic: apiCategory.nameArabic ?? fallback?.titleArabic,
              subtitle: fallback?.subtitle ?? '',
              subtitleKey: fallback?.subtitleKey,
              description: fallback?.description ?? '',
              descriptionKey: fallback?.descriptionKey,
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
              {t('quranTitle')}
            </h1>

            <h2 className="quran-arabic" dir="rtl">
              وَمَآ أَرْسَلْنَا مِن قَبْلِكَ إِلَّا رِجَالًا
              نُّوحِىٓ إِلَيْهِمْ ۚ فَسْـَٔلُوٓا۟ أَهْلَ
              ٱلذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ
            </h2>

            <p className="quran-translation">
              {t('quranTranslation')}
            </p>

            <p className="quran-reference">
              {t('quranReference')}
            </p>
          </div>
        </div>

        <div className="introduction-section">
          <div className="introduction-image-wrapper">
            <img
              src="/images/Al-Fataawaa.png"
              alt={t('quranTitle')}
              className="introduction-image"
            />
          </div>

          <div className="introduction-content">
            <h2>
              {t('introductionTitle')}
              <span>{t('languageName')}</span>
            </h2>

            <p>{t('introduction')}</p>

            <div className="introduction-actions">
              <a href="/ask" className="ask-button">
                {t('askButton')}
              </a>

              <a href="/fatwas" className="fatwas-button">
                {t('readFatwas')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fatwa categories */}
      <section className="content-section categories-section" id="categories">
        <div className="section-heading">
          <h2>{t('categoriesHeading')}</h2>
          <p>{t('categoriesDescription')}</p>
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

              <h3
                dir={
                  language === 'arabic' && !category.titleArabic
                    ? 'ltr'
                    : undefined
                }
                lang={
                  language === 'arabic' && category.titleArabic ? 'ar' : 'om'
                }
              >
                {language === 'arabic'
                  ? category.titleArabic ?? category.title
                  : category.title}
              </h3>
              <span className="category-subtitle">
                {category.subtitleKey ? t(category.subtitleKey) : category.subtitle}
              </span>

              <p>
                {category.descriptionKey
                  ? t(category.descriptionKey)
                  : category.description}
              </p>

              <span className="category-link">
                {t('viewFatwas')} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="content-section process-section" id="how-it-works">
        <div className="section-heading">
          <h2>{t('howItWorks')}</h2>
          <p>{t('howItWorksDescription')}</p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.description)}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Importance of fatwa */}
      <section className="content-section benefits-section" id="importance">
        <div className="section-heading">
          <h2>{t('importanceHeading')}</h2>
          <p>{t('importanceDescription')}</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <span className="benefit-icon" aria-hidden="true">
                {benefit.icon}
              </span>
              <h3>{t(benefit.title)}</h3>
              <p>{t(benefit.description)}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="app-footer">
        <h2>{t('quranTitle')}</h2>
        <p>{t('footerDescription')}</p>
        <span>© {new Date().getFullYear()} Al-Fataawaa</span>
        <SocialLinks />
      </footer>
    </main>
  )
}

export default Home
