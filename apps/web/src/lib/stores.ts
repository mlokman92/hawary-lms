/**
 * Hawary Student LMS in the stores. Both listings are public, Malaysia only.
 * hawary.my/apps and /android link the same two (apps/landing/src/components/site.tsx).
 */
export const STUDENT_APP_STORE_URL =
  'https://apps.apple.com/my/app/hawary-student-lms/id6820141926'
export const STUDENT_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=my.hawary.student'

/**
 * The stores worth offering on this device: the phone's own, or both on a
 * computer. iPadOS reports itself as a Mac, so a touch-capable "Mac" is an iPad.
 */
export function storesForDevice(): { ios: boolean; android: boolean } {
  const ua = navigator.userAgent
  if (/android/i.test(ua)) return { ios: false, android: true }
  if (
    /iphone|ipad|ipod/i.test(ua) ||
    (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  ) {
    return { ios: true, android: false }
  }
  return { ios: true, android: true }
}
