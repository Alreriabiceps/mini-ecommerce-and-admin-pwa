import { WifiOff } from 'lucide-react'

export function OfflineBanner({ isOnline }) {
  if (isOnline) {
    return null
  }

  return (
    <div className="offline-banner" role="status">
      <WifiOff size={18} aria-hidden="true" />
      <span>You are offline. Saved cart details remain available.</span>
    </div>
  )
}
