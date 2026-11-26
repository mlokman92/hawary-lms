import { useState } from 'react'
import { X } from 'lucide-react'
import { useT } from '@/lib/i18n'
import {
  STUDENT_APP_STORE_URL,
  STUDENT_PLAY_STORE_URL,
  storesForDevice,
} from '@/lib/stores'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const DISMISSED_KEY = 'hawary.student_app_banner_dismissed'

function readDismissed() {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * The way to the Student app from the learner dashboard: its store button on a
 * phone, both on a computer. Closed once, it stays closed on this device.
 */
export function StudentAppBanner() {
  const { t } = useT()
  const [dismissed, setDismissed] = useState(readDismissed)
  if (dismissed) return null

  const stores = storesForDevice()
  const dismiss = () => {
    try {
      localStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Private mode: it closes for this visit only.
    }
    setDismissed(true)
  }

  return (
    <Card className="mt-6 flex-row flex-wrap items-center gap-3 px-5 py-4">
      <p className="min-w-0 flex-1 font-medium">{t('learn.app_banner.title')}</p>
      <div className="flex gap-2">
        {stores.ios ? (
          <Button asChild size="sm">
            <a href={STUDENT_APP_STORE_URL} target="_blank" rel="noreferrer">
              App Store
            </a>
          </Button>
        ) : null}
        {stores.android ? (
          <Button asChild size="sm">
            <a href={STUDENT_PLAY_STORE_URL} target="_blank" rel="noreferrer">
              Google Play
            </a>
          </Button>
        ) : null}
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={dismiss}
          aria-label={t('common.close')}
        >
          <X />
        </Button>
      </div>
    </Card>
  )
}
