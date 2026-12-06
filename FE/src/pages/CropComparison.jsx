import { useState } from 'react'

const cropOptions = [
  {
    name: 'Sorghum (Hybrid G-42)',
    match: 'Top Match • 94%',
    risk: 'Low Risk',
    detail: 'Drought-resilient cereal suited to Week-3 VPD outlook.',
    yield: '6.84 t/ha',
    margin: '$1,410/ha',
  },
  {
    name: 'Soybean (Pioneer 94Y)',
    match: '88% Fit',
    risk: 'Low–Med Risk',
    detail: 'Nitrogen-fixing legume; strong market price stability.',
    yield: '3.42 t/ha',
    margin: '$1,285/ha',
  },
  {
    name: 'Maize (DKC Drought-Tol)',
    match: '79% Fit',
    risk: 'Moderate Risk',
    detail: 'High tonnage potential; sensitive to flowering dry spells.',
    yield: '8.90 t/ha',
    margin: '$1,190/ha',
  },
]

const comparisonRows = [
  ['Optimal Soil pH Range', '5.8 – 7.2 (Exact Fit)', '6.0 – 6.8 (Exact Fit)', '6.0 – 7.0 (Exact Fit)'],
  ['Seasonal Water Demand', '380 mm', '450 mm', '560 mm'],
  ['Nitrogen Requirement', '110 kg/ha', '30 kg/ha (N-Fixing)', '175 kg/ha'],
  ['Days to Maturity', '112 – 120 days', '105 – 115 days', '122 – 130 days'],
  ['Est. Input Cost / ha', '$628 / ha', '$545 / ha', '$810 / ha'],
  ['Heat Stress Resilience', 'High (Up to 37°C)', 'Moderate (Up to 33°C)', 'Sensitive at Silking'],
]

function CropComparison() {
  const [crops, setCrops] = useState(cropOptions)
  const [added, setAdded] = useState(false)

  const addCrop = () => {
    if (added) return
    setCrops((current) => [...current, {
      name: 'Chickpea (Cover Rotation)',
      match: '74% Fit',
      risk: 'Low Risk',
      detail: 'Low-water rotation option with reliable nitrogen fixation.',
      yield: '2.16 t/ha',
      margin: '$980/ha',
    }])
    setAdded(true)
  }

  return (
    <div className="new-page comparison-page">
      <div className="breadcrumb">PLOT 12 <span>•</span> 24.0 HA <span>•</span> PH 6.4 LOAM</div>
      <div className="page-heading comparison-heading">
        <div><h1>Multi-Crop Comparison Matrix</h1><p>Side-by-side agronomic suitability, water demand, and net margin benchmarking for candidate cultivars on Plot 12.</p></div>
        <button className="primary-button" onClick={addCrop}>{added ? '✓ Chickpea Added' : '＋ Add Crop to Compare'}</button>
      </div>

      <section className="comparison-cards" style={{ '--comparison-count': crops.length }}>
        {crops.map((crop, index) => (
          <article className={`comparison-card${index === 0 ? ' top-match' : ''}`} key={crop.name}>
            <div className="comparison-card-badges"><b className={index === 0 ? 'best-badge' : ''}>{crop.match}</b><span>{crop.risk}</span></div>
            <h2>{crop.name}</h2>
            <p>{crop.detail}</p>
            <div className="comparison-card-stats"><div><span>Est. Yield</span><strong>{crop.yield}</strong></div><div><span>Net Margin</span><strong>{crop.margin}</strong></div></div>
          </article>
        ))}
      </section>

      <article className="comparison-matrix">
        <div className="matrix-heading"><h2>Agronomic &amp; Economic Parameter Matrix</h2><span>Values normalized per hectare (Plot 12)</span></div>
        <div className={`matrix-table${added ? ' has-added-crop' : ''}`}>
          <div className="matrix-row matrix-header"><span>PARAMETER</span><span>SORGHUM (G-42)</span><span>SOYBEAN (94Y)</span><span>MAIZE (DKC)</span>{added && <span>CHICKPEA</span>}</div>
          {comparisonRows.map((row) => (
            <div className="matrix-row" key={row[0]}>
              <strong>{row[0]}</strong>
              {row.slice(1).map((value, index) => <span className={index === 0 ? 'positive-value' : index === 2 && row[0] === 'Heat Stress Resilience' ? 'negative-value' : ''} key={`${row[0]}-${index}`}>{value}</span>)}
              {added && <span>{row[0] === 'Seasonal Water Demand' ? '320 mm' : row[0] === 'Days to Maturity' ? '95 – 110 days' : row[0] === 'Est. Input Cost / ha' ? '$490 / ha' : row[0] === 'Nitrogen Requirement' ? '25 kg/ha (N-Fixing)' : row[0] === 'Heat Stress Resilience' ? 'High (Up to 35°C)' : '5.5 – 7.5'}</span>}
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}

export default CropComparison
