import { useEffect, useState } from "react";
import { getAbout } from "../services/api";
import type { AboutVideo, SheikhAbout } from "../services/api";

function About() {
  const [about, setAbout] = useState<SheikhAbout | null>(null);
  const [videos, setVideos] = useState<AboutVideo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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
          setError("Odeeffannoon waaʼee Sheekhaa feʼuun hin dandaʼamne.");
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
        <div className="page-loading">Odeeffannoo feʼaa jira...</div>
      </main>
    );
  }

  if (error || !about) {
    return (
      <main className="content-page">
        <div className="content-page-container">
          <p className="page-error">{error || "Odeeffannoo hin argamne."}</p>
        </div>
      </main>
    );
  }

 const photoUrl = "/doctor.jpg";

  return (
    <main className="content-page">
      <div className="content-page-container">
        <header className="page-heading">
          <p className="page-eyebrow">AL-FATAAWAA AFAAN OROMOO</p>
          <h1>Waaʼee Al-Fataawaa</h1>
          <p>Kaayyoo keenya, tajaajila keenya, fi waaʼee barsiisaa keenya.</p>
          <div className="page-heading-line" />
        </header>

        <article className="content-panel about-panel">
          <div className="about-profile">
            {photoUrl && !photoFailed ? (
              <img
                className="about-photo"
                src={photoUrl}
                alt={about.nameOromo || "Sheekhaa"}
                loading="lazy"
                onError={() => setPhotoFailed(true)}
              />
            ) : (
              <div
                className="about-photo-placeholder"
                aria-label="Suuraa hin jiru"
              >
                📖
              </div>
            )}

            <div className="about-profile-info">
              <p className="page-eyebrow">SHEEKHAA KEENYA</p>
              <h2>{about.nameOromo}</h2>

              {about.nameArabic && (
                <p className="about-arabic-name" dir="rtl" lang="ar">
                  {about.nameArabic}
                </p>
              )}
            </div>
          </div>

          {about.biographyOromo && (
            <section className="about-section">
              <h3>Seenaa jireenyaa</h3>
              <p>{about.biographyOromo}</p>
            </section>
          )}

          {about.biographyArabic && (
            <section className="about-section" dir="rtl" lang="ar">
              <h3>السيرة الذاتية</h3>
              <p className="about-arabic-text">{about.biographyArabic}</p>
            </section>
          )}

          {about.education?.length > 0 && (
            <section className="about-section">
              <h3>Barnootaa fi tajaajila</h3>
              <ul>
                {about.education.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {about.works?.length > 0 && (
            <section className="about-section">
              <h3>Hojiiwwan fi gumaacha</h3>
              <ul>
                {about.works.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {about.timeline?.length > 0 && (
            <section className="about-section">
              <h3>Seenaa yeroo</h3>

              <div className="about-timeline">
                {about.timeline.map((item, index) => {
                  const year = typeof item === "string" ? "" : item.year;
                  const description =
                    typeof item === "string" ? item : item.text;

                  return (
                    <div className="about-timeline-item" key={index}>
                      <span className="about-timeline-marker" />

                      <div className="about-timeline-content">
                        {year && (
                          <strong className="about-timeline-year">
                            {year}
                          </strong>
                        )}
                        <p>{description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </article>

        {videos.length > 0 && (
          <section className="about-videos-section">
            <h2 className="page-section-title">Viidiyoowwan waaʼee Sheekhaa</h2>

            <div className="about-videos-grid">
              {videos.map((video, index) => (
                <a
                  key={index}
                  className="about-video-card"
                  href={video.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="about-video-icon">▶</span>

                  <span className="about-video-info">
                    <strong>{video.title}</strong>
                    <small>{video.description}</small>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="about-mission">
          <h2>Kaayyoo Al-Fataawaa</h2>
          <p>
            Beekumsa Amantaa Islaamaa karaa sirrii Afaan Oromootiin hawaasa
            biraan gaʼuu, gaaffiiwwan hawaasaa irratti hubannoo sirrii uumuufi
            tajaajila fatwaa karaa salphaan hawaasaaf kennuudha.
          </p>
        </section>
      </div>
    </main>
  );
}

export default About;
