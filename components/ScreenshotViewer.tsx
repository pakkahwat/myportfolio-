'use client'

// "Real screens (dev)" button + a modal viewer for a project's screenshots.
// Uses the native <dialog> (top layer, Esc to close, focus handled by the
// browser); clicking the dimmed backdrop closes it too.
import { useRef } from 'react'
import { ui } from '@/lib/resume'
import { useT, type Localized } from '@/lib/useT'
import { Icon } from './ui'
import styles from './ScreenshotViewer.module.css'

export default function ScreenshotViewer({
  title,
  shots,
  className,
}: {
  title: string
  shots: { src: string; alt: Localized }[]
  className?: string
}) {
  const { t } = useT()
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className={className} onClick={() => dialog.current?.showModal()}>
        <Icon name="image" size={16} />
        {t(ui.screens)}
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={`${title} — ${t(ui.screens)}`}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className={styles.head}>
          <div>
            <p className={styles.title}>{title}</p>
            <p className={styles.note}>{t(ui.screensNote)}</p>
          </div>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()} aria-label={t(ui.close)}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className={styles.shots}>
          {shots.map((s) => (
            <figure key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={t(s.alt)} loading="lazy" />
              <figcaption>{t(s.alt)}</figcaption>
            </figure>
          ))}
        </div>
      </dialog>
    </>
  )
}
