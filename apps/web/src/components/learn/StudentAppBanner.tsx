import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { useT } from '@/lib/i18n'
import { storeForDevice } from '@/lib/stores'
import { Button } from '@/components/ui/button'

/**
 * The way to the Student app for a student on a phone browser: a bar along the
 * bottom of every /learn page with this phone's store button. Closing it hides
 * it on this page only — it comes back on the next navigation, as the owner
 * asked. Off a phone there is no store to send them to, so nothing renders.
 */
export function StudentAppBanner() {
  const { t } = useT()
  const { pathname } = useLocation()
  // The page it was closed on; any other page shows it again.
  const [closedOn, setClosedOn] = useState<string | null>(null)
  const [store] = useState(storeForDevice)
  if (!store || closedOn === pathname) return null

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
            onClick={() => setClosedOn(pathname)}
            aria-label={t('common.close')}
          >
            <X />
          </Button>
        </div>
      </div>
    </>
  )
}
