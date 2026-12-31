import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getFatwaBySlug } from '../services/api'
import { getFatwaShareUrl } from '../services/shareLinks'
import ShareButton from '../components/ShareButton'
import type { Fatwa } from '../services/api'
import {
  useLanguage,
  type TranslationKey,
} from '../context/LanguageContext'
import type { Language } from '../context/LanguageContext'

function getYouTubeId(url: string): string | null {
  try {
    const parsed = new URL(url)

    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.slice(1)
    }

    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname === '/watch') {
        return parsed.searchParams.get('v')
      }

      const match = parsed.pathname.match(/\/(embed|shorts)\/([^/]+)/)
      return match?.[2] || null
    }

    return null
  } catch {
    return null
  }
}

function formatDate(date: string | null, language: Language) {
  if (!date) return ''

  return new Date(date).toLocaleDateString(
    language === 'arabic' ? 'ar' : 'en-GB',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    },
  )
}

function FatwaDetails() {
  const { language, t } = useLanguage()
  const { slug } = useParams<{ slug: string }>()
  const [fatwa, setFatwa] = useState<Fatwa | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<TranslationKey | ''>('')

  useEffect(() => {
    if (!slug) {
      setError('fatwaNotFound')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    setFatwa(null)

    getFatwaBySlug(slug)
      .then(setFatwa)
      .catch((err) => {
        console.error('Could not load Fatwa:', err)
        setError('loadFatwaError')
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <main className="content-page">
        <div className="page-loading">{t('loadingFatwas')}</div>
      </main>
    )
  }

  if (error || !fatwa) {
    return (
      <main className="content-page">
        <div className="content-page-container">
          <p className="page-error">
            {t(error || 'fatwaNotFound')}
          </p>
          <Link className="page-back-button" to="/fatwas">
            {t('back')}
          </Link>
        </div>
      </main>
    )
  }

  const youtubeId = fatwa.youtubeUrl
    ? getYouTubeId(fatwa.youtubeUrl)
    : null

  return (
    <main className="content-page">
      <div className="content-page-container">
        <Link className="page-back-button" to="/fatwas">
          {t('back')}
        </Link>
        <ShareButton
          title={fatwa.titleOromo || fatwa.questionOromo}
          url={getFatwaShareUrl(fatwa.slug)}
        />

        <article className="content-panel fatwa-detail-panel">
          <header className="fatwa-detail-header">
            <div className="fatwa-detail-number">
              <strong>{fatwa.number}</strong>
            </div>

            {(language === 'arabic' && fatwa.titleArabic) ||
            fatwa.titleOromo ? (
              <h1
                dir={
                  language === 'arabic' && fatwa.titleArabic
                    ? 'rtl'
                    : language === 'arabic'
                      ? 'ltr'
                      : undefined
                }
                lang={language === 'arabic' && fatwa.titleArabic ? 'ar' : 'om'}
              >
                {language === 'arabic' && fatwa.titleArabic
                  ? fatwa.titleArabic
                  : fatwa.titleOromo}
              </h1>
            ) : null}

            <div className="fatwa-detail-meta">
              {fatwa.category && (
                <span
                  className="fatwa-category"
                  dir={
                    language === 'arabic' && !fatwa.category.nameArabic
                      ? 'ltr'
                      : undefined
                  }
                  lang={
                    language === 'arabic' && fatwa.category.nameArabic
                      ? 'ar'
                      : 'om'
                  }
                >
                  {language === 'arabic'
                    ? fatwa.category.nameArabic ||
                      fatwa.category.nameOromo
                    : fatwa.category.nameOromo}
                </span>
              )}

              {fatwa.publishedAt && (
                <time dateTime={fatwa.publishedAt}>
                  {formatDate(fatwa.publishedAt, language)}
                </time>
              )}
            </div>
          </header>

          <section className="fatwa-detail-section">
            <h2>{t('question')}</h2>
            <blockquote
              dir={language === 'arabic' ? 'ltr' : undefined}
              lang="om"
            >
              {fatwa.questionOromo}
            </blockquote>
          </section>

          <section className="fatwa-detail-section">
            <h2>{t('answer')}</h2>
            <div
              className="fatwa-answer"
              dir={language === 'arabic' ? 'ltr' : undefined}
              lang="om"
            >
              {fatwa.answerOromo}
            </div>
          </section>

          {youtubeId && (
            <section className="fatwa-detail-section">
              <h2>{t('watchVideo')}</h2>
              <div className="video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    youtubeId,
                  )}`}
                  title={t('videoTitle')}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </section>
          )}
        </article>

        <Link className="page-back-button" to="/fatwas">
          ← {t('otherFatwas')}
        </Link>
      </div>
    </main>
  )
}

export default FatwaDetails
