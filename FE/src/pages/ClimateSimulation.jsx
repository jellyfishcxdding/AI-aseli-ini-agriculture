function Slider({ label, value, unit }) {
  return (
    <label className="scenario-slider">
      <span>{label}<b>{value}<small>{unit}</small></b></span>
      <input type="range" defaultValue={50} />
    </label>
  )
}

function ClimateSimulation() {
  return (
    <div className="simulation-page">
      <div className="breadcrumb">CLIMATE BASELINE <span>›</span> 1981–2025 <span>›</span> SECTOR 4B</div>
      <div className="page-heading">
        <div><h1>Climate What-If Simulation</h1><p>Adjust environmental perturbations to predict 10–20 season crop stress and adaptation outcomes.</p></div>
        <div className="heading-actions"><button className="reset-button">↻ Reset</button><button className="outline-button">▦ &nbsp; SHARE</button></div>
      </div>

      <section className="scenario-card">
        <div className="scenario-heading"><div><b>◎</b><span><strong>Scenario Perturbation Vectors</strong><small>Adjust the climate assumptions from the 10-year rolling baseline.</small></span></div><div><span>Soybean (Glycine max)</span><span>Plant 12</span></div></div>
        <div className="scenario-sliders">
          <Slider label="Temperature Shift" value="+2.5" unit="°C" />
          <Slider label="Rainfall Variation" value="-20.0" unit="%" />
          <Slider label="Relative Humidity" value="-10.0" unit="%" />
        </div>
        <div className="scenario-note"><span><b>AI alert</b><br/>Estimated impact: 1.8–2.4°C increase in canopy stress</span><button className="green-button">Run Climate<br/>Simulation <span>›</span></button></div>
      </section>

      <section className="simulation-grid">
        <article className="panel projection-panel">
          <h3>Projected Results <span>Updated</span></h3>
          <div className="projection-cards">
            <div><span>GROWTH PERIOD</span><strong>24.2°C</strong><b>1,100mm 88%</b><p>Canopy temperature shift</p></div>
            <div><span>HEAT STRESS WINDOW</span><strong>26.7°C</strong><b>880mm 59%</b><p>Mid-season heat stress</p></div>
          </div>
        </article>
        <article className="panel stress-panel">
          <h3>Crop Suitability Stress <small>Score 0–100</small></h3>
          <div className="stress-row"><span>Yield Potential</span><b>96%</b><div><i style={{width:'96%'}} /></div></div>
          <div className="stress-row"><span>Low Yield</span><b>78%</b><div><i style={{width:'78%'}} /></div></div>
          <div className="stress-row"><span>High Stress</span><b>42%</b><div className="warning"><i style={{width:'42%'}} /></div></div>
        </article>
      </section>

      <section className="simulation-bottom-grid">
        <article className="panel curve-panel">
          <h3>Yield Sensitivity Curve <span>Crop temperature response</span></h3>
          <svg viewBox="0 0 500 210" role="img">
            <path d="M20 170 C130 150,180 100,250 120 S360 160,480 55" fill="none" stroke="#75a98e" strokeWidth="4" />
            <path d="M20 125 C130 115,200 105,270 82 S380 95,480 45" fill="none" stroke="#e09a78" strokeWidth="3" strokeDasharray="7 7" />
          </svg>
          <div className="curve-labels"><span>Baseline 24°C</span><span>3.40 ton (68%)</span></div>
        </article>
        <article className="panel resilience-panel">
          <h3>Crop Resilience Benchmark <span>Healthy range</span></h3>
          {['Grain Sorghum','Soybean','Rice','Field Maize'].map((crop, i) => (
            <div className="resilience-row" key={crop}><span>{crop}</span><b>{['91.4%','75%','68%','42%'][i]}</b><i><em style={{width:['91','75','68','42'][i]+'%'}} /></i></div>
          ))}
        </article>
      </section>

      <article className="adaptation-panel">
        <div className="adaptation-heading"><h2>Recommended Adaptation Options <small>Field Strategy</small></h2><button>Adaptation Rule Library</button></div>
        <div className="adaptation-grid">
          <div><b>01</b><h3>Advance Seeding Window</h3><p>Shift 10–14 days earlier to avoid heat stress.</p><button>Schedule</button></div>
          <div><b>02</b><h3>Irrigation Optimization</h3><p>Increase supplemental irrigation by 12–18% during the dry spell.</p><button>Update</button></div>
        </div>
      </article>
    </div>
  )
}

export default ClimateSimulation
