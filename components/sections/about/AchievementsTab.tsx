import { verifiedMetrics } from '@/data/constants'

export default function AchievementsTab() {
  return (
    <div className="track-record">
      <div className="icp-header-row">
        <div>
          <span className="segment-kicker">VERIFIED CREDIBILITY</span>
          <h3 className="h4 title section-title">Verified Traction.</h3>
        </div>
      </div>

      <ul className="metrics-grid">
        {verifiedMetrics.map((metric) => (
          <li key={metric.id}>
            <div className="metric-card" data-tilt>
              <span className="metric-category">{metric.category}</span>
              <span
                className="metric-figure title"
                data-count={metric.countTarget}
                data-prefix={metric.countPrefix}
                data-suffix={metric.countSuffix}
              >
                {metric.figure}
              </span>
              <h4 className="metric-title">{metric.title}</h4>
              <p className="metric-detail">{metric.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
