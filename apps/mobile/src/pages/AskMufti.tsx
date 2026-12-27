import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitTextQuestion, submitVoiceQuestion } from "../services/api";
import { useLanguage } from "../context/LanguageContext";

type Mode = "text" | "voice";
type Status = "idle" | "recording" | "sending" | "done" | "error";

interface Recording {
  blob: Blob;
  seconds: number;
}

const MAX_SECONDS = 120;
const MAX_BYTES = 2 * 1024 * 1024;

function AskMufti() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("text");
  const [text, setText] = useState("");
  const [email, setEmail] = useState("");
  const [notify, setNotify] = useState(true);
  const [website, setWebsite] = useState("");
  const [recording, setRecording] = useState<Recording | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startTimeRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!recording) {
      setPreviewUrl("");
      return;
    }

    const url = URL.createObjectURL(recording.blob);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [recording]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function stopRecording() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
    }
  }

  async function startRecording() {
    try {
      setMessage("");
      setRecording(null);
      setRecordingSeconds(0);

      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error(t("questionRecordingUnsupported"));
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const mimeTypes = [
        "audio/webm;codecs=opus",
        "audio/ogg;codecs=opus",
        "audio/mp4",
      ];

      const mimeType = mimeTypes.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );

      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );

      recorderRef.current = recorder;
      chunksRef.current = [];
      startTimeRef.current = Date.now();

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const seconds = Math.max(
          1,
          Math.round((Date.now() - startTimeRef.current) / 1000),
        );

        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setStatus("idle");

        if (blob.size > MAX_BYTES) {
          setRecording(null);
          setMessage(
            t("recordingTooLarge"),
          );
          setStatus("error");
          return;
        }

        setRecording({ blob, seconds });
      };

      recorder.start();
      setStatus("recording");

      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);

        setRecordingSeconds(elapsed);

        if (elapsed >= MAX_SECONDS) {
          stopRecording();
        }
      }, 500);
    } catch (error) {
      console.error("Microphone error:", error);
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : t("microphoneError"),
      );
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (mode === "text" && text.trim().length < 5) {
      setStatus("error");
      setMessage(t("questionMinLength"));
      return;
    }

    if (mode === "voice" && !recording) {
      setStatus("error");
      setMessage(t("recordQuestionFirst"));
      return;
    }

    setStatus("sending");

    try {
      if (mode === "voice" && recording) {
        await submitVoiceQuestion(
          recording.blob,
          recording.seconds,
          email.trim(),
          notify,
          website,
        );
      } else {
        await submitTextQuestion({
          question: text.trim(),
          email: email.trim(),
          notify,
          website,
        });
      }

      setStatus("done");
      setText("");
      setEmail("");
      setNotify(true);
      setWebsite("");
      setRecording(null);
      setRecordingSeconds(0);
    } catch (error) {
      console.error("Question submission error:", error);
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : t("questionSentError"),
      );
    }
  }

  function chooseMode(nextMode: Mode) {
    if (status === "recording") stopRecording();

    setMode(nextMode);
    setStatus("idle");
    setMessage("");
    setRecording(null);
  }

  const minutes = Math.floor(recordingSeconds / 60);
  const seconds = recordingSeconds % 60;

  if (status === "done") {
    return (
      <main className="content-page">
        <section className="ask-success">
          <div className="ask-success-icon">✓</div>
          <h1>{t("success")}</h1>
          <p>{t("questionSent")}</p>
          <p className="page-muted">
            {t("emailFollowup")}
          </p>
          <div className="ask-success-actions">
            <button
              type="button"
              className="page-primary-button"
              onClick={() => {
                setStatus("idle");
                setMode("text");
                setMessage("");
              }}
            >
              {t("askAnotherQuestion")}
            </button>
            <button
              type="button"
              className="page-secondary-button"
              onClick={() => navigate(-1)}
            >
              {t("back")}
            </button>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="content-page">
      <div className="content-page-container">
        <header className="page-heading">
          <img
            className="ask-page-image"
            src="/images/kuran3.jpg"
            alt={t("askMufti")}
          />
          <h4>{t("askByTextOrVoice")}</h4>
          <div className="page-heading-line" />
        </header>

        <form className="content-panel ask-form" onSubmit={handleSubmit}>
          <section>
            <div className="ask-mode-grid">
              <button
                type="button"
                className={`ask-mode-button ${mode === "text" ? "active" : ""}`}
                aria-pressed={mode === "text"}
                onClick={() => chooseMode("text")}
              >
                <span>✍️</span>
                {t("written")}
              </button>

              <button
                type="button"
                className={`ask-mode-button ${mode === "voice" ? "active" : ""}`}
                aria-pressed={mode === "voice"}
                onClick={() => chooseMode("voice")}
              >
                <span>🎙️</span>
                {t("spoken")}
              </button>
            </div>
          </section>

          {mode === "text" ? (
            <section className="ask-field">
              <label htmlFor="question">{t("writeQuestion")}</label>
              <textarea
                id="question"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder={t("questionPlaceholder")}
                minLength={5}
                maxLength={2000}
                rows={7}
                required
              />
              <p className="ask-character-count">{text.length} / 2000</p>
            </section>
          ) : (
            <section className="ask-field">
              <label>{t("recordQuestion")}</label>

              <div className="voice-recorder">
                <div className="voice-recorder-icon">🎙️</div>

                {status === "recording" ? (
                  <>
                    <strong>{t("recording")}</strong>
                    <span className="recording-time">
                      {String(minutes).padStart(2, "0")}:
                      {String(seconds).padStart(2, "0")} / 02:00
                    </span>
                    <div className="recording-progress">
                      <span
                        style={{
                          width: `${Math.min(
                            100,
                            (recordingSeconds / MAX_SECONDS) * 100,
                          )}%`,
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      className="page-danger-button"
                      onClick={stopRecording}
                    >
                      ■ {t("stop")}
                    </button>
                  </>
                ) : (
                  <>
                    <strong>
                      {recording
                        ? t("recordingReady")
                        : t("recordQuestionByVoice")}
                    </strong>
                    <p>{t("minutesTwo")}</p>
                    <button
                      type="button"
                      className="page-primary-button"
                      onClick={startRecording}
                    >
                      ● {t("startRecording")}
                    </button>
                  </>
                )}

                {recording && previewUrl && (
                  <div className="voice-preview">
                    <p>
                      {t("recordingDuration").replace(
                        "{seconds}",
                        String(recording.seconds),
                      )}
                    </p>
                    <audio controls src={previewUrl}>
                      {t("audioUnavailable")}
                    </audio>
                    <button
                      type="button"
                      className="page-secondary-button"
                      onClick={() => setRecording(null)}
                    >
                      {t("retry")}
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className="ask-field">
            <label htmlFor="ask-email">{t("emailOptional")}</label>
            <input
              id="ask-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@gmail.com"
            />
          </section>

          <label className="ask-notify">
            <input
              type="checkbox"
              checked={notify}
              onChange={(event) => setNotify(event.target.checked)}
            />
            <span>{t("notifyByEmail")}</span>
          </label>

          <input
            type="text"
            name="website"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="ask-honeypot"
            aria-hidden="true"
          />

          {status === "error" && (
            <p className="page-error" role="alert">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="page-primary-button ask-submit"
            disabled={status === "sending" || status === "recording"}
          >
            {status === "sending" ? t("sending") : t("sendQuestion")}
          </button>

          <p className="ask-form-footer">
            {t("quranTitle")} | Dr. Jibriil Qamar
          </p>
          <p className="ask-form-note">
            {t("askFooter")}
          </p>
        </form>
      </div>
    </main>
  );
}

export default AskMufti;
