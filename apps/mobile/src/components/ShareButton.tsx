import { useState } from 'react'
import { useLanguage, type TranslationKey } from '../context/LanguageContext'

interface ShareButtonProps {
  title: string
  url: string
}

function ShareButton({ title, url }: ShareButtonProps) {
  const { t } = useLanguage()
  const [status, setStatus] = useState<TranslationKey | ''>('')

  async function share() {
    setStatus('')

    try {
      if (navigator.share) {
        await navigator.share({ title, text: title, url })
        return
      }

      if (!navigator.clipboard?.writeText) {
        setStatus('shareFailed')
        return
      }

      await navigator.clipboard.writeText(url)
      setStatus('linkCopied')
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return

      console.error('Could not share content URL:', error)
      setStatus('shareFailed')
    }
  }

  return (
    <div className="share-control">
      <button
        type="button"
        className="page-secondary-button"
        onClick={() => void share()}
      >
        {t('share')}
      </button>
      {status && (
        <p className="page-muted" role="status" aria-live="polite">
          {t(status)}
        </p>
      )}
    </div>
  )
}

export default ShareButton
