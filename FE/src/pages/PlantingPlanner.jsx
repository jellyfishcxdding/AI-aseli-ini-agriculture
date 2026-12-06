import { useState } from 'react'

const initialTasks = [
  { title: 'Seedbed Calibration & Pre-Emergent Pass', detail: 'Plot 12 • John Deere 1775NT Planter • Target depth 3.8 cm', due: 'Due Apr 12' },
  { title: 'Sorghum Hybrid G-42 Seeding', detail: 'Plot 12 • 195,000 seeds/ha • Soil moisture 34.8%', due: 'Apr 14 – 16' },
  { title: 'Rhizobium Inoculant & Soybean Sowing', detail: 'Plot 08 • 18.5 ha • Row spacing 38 cm', due: 'Apr 18 – 21' },
]

function PlantingPlanner() {
  const [tasks, setTasks] = useState(initialTasks)
  const [checked, setChecked] = useState([])

  const addTask = () => {
    setTasks((current) => [...current, {
      title: 'New fieldwork task',
      detail: 'Green Valley Farm • Add task details',
      due: 'Unscheduled',
    }])
  }

  const toggleTask = (title) => {
    setChecked((current) => current.includes(title)
      ? current.filter((item) => item !== title)
      : [...current, title])
  }

  const exportTasks = () => {
    const csv = ['Task,Details,Schedule', ...tasks.map((task) => `"${task.title}","${task.detail}","${task.due}"`)].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'green-valley-fieldwork.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="new-page planner-page">
      <div className="breadcrumb">SPRING / EARLY SUMMER CYCLE 2026 <span>•</span> 4 ACTIVE FIELD PARCELS</div>
      <div className="page-heading planner-heading">
        <div><h1>Seasonal Planting Planner</h1><p>Synchronized sowing windows, soil preparation milestones, and weather-gated fieldwork schedules across Green Valley Farm.</p></div>
        <div className="heading-actions"><button className="light-button" onClick={exportTasks}>⇩ &nbsp; Export</button><button className="primary-button" onClick={addTask}>＋ &nbsp; Add Task</button></div>
      </div>

      <section className="planner-metrics">
        <article className="planner-metric"><span>ACTIVE SOWING WINDOW <i>▣</i></span><strong>Apr 12 – 24</strong><p>Optimal soil temp: 18.4°C</p></article>
        <article className="planner-metric"><span>PLANNED ACREAGE <i>▦</i></span><strong>68.5<small> ha</small></strong><p>4 parcels • 3 crop rotations</p></article>
        <article className="planner-metric"><span>SOIL READINESS SCORE <i>♧</i></span><strong>91<small> / 100</small></strong><p>Moisture &amp; NPK verified</p></article>
        <article className="planner-metric"><span>FROST-FREE HORIZON <i>☼</i></span><strong>164<small> days</small></strong><p>95% seasonal confidence</p></article>
      </section>

      <section className="planner-main-grid">
        <div className="planner-primary-column">
          <article className="planner-panel rotation-panel">
            <div className="planner-section-heading"><div><h2>Parcel Rotation Timeline</h2><p>April – August 2026 operational schedule</p></div><div className="rotation-legend"><span>Prep</span><span>Sowing</span><span>Vegetative / Care</span></div></div>
            <div className="timeline-months"><span>PARCEL &amp; CROP</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span></div>
            {[
              ['Plot 12 • Sorghum', '24.0 ha • Hybrid G-42', 11, 21, 49, 'Vegetative & Booting'],
              ['Plot 08 • Soybean', '18.5 ha • Pioneer 94Y', 17, 18, 45, 'Canopy & Pod Set'],
              ['Plot 15 • Maize', '16.0 ha • DKC Drought-Tol', 24, 18, 43, 'V6 – Tasseling'],
              ['Plot 04 • Chickpea', '10.0 ha • Cover Rotation', 13, 14, 35, 'N-Fixation Cycle'],
            ].map(([name, meta, prep, sow, grow, stage]) => (
              <div className="timeline-row" key={name}>
                <div className="timeline-crop"><b>{name}</b><span>{meta}</span></div>
                <div className="timeline-track"><i className="track-prep" style={{ left: `${prep}%`, width: '12%' }} /><i className="track-sow" style={{ left: `${prep + 13}%`, width: `${sow}%` }}>Sow</i><i className="track-grow" style={{ left: `${prep + 13 + sow + 2}%`, width: `${grow}%` }}>{stage}</i></div>
              </div>
            ))}
          </article>

          <article className="planner-panel tasks-panel">
            <div className="planner-section-heading"><h2>Upcoming Fieldwork Tasks</h2><small>{tasks.length} Tasks This Week</small></div>
            {tasks.map((task, index) => (
              <label className={`field-task${checked.includes(task.title) ? ' is-done' : ''}`} key={`${task.title}-${index}`}>
                <input type="checkbox" checked={checked.includes(task.title)} onChange={() => toggleTask(task.title)} />
                <span><b>{task.title}</b><small>{task.detail}</small></span><em>{task.due}</em>
              </label>
            ))}
          </article>
        </div>

        <aside className="planner-side-column">
          <article className="planner-panel suitability-panel">
            <div className="planner-section-heading"><h2>Fieldwork Suitability</h2><small>Seeding &amp; Spraying</small></div>
            {[
              ['Thu, Apr 10', '24°C • Wind 9 km/h', 'Optimal'],
              ['Fri, Apr 11', '25°C • Wind 11 km/h', 'Optimal'],
              ['Sat, Apr 12', '22°C • 4mm Shower', 'Caution'],
              ['Sun, Apr 13', '23°C • Wind 8 km/h', 'Optimal'],
            ].map(([date, weather, label]) => (
              <div className="weather-day" key={date}><b>{date}</b><span>{weather}</span><em className={label === 'Caution' ? 'caution' : ''}>{label}</em></div>
            ))}
          </article>
          <article className="planner-panel allocation-panel">
            <h2>Seed &amp; Input Allocation</h2><p>Inventory verified for April sowing block</p>
            {[
              ['Sorghum G-42 Seed', '312 kg'],
              ['Soybean Pioneer 94Y', '1,180 kg'],
              ['Granular Urea (46-0-0)', '2,400 kg'],
            ].map(([item, quantity]) => <div className="input-allocation" key={item}><span>{item}</span><b>{quantity}</b></div>)}
          </article>
        </aside>
      </section>
    </div>
  )
}

export default PlantingPlanner
