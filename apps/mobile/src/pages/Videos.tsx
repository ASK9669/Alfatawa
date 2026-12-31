import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getPrograms,
  getProgram,
  getEpisode,
} from '../services/api'
import type {
  Program,
  ProgramEpisode,
  EpisodeDetails,
  ProgramDetails,
} from '../services/api'
import {
  useLanguage,
  type TranslationKey,
} from '../context/LanguageContext'
import {
  getEpisodeShareUrl,
  getProgramShareUrl,
} from '../services/shareLinks'
import ShareButton from '../components/ShareButton'

function Videos() {
  const { language, t } = useLanguage()
  const navigate = useNavigate()
  const { programSlug, episodeNumber } = useParams<{
    programSlug?: string
    episodeNumber?: string
  }>()
  const routeKey = JSON.stringify([programSlug ?? '', episodeNumber ?? ''])
  const [programs, setPrograms] = useState<Program[]>([])
  const [selectedProgram, setSelectedProgram] =
    useState<ProgramDetails['program'] | null>(null)
  const [episodes, setEpisodes] = useState<ProgramEpisode[]>([])
  const [selectedEpisode, setSelectedEpisode] =
    useState<EpisodeDetails | null>(null)

  const [loadedRoute, setLoadedRoute] = useState<string | null>(null)
  const [routeError, setRouteError] = useState<{
    route: string
    message: TranslationKey
  } | null>(null)
  const loading = loadedRoute !== routeKey
  const error = routeError?.route === routeKey ? routeError.message : ''

  useEffect(() => {
    let isActive = true

    async function loadRoute() {
      try {
        if (!programSlug) {
          const data = await getPrograms()
          if (isActive) setPrograms(data)
        } else {
          const slug = programSlug
          const data = await getProgram(slug)
          if (!isActive) return

          setSelectedProgram(data.program)
          setEpisodes(data.episodes)

          if (episodeNumber) {
            const number = Number(episodeNumber)
            if (!Number.isSafeInteger(number) || number < 1) {
              throw new Error('Invalid episode number in app link.')
            }

            const episode = await getEpisode(slug, number)
            if (isActive) setSelectedEpisode(episode)
          }
        }
      } catch (err) {
        console.error(err)
        if (isActive) {
          setRouteError({
            route: routeKey,
            message: !programSlug
              ? 'loadingProgramsError'
              : episodeNumber
                ? 'loadingVideoError'
                : 'loadingProgramError',
          })
        }
      } finally {
        if (isActive) setLoadedRoute(routeKey)
      }
    }

    void loadRoute()

    return () => {
      isActive = false
    }
  }, [programSlug, episodeNumber, routeKey])

  function openProgram(program: Program) {
    navigate(`/youtube/${encodeURIComponent(program.slug)}`)
  }

  function openEpisode(number: number) {
    if (!selectedProgram) return
    navigate(
      `/youtube/${encodeURIComponent(selectedProgram.slug)}/${number}`,
    )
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

        {!programSlug && !loading && (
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

        {programSlug &&
          !episodeNumber &&
          selectedProgram?.slug === programSlug &&
          !loading && (
            <section className="content-panel">
              <button
                className="page-back-button"
                onClick={() => navigate('/videos')}
              >
                {t('back')}
              </button>
              <ShareButton
                title={selectedProgram.titleOromo}
                url={getProgramShareUrl(selectedProgram.slug)}
              />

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

        {programSlug &&
          episodeNumber &&
          selectedEpisode?.program.slug === programSlug &&
          String(selectedEpisode.episode.number) === episodeNumber &&
          !loading && (
            <section className="content-panel">
              <button
                className="page-back-button"
                onClick={() =>
                  navigate(
                    `/youtube/${encodeURIComponent(selectedEpisode.program.slug)}`,
                  )
                }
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
            <ShareButton
              title={selectedEpisode.episode.titleOromo}
              url={getEpisodeShareUrl(
                selectedEpisode.program.slug,
                selectedEpisode.episode.number,
              )}
            />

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
