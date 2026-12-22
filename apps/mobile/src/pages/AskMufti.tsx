import { useEffect, useRef, useState } from 'react'
import {
  submitTextQuestion,
  submitVoiceQuestion,
} from '../services/api'

type Mode = 'text' | 'voice'
type Status = 'idle' | 'recording' | 'sending' | 'done' | 'error'

interface Recording {
  blob: Blob
  seconds: number
}

const MAX_SECONDS = 120
const MAX_BYTES = 2 * 1024 * 1024

function AskMufti() {
  const [mode, setMode] = useState<Mode>('text')
  const [text, setText] = useState('')
  const [email, setEmail] = useState('')
  const [notify, setNotify] = useState(true)
  const [website, setWebsite] = useState('')
  const [recording, setRecording] = useState<Recording | null>(null)
  const [recordingSeconds, setRecordingSeconds] = useState(0)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const startTimeRef = useRef(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    if (!recording) {
      setPreviewUrl('')
      return
    }

    const url = URL.createObjectURL(recording.blob)
    setPreviewUrl(url)

    return () => URL.revokeObjectURL(url)
  }, [recording])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current)
      }

      streamRef.current?.getTracks().forEach((track) => track.stop())
    }
  }, [])

  function stopRecording() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }

    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop()
    }
  }

  async function startRecording() {
    try {
      setMessage('')
      setRecording(null)
      setRecordingSeconds(0)

      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        throw new Error('Meeshaan galmee sagalee hin deeggaru.')
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      })

      streamRef.current = stream

      const mimeTypes = [
        'audio/webm;codecs=opus',
        'audio/ogg;codecs=opus',
        'audio/mp4',
      ]

      const mimeType = mimeTypes.find((type) =>
        MediaRecorder.isTypeSupported(type),
      )

      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      )

      recorderRef.current = recorder
      chunksRef.current = []
      startTimeRef.current = Date.now()

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      recorder.onstop = () => {
        const seconds = Math.max(
          1,
          Math.round((Date.now() - startTimeRef.current) / 1000),
        )

        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        })

        stream.getTracks().forEach((track) => track.stop())
        streamRef.current = null
        setStatus('idle')

        if (blob.size > MAX_BYTES) {
          setRecording(null)
          setMessage(
            'Galmeen sagalee 2 MB caale. Maaloo yeroo gabaabaa irra deebiʼi.',
          )
          setStatus('error')
          return
        }

        setRecording({ blob, seconds })
      }

      recorder.start()
      setStatus('recording')

      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor(
          (Date.now() - startTimeRef.current) / 1000,
        )

        setRecordingSeconds(elapsed)

        if (elapsed >= MAX_SECONDS) {
          stopRecording()
        }
      }, 500)
    } catch (error) {
      console.error('Microphone error:', error)
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Maaykirofoonii fayyadamuun hin dandaʼamne.',
      )
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')

    if (mode === 'text' && text.trim().length < 5) {
      setStatus('error')
      setMessage('Maaloo gaaffii kee yoo xiqqaate qubee 5 barreessi.')
      return
    }

    if (mode === 'voice' && !recording) {
      setStatus('error')
      setMessage('Maaloo jalqaba gaaffii kee waraabi.')
      return
    }

    setStatus('sending')

    try {
      if (mode === 'voice' && recording) {
        await submitVoiceQuestion(
          recording.blob,
          recording.seconds,
          email.trim(),
          notify,
          website,
        )
      } else {
        await submitTextQuestion({
          question: text.trim(),
          email: email.trim(),
          notify,
          website,
        })
      }

      setStatus('done')
      setText('')
      setEmail('')
      setNotify(true)
      setWebsite('')
      setRecording(null)
      setRecordingSeconds(0)
    } catch (error) {
      console.error('Question submission error:', error)
      setStatus('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Gaaffii erguun hin dandaʼamne. Intarneetii kee ilaali.',
      )
    }
  }

  function chooseMode(nextMode: Mode) {
    if (status === 'recording') stopRecording()

    setMode(nextMode)
    setStatus('idle')
    setMessage('')
    setRecording(null)
  }

  const minutes = Math.floor(recordingSeconds / 60)
  const seconds = recordingSeconds % 60

  if (status === 'done') {
    return (
      <main className="content-page">
        <section className="ask-success">
          <div className="ask-success-icon">✓</div>
          <h1>Milkaaʼeera!</h1>
          <p>
            Gaaffiin kee milkaaʼinaan ergameera. Galatoomi.
          </p>
          <p className="page-muted">
            Gaaffiin kee ilaalamee deebiin isaa yeroo barbaachisaa taʼetti
            ni qophaaʼa.
          </p>
          <button
            className="page-primary-button"
            onClick={() => {
              setStatus('idle')
              setMode('text')
              setMessage('')
            }}
          >
            Gaaffii biraa gaafadhu
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="content-page">
      <div className="content-page-container">
        <header className="page-heading">
          <img
            className="ask-page-image"
            src="/images/ask-mufti-banner.png"
            alt="Muftii gaafadhu"
          />
          <p className="page-eyebrow">AL-FATAAWAA AFAAN OROMOO</p>
          <h1>Muftii Gaafadhu</h1>
          <p>
            Gaaffii amantii kee karaa barreeffamaa yookaan sagaleetiin
            nuuf ergi.
          </p>
          <div className="page-heading-line" />
        </header>

        <form className="content-panel ask-form" onSubmit={handleSubmit}>
          <section>
            <h2>Akkamitti gaafachuu barbaadda?</h2>

            <div className="ask-mode-grid">
              <button
                type="button"
                className={`ask-mode-button ${mode === 'text' ? 'active' : ''}`}
                aria-pressed={mode === 'text'}
                onClick={() => chooseMode('text')}
              >
                <span>✍️</span>
                Gaaffii barreessi
              </button>

              <button
                type="button"
                className={`ask-mode-button ${mode === 'voice' ? 'active' : ''}`}
                aria-pressed={mode === 'voice'}
                onClick={() => chooseMode('voice')}
              >
                <span>🎙️</span>
                Sagaleen gaafadhu
              </button>
            </div>
          </section>

          {mode === 'text' ? (
            <section className="ask-field">
              <label htmlFor="question">Gaaffii kee</label>
              <textarea
                id="question"
                value={text}
                onChange={(event) => setText(event.target.value)}
                placeholder="Gaaffii kee asitti barreessi..."
                minLength={5}
                maxLength={2000}
                rows={7}
                required
              />
              <p className="ask-character-count">
                {text.length} / 2000
              </p>
            </section>
          ) : (
            <section className="ask-field">
              <label>Gaaffii sagalee</label>

              <div className="voice-recorder">
                <div className="voice-recorder-icon">🎙️</div>

                {status === 'recording' ? (
                  <>
                    <strong>Waraabni adeemaa jira...</strong>
                    <span className="recording-time">
                      {String(minutes).padStart(2, '0')}:
                      {String(seconds).padStart(2, '0')} / 02:00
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
                      ■ Waraabuu dhaabi
                    </button>
                  </>
                ) : (
                  <>
                    <strong>
                      {recording
                        ? 'Waraabni kee qophaaʼeera'
                        : 'Gaaffii kee sagaleen waraabi'}
                    </strong>
                    <p>Yeroo olaanaa: daqiiqaa 2. Faayila olaanaa: 2 MB.</p>
                    <button
                      type="button"
                      className="page-primary-button"
                      onClick={startRecording}
                    >
                      ● Waraabuu jalqabi
                    </button>
                  </>
                )}

                {recording && previewUrl && (
                  <div className="voice-preview">
                    <p>
                      Waraabni: {recording.seconds} sekondii
                    </p>
                    <audio controls src={previewUrl}>
                      Sagalee kana dhaggeeffachuun hin dandaʼamne.
                    </audio>
                    <button
                      type="button"
                      className="page-secondary-button"
                      onClick={() => setRecording(null)}
                    >
                      Irra deebiʼi
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className="ask-field">
            <label htmlFor="ask-email">Email (dirqama miti)</label>
            <input
              id="ask-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="example@gmail.com"
            />
            <p className="page-muted">
              Email kee yoo galchite, deebiin gaaffii keetii yeroo
              qophaaʼu si beeksisuu dandeenya.
            </p>
          </section>

          <label className="ask-notify">
            <input
              type="checkbox"
              checked={notify}
              onChange={(event) => setNotify(event.target.checked)}
            />
            <span>
              Deebiin gaaffii koo yeroo qophaaʼu emailiin na beeksisaa.
            </span>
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

          {status === 'error' && (
            <p className="page-error" role="alert">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="page-primary-button ask-submit"
            disabled={status === 'sending' || status === 'recording'}
          >
            {status === 'sending' ? 'Ergaa jira...' : 'Gaaffii ergi →'}
          </button>

          <p className="ask-form-footer">
            Al-Fataawaa Afaan Oromoo | Dr. Jibriil Qamar
          </p>
        </form>
      </div>
    </main>
  )
}

export default AskMufti
