import Image from 'next/image'
import PreloaderBehavior from './PreloaderBehavior'

/**
 * Preloader — Full-screen edge-to-edge TotemAssets video curtain
 * with subtle obsidian vignette, bottom HUD bar, and Skip control.
 */
export default function Preloader() {
  return (
    <>
      <div
        className="preloader preloader--video"
        data-preloader
        role="status"
        aria-label="Loading Totem Tech"
      >
        <video
          className="preloader-video-bg"
          data-preloader-video
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          poster="/assets/TotemAssets/totem-interactive.image.homebg-HLFFuK5Z.Woblo.png"
        >
          <source
            src="/assets/TotemAssets/totem-interactive.video.loop.Woblo.mp4"
            type="video/mp4"
          />
        </video>

        <div className="preloader-scrim" aria-hidden="true" />

        <div className="preloader-bottom-bar">
          <div className="preloader-hud">
            <Image
              src="/assets/TotemAssets/totem-interactive.image.navlogo-DhFcjGkF.Woblo.png"
              width={26}
              height={31}
              alt=""
              className="preloader-hud-logo"
              priority
            />
            <div className="preloader-hud-meta">
              <span className="preloader-label">TOTEM TECH · ENTERING LAB</span>
              <span className="preloader-bar" aria-hidden="true">
                <span className="preloader-bar-fill" />
              </span>
            </div>
          </div>

          <button
            type="button"
            className="preloader-skip-btn"
            data-preloader-skip
            aria-label="Skip intro video"
          >
            <span>Skip Intro →</span>
          </button>
        </div>
      </div>

      <PreloaderBehavior />
    </>
  )
}
