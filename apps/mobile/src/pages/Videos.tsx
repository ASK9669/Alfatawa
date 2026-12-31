import { useEffect, useState } from 'react'
import {
  getPrograms,
  getProgram,
  getEpisode,
} from '../services/api'
import type {
  Program,
  ProgramEpisode,
  EpisodeDetails,
} from '../services/api'
import {
  useLanguage,
  type TranslationKey,
} from '../context/LanguageContext'

function Videos() {
  const { language, t } = useLanguage()
  const [programs, setPrograms] = useState<Program[]>([])
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null)
  const [episodes, setEpisodes] = useState<ProgramEpisode[]>([])
  const [selectedEpisode, setSelectedEpisode] =
    useState<EpisodeDetails | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<TranslationKey | ''>('')

  useEffect(() => {
    getPrograms()
      .then(setPrograms)
      .catch((err) => {
        console.error(err)
        setError('loadingProgramsError')
      })
      .finally(() => setLoading(false))
  }, [])

  async function openProgram(program: Program) {
    setSelectedProgram(program)
    setSelectedEpisode(null)
    setEpisodes([])
    setError('')
    setLoading(true)

    try {
      const data = await getProgram(program.slug)
      setEpisodes(data.episodes)
    } catch (err) {
      console.error(err)
      setError('loadingProgramError')
    } finally {
      setLoading(false)
    }
  }

  async function openEpisode(number: number) {
    if (!selectedProgram) return

    setLoading(true)
    setError('')

    try {
      const data = await getEpisode(selectedProgram.slug, number)
      setSelectedEpisode(data)
    } catch (err) {
      console.error(err)
      setError('loadingVideoError')
    } finally {
      setLoading(false)
    }
  }

  function backToPrograms() {
    setSelectedProgram(null)
    setSelectedEpisode(null)
    setEpisodes([])
    setError('')
  }

  function backToEpisodes() {
    setSelectedEpisode(null)
    setError('')
  }

  return (
    <main className="content-page">
      <div className="content-page-container">
        <header className="page-heading">
          <h1>{t('programsHeading')}</h1>
          <p>{t('programsDescription')}</p>
          <div className="page-heading-line" />
        </header>

        {error && <p className="page-error">{t(error)}</p>}

        {loading && (
          <div className="page-loading">{t('loading')}</div>
        )}

        {!selectedProgram && !loading && (
          <section>
            <h2 className="page-section-title">{t('ourPrograms')}</h2>

            {programs.length === 0 ? (
              <div className="page-empty">
                {t('noPrograms')}
              </div>
            ) : (
              <div className="program-grid">
                {programs.map((program) => (
                  <button
                    type="button"
                    className="program-card"
                    key={program.slug}
                    onClick={() => openProgram(program)}
                  >
                    <span className="program-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <rect x="2" y="5" width="20" height="14" rx="4" />
                        <path d="m10 9 5 3-5 3z" />
                      </svg>
                    </span>
                    <span className="program-card-title">
                      <span
                        dir={language === 'arabic' ? 'ltr' : undefined}
                        lang="om"
                      >
                        {program.titleOromo}
                      </span>
                    </span>
                    <span
                      className="program-card-description"
                      dir={
                        language === 'arabic' && program.descriptionOromo
                          ? 'ltr'
                          : undefined
                      }
                      lang={program.descriptionOromo ? 'om' : undefined}
                    >
                      {program.descriptionOromo ||
                        t('programDescription')}
                    </span>
                    <span className="program-card-count">
                      {t('episodeCount').replace(
                        '{count}',
                        String(program.episodeCount),
                      )}
                    </span>
                    <span className="program-card-link">
                      {t('viewProgram')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {selectedProgram && !selectedEpisode && (
          <section className="content-panel">
            <button
              className="page-back-button"
              onClick={backToPrograms}
            >
              {t('back')}
            </button>

            <h2 className="page-section-title">
              <span
                dir={language === 'arabic' ? 'ltr' : undefined}
                lang="om"
              >
                {selectedProgram.titleOromo}
              </span>
            </h2>

            <p
              className="page-muted"
              dir={language === 'arabic' ? 'ltr' : undefined}
              lang="om"
            >
              {selectedProgram.descriptionOromo}
            </p>

            <h3 className="episode-heading">
              {t('episodesHeading')}
            </h3>

            {episodes.length === 0 ? (
              <div className="page-empty">
                {t('noEpisodes')}
              </div>
            ) : (
              <div className="episode-list">
                {episodes.map((episode) => (
                  <button
                    key={episode.number}
                    className="episode-item"
                    onClick={() => openEpisode(episode.number)}
                  >
                    <span className="episode-number">
                      {episode.number}
                    </span>
                    <span className="episode-title">
                      <span
                        dir={language === 'arabic' ? 'ltr' : undefined}
                        lang="om"
                      >
                        {episode.titleOromo}
                      </span>
                    </span>
                    <span className="episode-play">▶</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {selectedEpisode && (
          <section className="content-panel">
            <button
              className="page-back-button"
              onClick={backToEpisodes}
            >
              ←{' '}
              <span
                dir={language === 'arabic' ? 'ltr' : undefined}
                lang="om"
              >
                {selectedEpisode.program.titleOromo}
              </span>
            </button>

            <h2 className="page-section-title">
              <span
                dir={language === 'arabic' ? 'ltr' : undefined}
                lang="om"
              >
                {selectedEpisode.episode.titleOromo}
              </span>
            </h2>

            <p
              className="page-muted"
              dir={language === 'arabic' ? 'ltr' : undefined}
              lang="om"
            >
              {t('episode')} {selectedEpisode.episode.number} /{' '}
              {selectedEpisode.totalEpisodes}
            </p>

            <div className="episode-player-controls">
              <div className="video-frame">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                    selectedEpisode.episode.youtubeId,
                  )}`}
                  title={selectedEpisode.episode.titleOromo}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              <div className="episode-navigation">
                <button
                  className="page-secondary-button"
                  disabled={!selectedEpisode.previous}
                  onClick={() =>
                    selectedEpisode.previous &&
                    openEpisode(selectedEpisode.previous.number)
                  }
                >
                  ← {t('previousEpisode')}
                </button>

                <button
                  className="page-primary-button"
                  disabled={!selectedEpisode.next}
                  onClick={() =>
                    selectedEpisode.next &&
                    openEpisode(selectedEpisode.next.number)
                  }
                >
                  {t('nextEpisode')} →
                </button>
              </div>
            </div>

            <h3 className="episode-heading">{t('allEpisodes')}</h3>

            <div className="episode-list">
              {selectedEpisode.episodes.map((episode) => (
                <button
                  key={episode.number}
                  className={`episode-item ${
                    episode.number === selectedEpisode.episode.number
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => openEpisode(episode.number)}
                >
                  <span className="episode-number">
                    {episode.number}
                  </span>
                  <span className="episode-title">
                    <span
                      dir={language === 'arabic' ? 'ltr' : undefined}
                      lang="om"
                    >
                      {episode.titleOromo}
                    </span>
                  </span>
                  <span className="episode-play">▶</span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default Videos
