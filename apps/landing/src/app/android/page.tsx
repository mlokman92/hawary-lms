import type { Metadata } from 'next'
import { Button } from '@/components/ui/button'
import { Page, STUDENT_PLAY_STORE_URL } from '@/components/site'

export const metadata: Metadata = {
  title: 'Hawary Student LMS for Android — Hawary LMS',
  description: 'Download Hawary Student LMS from Google Play.',
}

export default function AndroidPage() {
  return (
    <Page>
      <h1 className="text-3xl font-bold tracking-tight">Hawary Student LMS for Android</h1>
      <Button asChild size="lg" className="mt-8">
        <a href={STUDENT_PLAY_STORE_URL}>Download on Google Play</a>
      </Button>
    </Page>
  )
}
