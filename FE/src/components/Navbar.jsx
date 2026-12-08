import { useRef } from 'react'

const navigation = [
  {
    label: 'MAIN MENU',
    links: [
      { id: 'dashboard', title: 'Dashboard', icon: '▦' },
      { id: 'crops', title: 'Crop Recommendation', icon: '♧' },
      { id: 'analysis', title: 'Climate Analysis', icon: '◉' },
      { id: 'yield', title: 'Yield Prediction', icon: '⌁' },
      { id: 'planner', title: 'Planting Planner', icon: '▤' },
    ],
  },
  {
    label: 'ANALYTICS',
    links: [
      { id: 'simulation', title: 'Climate Simulation', icon: '◌' },
      { id: 'comparison', title: 'Crop Comparison', icon: '⌘' },
    ],
  },
]

function Navbar({ page, onNavigate, isOpen, onClose }) {
  const dragRef = useRef(null)

  const handlePointerDown = (e) => {
    if (window.innerWidth <= 900) return

    dragRef.current = {
      startX: e.clientX,
      startWidth: document.querySelector('.agri-sidebar').getBoundingClientRect().width,
    }

    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!dragRef.current) return

    const diff = e.clientX - dragRef.current.startX
    const newWidth = Math.min(
      420,
      Math.max(220, dragRef.current.startWidth + diff)
    )

    document.documentElement.style.setProperty(
      '--sidebar-width',
      `${newWidth}px`
    )
  }

  const handlePointerUp = () => {
    dragRef.current = null
  }

  return (
    <aside className={`agri-sidebar${isOpen ? ' agri-sidebar--open' : ''}`}>
      <div className="agri-brand">
        <div className="agri-brand-mark">A</div>
        <div>
          <strong>AgriSense</strong>
          <span>AI DECISION<br />SUPPORT</span>
        </div>
        <button className="agri-sidebar-close" aria-label="Close navigation" onClick={onClose}>
          ×
        </button>
      </div>

      <nav className="agri-navigation" aria-label="Main navigation">
        {navigation.map((group) => (
          <div className="agri-nav-group" key={group.label}>
            <p>{group.label}</p>
            {group.links.map((link) => (
              <button
                className={`agri-nav-link${page === link.id ? ' is-active' : ''}`}
                key={link.id}
                onClick={() => !link.disabled && onNavigate(link.id)}
                disabled={link.disabled}
                aria-current={page === link.id ? 'page' : undefined}
              >
                <span className="agri-nav-icon" aria-hidden="true">{link.icon}</span>
                <span>{link.title}</span>
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="agri-sidebar-bottom">
        <button
          className={`agri-settings${page === 'settings' ? ' is-active' : ''}`}
          onClick={() => onNavigate('settings')}
          aria-current={page === 'settings' ? 'page' : undefined}
        >
          <span aria-hidden="true">⚙</span> Settings
        </button>
        <div className="agri-user">
          <div className="agri-avatar">MV</div>
          <div>
            <strong>Marcus Vance</strong>
            <span>Green Valley Farm · Zone 4B</span>
          </div>
          <span className="agri-user-chevron">⌃</span>
        </div>
      </div>

      <div
        className="agri-sidebar-resizer"
        role="separator"
        aria-label="Resize sidebar"
        aria-orientation="vertical"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
    </aside>
  )
}

export default Navbar