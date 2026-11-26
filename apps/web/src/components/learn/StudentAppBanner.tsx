import { useState } from 'react'
import { X } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { storeForDevice } from '@/lib/stores'
import { Button } from '@/components/ui/button'

const DISMISSED_KEY = 'hawary.student_app_banner_dismissed'

function readDismissed() {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * The way to the Student app for a student on a phone browser: a bar along the
 * bottom of every /learn page with this phone's store button. Closed once, it
 * stays closed on this device. Off a phone there is no store to send them to,
 * so nothing renders.
 */
export function StudentAppBanner() {
  const { t } = useT()
  const [dismissed, setDismissed] = useState(readDismissed)
  const [store] = useState(storeForDevice)
  if (dismissed || !store) return null

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Private mode: it closes for this visit only.
    }
    setDismissed(true)
  }

  return (
    <>
      {/* Holds the bar's height at the end of the page, so the last row of
          every page can still be scrolled clear of it. */}
      <div className="h-16" aria-hidden />
      {/* z-40: over the page, under the mobile sidebar sheet and dialogs (z-50). */}
      <div className="bg-background fixed inset-x-0 bottom-0 z-40 border-t pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center gap-3 px-4 py-3">
          <p className="min-w-0 flex-1 text-sm font-medium">
            {t('learn.app_banner.title')}
          </p>
          <Button asChild size="sm">
            <a href={store.href} target="_blank" rel="noreferrer">
              {store.label}
            </a>
          </Button>
          <Button
            size="icon-sm"
            variant="ghost"
            onClick={dismiss}
            aria-label={t('common.close')}
          >
            <X />
          </Button>
        </div>
      </div>
    </>
  )
}
