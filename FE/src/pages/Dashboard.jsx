function Icon({ children }) {
  return <span className="dash-icon" aria-hidden="true">{children}</span>
}

function Metric({ icon, label, value, unit, status, detail }) {
  return (
    <article className="metric-card">
      <div className="metric-heading"><Icon>{icon}</Icon><div><span>{label}</span><strong>{value}<small>{unit}</small></strong></div></div>
      <div className={`metric-status ${status === 'Optimal' ? 'ok' : ''}`}><span>{status}</span><span>{detail}</span></div>
      <p>{detail.includes('humidity') ? 'High humidity supports crop growth and increases disease risk.' : 'Values remain within the model’s stable operating band.'}</p>
    </article>
  )
}

function Dashboard({ activeTab, onTabChange, onNavigate }) {
  const tabs = ['Overview', 'P&L', 'Favorability', 'Sensors']
  return (
    <div className="dashboard-page">
      <div className="breadcrumb">GREEN VALLEY FARM <span>›</span> PLOT 12 CENTRAL PLANNING</div>
      <div className="page-heading dashboard-heading">
        <div>
          <h1>Good morning, Farmer Marcus!</h1>
          <p>Here’s your agricultural overview for today. Real-time sensor feeds and climate model updates are synchronized across all parcels.</p>
        </div>
        <div className="heading-tabs">
          {tabs.map((tab) => (
            <button key={tab} className={activeTab === tab ? 'is-active' : ''} onClick={() => onTabChange(tab)}>{tab}</button>
          ))}
        </div>
      </div>

      <section className="metric-grid">
        <Metric icon="A" label="AMBIENT TEMPERATURE" value="24.2" unit="°C" status="Optimal" detail="Good for photosynthesis" />
        <Metric icon="◉" label="RELATIVE HUMIDITY" value="68" unit="%" status="Rise" detail="+4% · active" />
        <Metric icon="≋" label="SOIL DRY PRECIPITATION" value="114" unit="mm" status="28-day cumulative" detail="Rainfall" />
        <Metric icon="A" label="SOIL MATURITY STATUS" value="6.4" unit="pH" status="Optimal" detail="Neutral soil range" />
      </section>

      <section className="dashboard-content-grid">
        <div>
          <article className="panel temperature-panel">
            <div className="panel-heading">
              <div><h2>14-Day Temperature &amp; Evapotranspiration</h2><p>Estimated daily temperature and evapotranspiration</p></div>
              <div className="chart-controls"><button>Today</button><button>Next 7 Days</button><button>Seasonal</button></div>
            </div>
            <div className="chart-legend"><span><i className="green-line" />Mean Temp (°C)</span><span><i className="orange-line" />Estimated Water Loss (mm/day)</span></div>
            <div className="line-chart" aria-label="Temperature chart">
              <span className="axis-label y1">32°C</span><span className="axis-label y2">28°C</span><span className="axis-label y3">24°C</span><span className="axis-label y4">20°C</span>
              <svg viewBox="0 0 700 180" role="img">
                <path d="M20 105 C90 80,130 115,200 85 S300 65,340 92 S430 150,470 88 S560 35,610 82 S660 115,680 85" fill="none" stroke="#69a78d" strokeWidth="3" />
                <path d="M20 142 C100 132,160 145,230 120 S330 108,390 130 S480 145,540 112 S630 95,680 128" fill="none" stroke="#e8af62" strokeWidth="3" />
              </svg>
              <div className="chart-dates"><span>Apr 01</span><span>Apr 03</span><span>Apr 05</span><span>Apr 07</span><span>Apr 09</span><b>Apr 10</b><span>Apr 12</span><span>Apr 14</span><span>Apr 15</span></div>
            </div>
          </article>

          <article className="panel rainfall-panel">
            <div className="panel-heading">
              <div><h2>Rainfall Distribution vs 10-Year Climatology</h2><p>Accumulated precipitation data · 2026 vs 10-year climatology projections</p></div>
            </div>
            <div className="bar-chart">
              {[42,58,73,51,46,35,28,22,16,12,10,8].map((height, index) => (
                <div className="bar-column" key={index}><div className={`bar bar-${index}`} style={{ height }} /><span>{['JUL','AUG','SEP','OCT','NOV','DEC','JAN','FEB','MAR','APR','MAY','JUN'][index]}</span></div>
              ))}
            </div>
          </article>

          <article className="decision-panel">
            <div className="panel-heading"><div><h2>Agronomic Workflows &amp; Decision Engines</h2><p>Direct execution protocols for key field-level decisions</p></div><span>ML Decision Models (Fast API) · Active Learning</span></div>
            <div className="decision-grid">
              <button onClick={() => onNavigate('crops')}><Icon>♧</Icon><h3>Find Suitable Crops</h3><p>Input soil test metrics and hydrology cutoffs to find the best crop match for Plot 12.</p><span>Configure Evaluation →</span></button>
              <button><Icon>↗</Icon><h3>Predict Harvest Yield</h3><p>Simulate harvest performance based on weather and soil health forecasts.</p><span>Generate Forecast Model →</span></button>
              <button onClick={() => onNavigate('simulation')}><Icon>☁</Icon><h3>What-If Weather Scenarios</h3><p>Assess seasonal resilience under drought and temperature shifts.</p><span>Launch Climate Lab →</span></button>
            </div>
          </article>
        </div>

        <aside className="dashboard-side">
          <article className="panel opportunity-panel">
            <div className="opportunity-icon">✣</div>
            <h3>Seeding Window Opportunity</h3>
            <p>Current soil moisture (27%) and projected 2-hour rain pattern indicate optimal seeding conditions for pulse and cereal crops.</p>
            <div className="mini-warning"><b>!</b><div><strong>POTENTIAL CLIMATE RISK</strong><p>Moderate dry-spell risk projected in week 3. High atmospheric stress may require irrigation support.</p></div></div>
            <div className="risk-actions"><p><span>◎</span><b>Calibrate sub-surface drip irrigation for 22 bar</b></p><p><span>▱</span><b>Finalize Sorghum or Soybean seeding plan (March 18)</b></p></div>
            <button className="green-button">Climate <span>→</span> Analysis</button>
            <button className="white-button">☷ <span>Run<br/>Simulation</span></button>
          </article>
          <article className="panel snapshot-panel">
            <div><h3>Plot 12 Field Snapshot</h3><p>Eastern Zone · 14.2 ha</p></div>
            <div className="snapshot-yield"><div><strong>88</strong><small>%</small><span>Potential Yield</span></div><div><strong>34.8%</strong><span>Target Moisture</span></div></div>
            <p><b>Stress Status:</b> Low humidity and soil moisture combine to reduce the immediate seeding window.</p>
            <div className="snapshot-next"><p><span>Topsoil Moisture</span><strong>34.8%</strong></p><p><span>Target Seeding</span><strong>Next 7 Days</strong></p></div>
          </article>
        </aside>
      </section>
    </div>
  )
}

export default Dashboard
