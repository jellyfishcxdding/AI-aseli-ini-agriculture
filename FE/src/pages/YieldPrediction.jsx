import { useState } from 'react'

const yieldMetrics = [
  { label: 'PROJECTED YIELD', value: '6.84', unit: 't/ha', detail: '+11.2% vs 5-year avg', icon: '♧' },
  { label: 'TOTAL EXPECTED HARVEST', value: '164.2', unit: 'tons', detail: 'Across 24.0 ha active parcel', icon: '▤' },
  { label: 'MODEL CONFIDENCE', value: '94.6', unit: '% R²', detail: '±0.28 t/ha confidence band', icon: '✳' },
  { label: 'EST. GROSS REVENUE', value: '$48,920', unit: '', detail: 'Spot benchmark: $298 / ton', icon: '▣' },
]

function YieldPrediction() {
  const [parcel, setParcel] = useState('Plot 12')
  const [planApplied, setPlanApplied] = useState(false)

  return (
    <div className="new-page yield-page">
      <div className="breadcrumb">RANDOM FOREST REGRESSOR V2.4 <span>•</span> CALIBRATED TO PLOT 12 (24.0 ha)</div>
      <div className="page-heading yield-heading">
        <div>
          <h1>Harvest Yield Prediction</h1>
          <p>Projected seasonal tonnage and phenological growth curves modeled from root-zone moisture, NPK reserves, and 90-day weather ensembles.</p>
        </div>
        <div className="yield-actions">
          <div className="parcel-tabs" role="group" aria-label="Select parcel">
            {['Plot 12', 'Plot 08', 'Plot 15'].map((plot) => (
              <button key={plot} className={parcel === plot ? 'is-selected' : ''} onClick={() => setParcel(plot)}>{plot}</button>
            ))}
          </div>
          <button className="primary-button" onClick={() => setPlanApplied(false)}>↻ &nbsp; Recalculate</button>
        </div>
      </div>

      <section className="yield-metrics">
        {yieldMetrics.map((metric) => (
          <article className="yield-metric" key={metric.label}>
            <div className="yield-metric-label">{metric.label}<span>{metric.icon}</span></div>
            <strong>{metric.value}<small>{metric.unit}</small></strong>
            <p>{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="yield-main-grid">
        <div className="yield-main-column">
          <article className="yield-panel biomass-panel">
            <div className="yield-panel-heading">
              <div><h2>Biomass Accumulation &amp; Yield Trajectory</h2><p>Sorghum Hybrid G-42 • P10 / P50 / P90 ensemble projection across 120-day cycle</p></div>
              <div className="yield-legend"><span>— P50 Median</span><span>◼ P10–P90 Band</span><span>━ 5-Yr Historical</span></div>
            </div>
            <div className="yield-chart">
              <div className="yield-chart-y"><span>8.0 t</span><span>6.0 t</span><span>4.0 t</span><span>2.0 t</span></div>
              <svg viewBox="0 0 760 250" role="img" aria-label="Projected yield trajectory chart">
                <path d="M25 214 C130 202 205 171 285 139 C375 101 435 71 526 49 C612 27 675 25 735 24 L735 81 C665 94 594 103 526 118 C436 139 366 164 285 183 C198 204 125 218 25 224Z" fill="#dff2df" />
                <path d="M25 219 C130 207 205 178 285 150 C375 117 435 91 526 72 C612 52 675 46 735 42" fill="none" stroke="#0a4839" strokeWidth="4" />
                <path d="M25 221 C132 210 206 181 287 155 C374 127 439 105 528 87 C612 69 675 64 735 57" fill="none" stroke="#e5aa4a" strokeWidth="2" strokeDasharray="7 6" />
                <path d="M25 217 C127 203 206 170 284 140 C372 102 437 71 527 47 C609 25 676 23 735 22" fill="none" stroke="#87c98e" strokeWidth="2" strokeDasharray="5 6" />
                <circle cx="735" cy="42" r="5" fill="#0a4839" />
              </svg>
              <strong className="yield-chart-value">6.84 t/ha</strong>
              <div className="yield-chart-x"><span>Emergence</span><span>Vegetative</span><span>Flowering</span><span>Grain Fill</span><b>Maturity</b></div>
            </div>
          </article>

          <article className="yield-panel feature-panel">
            <div className="yield-panel-heading"><div><h2>Feature Importance &amp; Yield Drivers</h2><p>Relative contribution of agronomic variables to the 6.84 t/ha prediction</p></div><small>SHAP Attribution</small></div>
            {[
              ['Root-Zone Soil Moisture (34.8%)', '+0.62 t/ha', 82, 'green'],
              ['Nitrogen Availability (140 kg/ha)', '+0.48 t/ha', 70, 'green'],
              ['Growing Degree Days (1,480 GDD)', '+0.31 t/ha', 54, 'green'],
              ['Week-3 Vapor Pressure Deficit Risk', '−0.19 t/ha', 28, 'amber'],
            ].map(([label, amount, width, tone]) => (
              <div className="driver-row" key={label}>
                <div><span>{label}</span><b className={tone}>{amount}</b></div>
                <i><em className={tone} style={{ width: `${width}%` }} /></i>
              </div>
            ))}
          </article>
        </div>

        <aside className="yield-side-column">
          <article className="yield-panel optimization-panel">
            <div className="optimization-label">✦ &nbsp; Yield Optimization <span>+0.42 t/ha upside</span></div>
            <h2>Split Nitrogen Top-Dressing</h2>
            <p>Applying <b>25 kg/ha urea</b> at early booting (Day 38) lifts P50 yield from 6.84 to 7.26 t/ha under current moisture projections.</p>
            <button className="primary-button" onClick={() => setPlanApplied(true)}>{planApplied ? '✓ Plan Applied' : 'Apply Plan'} <span>→</span></button>
          </article>
          <article className="yield-panel comparison-panel">
            <h3>Scenario Yield Comparison</h3>
            <div className="scenario-result best"><div><b>Optimal Irrigation</b><span>+18 mm supplemental</span></div><strong>7.35 t/ha</strong></div>
            <div className="scenario-result"><div><b>Baseline Forecast (Active)</b><span>Current weather ensemble</span></div><strong>6.84 t/ha</strong></div>
            <div className="scenario-result danger"><div><b>14-Day Dry Spell Stress</b><span>−35% flowering rainfall</span></div><strong>5.42 t/ha</strong></div>
          </article>
        </aside>
      </section>
    </div>
  )
}

export default YieldPrediction
