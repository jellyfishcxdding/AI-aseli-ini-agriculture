import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import CropRecommendation from './pages/CropRecommendation.jsx'
import ClimateSimulation from './pages/ClimateSimulation.jsx'
import Analysis from './pages/Analysis.jsx'
import YieldPrediction from './pages/YieldPrediction.jsx'
import PlantingPlanner from './pages/PlantingPlanner.jsx'
import CropComparison from './pages/CropComparison.jsx'
import Settings from './pages/Settings.jsx'

const pageTitles = {
  dashboard: 'Farm Dashboard',
  crops: 'Crop Recommendation',
  simulation: 'Climate Simulation',
  analysis: 'Climate Analysis',
  yield: 'Harvest Yield Prediction',
  planner: 'Seasonal Planting Planner',
  comparison: 'Multi-Crop Comparison',
  settings: 'Farm & System Settings',
}

function App() {
  const [page, setPage] = useState('dashboard')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('Overview')

  const navigate = (nextPage) => {
    setPage(nextPage)
    setMobileNavOpen(false)
  }

  return (
    <div className="agri-app">
      <Navbar
        page={page}
        onNavigate={navigate}
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
      {mobileNavOpen && (
        <button
          aria-label="Close navigation"
          className="agri-nav-scrim"
          onClick={() => setMobileNavOpen(false)}
        />
      )}
      <main className="agri-main">
        <header className="agri-topbar">
          <div className="agri-topbar-location">
            <button
              aria-label="Open navigation"
              className="agri-menu-toggle"
              onClick={() => setMobileNavOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
            <button className="agri-location-pill">
              <span className="agri-pin">⌖</span>
              <span>
                <strong>Green Valley Sector 4B</strong>
                <small>Central Highlands</small>
              </span>
              <span className="agri-chevron">⌄</span>
            </button>
            <span className="agri-weather-pill">
              <span>☀</span> 24°C Partly Cloudy · 68% Humidity
            </span>
            <span className="agri-model-pill">
              <span className="agri-status-dot" />
              AI Model Ready
            </span>
          </div>
          <div className="agri-topbar-tools">
            <label className="agri-search">
              <span>⌕</span>
              <input aria-label="Search" placeholder="Search parcels, telemetry, models..." />
              <kbd>⌘K</kbd>
            </label>
            <button className="agri-notification" aria-label="Notifications">
              ♧<i />
            </button>
          </div>
        </header>

        <div className="agri-page-wrap">
          {page === 'dashboard' && (
            <Dashboard activeTab={activeTab} onTabChange={setActiveTab} onNavigate={navigate} />
          )}
          {page === 'crops' && <CropRecommendation />}
          {page === 'simulation' && <ClimateSimulation />}
          {page === 'analysis' && <Analysis />}
          {page === 'yield' && <YieldPrediction />}
          {page === 'planner' && <PlantingPlanner />}
          {page === 'comparison' && <CropComparison />}
          {page === 'settings' && <Settings />}
        </div>
        <footer className={`agri-footer${['yield', 'planner', 'comparison', 'settings'].includes(page) ? ' agri-footer--new' : ''}`}>
          <span>◈ AgriSense AI Project Prototype · Built with Python &amp; scikit-learn · Sample Regional Data</span>
          <span>Illustrative enterprise prototype data calibrated for demonstration purposes</span>
        </footer>
      </main>
      <span className="sr-only" aria-live="polite">
        {pageTitles[page]}
      </span>
    </div>
  )
}

export default App
