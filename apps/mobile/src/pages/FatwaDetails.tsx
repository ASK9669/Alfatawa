import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getFatwaBySlug } from '../services/api'
import type { Fatwa } from '../services/api'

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

function formatDate(date: string | null) {
  if (!date) return ''

  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function FatwaDetails() {
  const { slug } = useParams<{ slug: string }>()
  const [fatwa, setFatwa] = useState<Fatwa | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!slug) {
      setError('Fatwaan hin argamne.')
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
        setError('Fatwaa kana feʼuun hin dandaʼamne.')
      })
      .finally(() => setLoading(false))
  }, [slug])

  if (loading) {
    return (
      <main className="content-page">
        <div className="page-loading">Fatwaa feʼaa jira...</div>
      </main>
    )
  }

  if (error || !fatwa) {
    return (
      <main className="content-page">
        <div className="content-page-container">
          <p className="page-error">
            {error || 'Fatwaan hin argamne.'}
          </p>
          <Link className="page-back-button" to="/fatwas">
            ← Gara Fatwaaleetti deebiʼi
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
          ← Gara Fatwaaleetti deebiʼi
        </Link>

        <article className="content-panel fatwa-detail-panel">
          <header className="fatwa-detail-header">
            <div className="fatwa-detail-number">
              <span>Lakk:</span>
              <strong>{fatwa.number}</strong>
            </div>

            {fatwa.titleOromo && (
              <h1>{fatwa.titleOromo}</h1>
            )}

            {fatwa.titleArabic && (
              <h2 className="fatwa-detail-arabic" dir="rtl" lang="ar">
                {fatwa.titleArabic}
              </h2>
            )}

            <div className="fatwa-detail-meta">
              {fatwa.category && (
                <span className="fatwa-category">
                  {fatwa.category.nameOromo}
                </span>
              )}

              {fatwa.publishedAt && (
                <time dateTime={fatwa.publishedAt}>
                  {formatDate(fatwa.publishedAt)}
                </time>
              )}
            </div>
          </header>

          <section className="fatwa-detail-section">
            <h2>Gaaffii</h2>
            <blockquote>{fatwa.questionOromo}</blockquote>
          </section>

          <section className="fatwa-detail-section">
            <h2>Deebii</h2>
            <div className="fatwa-answer">
              {fatwa.answerOromo}
            </div>
          </section>

          {youtubeId && (
            <section className="fatwa-detail-section">
              <h2>Viidiyoo ilaalchisee</h2>
              <div className="video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    youtubeId,
                  )}`}
                  title="Viidiyoo Fatwaa"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </section>
          )}
        </article>

        <Link className="page-back-button" to="/fatwas">
          ← Fatwaalee biroo ilaali
        </Link>
      </div>
    </main>
  )
}

export default FatwaDetails
