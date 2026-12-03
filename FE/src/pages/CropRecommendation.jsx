function CropCard({ rank, name, latin, image, match, water, yieldValue, yieldUnit, period, description, risk, level }) {
  return (
    <article className={`crop-card crop-card--${level || 'blue'}`}>
      <div className="crop-card-image">
        {image}
        {rank === 1 && <span className="crop-rank">✓ 96% Match</span>}
      </div>
      <div className="crop-card-body">
        <h3>{name} <em>({latin})</em></h3>
        <p>{description}</p>
        <div className="crop-stats">
          <div><span>EST. YIELD / HA</span><strong>{yieldValue}</strong><small>{yieldUnit}</small></div>
          <div><span>GROWING CYCLE</span><strong>{period}</strong></div>
          <div><span>{risk}</span><strong>{level === 'green' ? 'High' : 'Moderate'}</strong></div>
        </div>
      </div>
      {rank > 1 && <div className="crop-match"><b>{match}%</b><span>Match</span></div>}
    </article>
  )
}

function CropRecommendation() {
  return (
    <div className="recommendation-page">
      <div className="breadcrumb">TRAINING 04 <span>›</span> REGIONAL CROP &amp; FIELD DATA <span>›</span> UPDATED TODAY</div>
      <div className="page-heading">
        <div><h1>AI Crop Recommendation</h1><p>Discover crops that match your land and environmental conditions using smart, multi-factor machine learning models.</p></div>
        <button className="outline-button">↻ &nbsp; Reset History</button>
      </div>

      <section className="recommendation-grid">
        <aside className="recommendation-inputs">
          <article className="input-section">
            <span className="input-number">1</span><div><h3>Goal Test Information</h3><p>Enter your Marder’s soil metrics.</p></div>
            <div className="input-fields">
              <label><span>Nitrogen (kg/ha)</span><input defaultValue="140" /></label>
              <label><span>Phosphorus (kg/ha)</span><input defaultValue="42" /></label>
              <label><span>Potassium (kg/ha)</span><input defaultValue="85" /></label>
              <label><span>Soil pH</span><input defaultValue="6.4" /></label>
            </div>
          </article>
          <article className="input-section weather-input">
            <span className="input-number">2</span><div><h3>Weather &amp; Climate Conditions</h3><p>Select location data for your zone.</p></div>
            <div className="input-fields">
              <label><span>Temperature</span><input defaultValue="24.5" /></label>
              <label><span>Humidity (%)</span><input defaultValue="68" /></label>
              <label><span>Rainfall (mm)</span><input defaultValue="1100" /></label>
            </div>
          </article>
          <button className="generate-button">Generate AI Recommendation</button>
        </aside>

        <section className="crop-results">
          <div className="crop-results-heading"><h2>Top Recommended Crops</h2><div><span>Seasonal context: <b>Planting window</b></span><span>Model confidence: <b>96%</b></span></div></div>
          <CropCard rank={1} name="Soybean" latin="Glycine max" image={<div className="crop-photo soy-photo" />} match={96} yieldValue="3.4" yieldUnit="ton / ha" period="105–120 Days" description="Best match for your soil potassium and rainfall levels. Soybeans naturally enrich soil nutrients." risk="WATER NEED" level="green" />
          <CropCard rank={2} name="Grain Sorghum" latin="Sorghum bicolor" image={<div className="crop-photo sorghum-photo" />} match={91} yieldValue="105–120" yieldUnit="days" period="110–130 Days" description="Excellent drought tolerance and nutrient efficiency. Performs reliably under moderate dry spells." risk="LOW WATER" level="green" />
          <CropCard rank={3} name="Field Maize" latin="Zea mays" image={<div className="crop-photo maize-photo" />} match={84} yieldValue="7.2" yieldUnit="ton / ha" period="120–150 Days" description="Offers strong yield potential but requires careful irrigation. Suitable for high-nitrogen soils." risk="HIGHER WATER" level="orange" />
        </section>
      </section>

      <article className="model-summary">
        <h2><span>ⓘ</span> Why This Crop? Feature Importance</h2>
        <span>ANALYSIS INSIGHTS</span>
        <div className="model-summary-grid">
          <div><h4>Soil nutrient analysis</h4><p>The recommendation model ranked soybean as the top choice due to soil potassium levels and humidity balance.</p></div>
          <div><h4>Nitrogen &amp; Phosphorus</h4><p>Nitrogen and phosphorus show a strong positive relationship.</p></div>
          <div><h4>Rainfall Suitability · 91%</h4><p>Predicted rainfall meets the moisture threshold for the selected crops.</p></div>
          <div><h4>Temperature Match · 96%</h4><p>24.5°C is within the ideal range for soybean and sorghum growth.</p></div>
        </div>
      </article>
    </div>
  )
}

export default CropRecommendation
