function RiskCard({ tone, title, value, label, detail, trend }) {
  return (
    <article className={`risk-card ${tone}`}>
      <div className="risk-card-title"><span>{label}</span><b>{trend}</b></div>
      <strong>{value}</strong>
      <h3>{title}</h3>
      <p>{detail}</p>
    </article>
  )
}

function Analysis() {
  return (
    <div className="analysis-page">
      <div className="breadcrumb">INTELLIGENCE <span>›</span> OVERVIEW <span>›</span> PLOT 12 <span>›</span> ANALYSIS</div>
      <div className="page-heading">
        <div><h1>Climate Risk <span>Overview</span></h1><p>Analyze potential weather change factors, vulnerability and production risks for Plot 12.</p></div>
        <div className="heading-actions"><button className="outline-button">↻ Filter Period</button><button className="outline-button">⇩ Alert Thresholds</button><button className="green-button">Download Risk Summary (PDF)</button></div>
      </div>

      <section className="risk-summary-grid">
        <RiskCard tone="green" label="DETECTIVE ANALYSIS" value="Low" title="Normal Moisture" detail="Precipitation is consistent with seasonal baseline." trend="LOW" />
        <RiskCard tone="yellow" label="PREDICTIVE MODEL" value="Moderate" title="Mid-Season Dry Window" detail="Heat stress and dry spells remain possible." trend="WATCH" />
        <RiskCard tone="orange" label="SYSTEM MODEL" value="High" title="Heat Wave Alert" detail="Maximum canopy temperature may exceed 26°C." trend="ACTION" />
      </section>

      <section className="analysis-grid">
        <article className="panel">
          <h2>Historical &amp; Forecast Climate Dynamics <span>January–December</span></h2>
          <div className="analysis-chart">
            <h3>Weekly Rainfall Forecast <small>Baseline: 61mm / 10-year average</small></h3>
            <div className="rain-bar-chart">
              {[48,58,42,68,61,54,72,60,67,50,70,44].map((h,i)=><div key={i}><i style={{height:h+'px'}} className={i===7?'hot':''}/><span>{['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]}</span></div>)}
            </div>
          </div>
        </article>
        <article className="panel daily-temp-panel">
          <h2>Daily Temperature Range <span>Observed vs Forecast</span></h2>
          <svg viewBox="0 0 420 220" role="img">
            <path d="M10 165 C70 145,100 118,150 132 S230 155,280 105 S350 82,410 70" fill="none" stroke="#d67d76" strokeWidth="3" />
            <path d="M10 145 C70 130,120 110,170 118 S250 138,310 92 S370 65,410 58" fill="none" stroke="#7da5a0" strokeWidth="3" strokeDasharray="7 6" />
          </svg>
          <div className="temp-legend"><span>Observed</span><span>Forecast</span></div>
        </article>
      </section>

      <article className="panel vulnerability-panel">
        <div className="vulnerability-heading"><h2>Multi-Crop Agronomic Vulnerability Matrix</h2><p>Risk factor scoring across sensitive crop growth stages</p></div>
        <div className="risk-table">
          <div className="risk-table-header"><span>Crop / Category</span><span>Critical Growth Stage</span><span>Risk Level</span><span>Favorable Recommendation</span><span>Suggested Preventive Action</span></div>
          {[
            ['Soybean','Early emergence','LOW','Low flood and heat sensitivity','Maintain current irrigation schedule'],
            ['Maize','Critical flowering','MODERATE','Moderate heat sensitivity','Increase irrigation 10% during flowering'],
            ['Sorghum','Tillering','LOW','High drought tolerance','Maintain shallow root water monitoring'],
            ['Field Rice','Mid vegetative','MODERATE','Moderate flood tolerance','Monitor field water depth weekly'],
          ].map((row, i)=>(
            <div className="risk-table-row" key={row[0]}><strong>{row[0]}</strong><span>{row[1]}</span><b className={i===1?'yellow':'green'}>{row[2]}</b><span>{row[3]}</span><span>{row[4]}</span></div>
          ))}
        </div>
      </article>

      <section className="action-grid">
        <article className="panel action-main">
          <h2>Actionable Agronomic Recommendations <span>4 priority actions</span></h2>
          <div className="action-box">
            <div><b>01</b><span className="action-tag">CRITICAL</span></div>
            <h3>Mid-Season Heat Stress</h3>
            <p>Increase irrigation capacity before the projected heat window. Schedule morning irrigation to reduce leaf surface stress.</p>
            <button>Update Irrigation Schedule</button>
          </div>
        </article>
        <div className="action-side">
          <article className="panel action-small"><b>02</b><h3>Soil Moisture Deficit</h3><p>Dry soil zones require additional moisture monitoring in two eastern parcels.</p><button>Log Moisture Check</button></article>
          <article className="panel action-small"><b>03</b><h3>Recalculate Planting Window</h3><p>Move seed deployment 5–7 days earlier if a dry-spell alert persists.</p><button>Update Planting Time</button></article>
        </div>
      </section>

      <article className="save-plan">
        <div><span>▣</span><p><strong>Save &amp; Share Action Plan</strong><small>Sync recommendations with your agronomy team.</small></p></div>
        <button>Save Weather Risk Alerts (55% / 8mm)</button>
        <button>Download PDF Action Summary</button>
      </article>
    </div>
  )
}

export default Analysis
