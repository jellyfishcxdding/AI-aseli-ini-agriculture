import { useState } from 'react'

const initialSettings = {
  farmName: 'Green Valley Farm',
  operator: 'Marcus Vance',
  zone: 'Sector 4B • Central Highlands',
  units: 'Metric (°C, mm, kg/ha, t/ha)',
}

function Settings() { 
  const [settings, setSettings] = useState(initialSettings)
  const [saved, setSaved] = useState(false)
  const [reset, setReset] = useState(false)

  const updateSetting = (event) => {
    const { name, value } = event.target
    setSettings((current) => ({ ...current, [name]: value }))
    setSaved(false)
  }

  const saveSettings = (event) => {
    event.preventDefault()
    setSaved(true)
    setReset(false)
  }

  const resetTelemetry = () => {
    setSettings(initialSettings)
    setSaved(false)
    setReset(true)
  }

  return (
    <div className="new-page settings-page">
      <div className="page-heading settings-heading">
        <div><h1>Farm &amp; System Settings</h1><p>Manage Green Valley Farm parcel metadata, telemetry hardware, AgriSense-ML calibration, and climate alert thresholds.</p></div>
        <div className="heading-actions"><button className="light-button" type="button" onClick={() => { setSettings(initialSettings); setSaved(false) }}>Discard</button><button className="primary-button" type="button" onClick={() => { setSaved(true); setReset(false) }}>▣ &nbsp; {saved ? 'Changes Saved' : 'Save Changes'}</button></div>
      </div>

      <form className="settings-form" onSubmit={saveSettings}>
        <section className="settings-panel">
          <h2><span>♧</span> Farm Profile &amp; Regional Units</h2>
          <div className="settings-fields">
            <label>Farm Name<input name="farmName" value={settings.farmName} onChange={updateSetting} /></label>
            <label>Primary Operator<input name="operator" value={settings.operator} onChange={updateSetting} /></label>
            <label>Climate Zone &amp; Sector<input name="zone" value={settings.zone} onChange={updateSetting} /></label>
            <label>Measurement System<input name="units" value={settings.units} onChange={updateSetting} /></label>
          </div>
        </section>

        <section className="settings-panel telemetry-panel">
          <div className="settings-section-heading"><h2><span>◉</span> Connected Telemetry &amp; Data Feeds</h2><small>3 Active Streams</small></div>
          {[
            ['Plot 12 Sub-Surface Moisture Array', 'LoRaWAN Gateway • Syncs every 15 minutes', 'Online'],
            ['Sector 4B Micro-Weather Station', 'WS-4B Davis Vantage • Temp, RH, Wind, Solar', 'Online'],
            ['Regional Agricultural Dataset (FastAPI)', 'scikit-learn v2.4 • 10-year climatology baseline', 'Synchronized'],
          ].map(([name, description, status]) => (
            <div className="telemetry-stream" key={name}><span><b>{name}</b><small>{description}</small></span><em>{status}</em></div>
          ))}
        </section>

        <section className="settings-panel thresholds-panel">
          <h2><span>♧</span> Climate &amp; Agronomic Alert Thresholds</h2>
          <div className="threshold-grid">
            <label>FROST WARNING<strong>&lt; 2.0 °C</strong><small>SMS + Dashboard Push</small></label>
            <label>LOW SOIL MOISTURE<strong>&lt; 22.0 %</strong><small>Irrigation Trigger Alert</small></label>
            <label>HEAT STRESS BAND<strong>&gt; 34.5 °C</strong><small>Daily Digest</small></label>
          </div>
        </section>
      </form>

      <section className={`reset-panel${reset ? ' is-reset' : ''}`}>
        <div><h2>{reset ? 'Regional Prototype Data Restored' : 'Reset Regional Prototype Data'}</h2><p>{reset ? 'Default Plot 12 telemetry and climate simulation presets have been restored.' : 'Restore default Plot 12 telemetry and clear custom climate simulation presets.'}</p></div>
        <button onClick={resetTelemetry}>{reset ? '✓ Cache Restored' : 'Reset Telemetry Cache'}</button>
      </section>
    </div>
  )
}

export default Settings
