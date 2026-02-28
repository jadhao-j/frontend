"use client"

export default function AnimatedBackground() {
  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Photo background with subtle Ken Burns pan/zoom */}
      <div
        className="absolute inset-0 z-0 flex items-center justify-center"
        aria-hidden
      >
  <div className="bg-photo absolute inset-0 will-change-transform transform-gpu" />
        {/* gentle color overlay to improve contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/10" />
      </div>
    </div>
  )
}
