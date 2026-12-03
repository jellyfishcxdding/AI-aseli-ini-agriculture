const navigation = [
  {
    label: 'MAIN MENU',
    links: [
      { id: 'dashboard', title: 'Dashboard', icon: '▦' },
      { id: 'crops', title: 'Crop Recommendation', icon: '♧' },
      { id: 'analysis', title: 'Climate Analysis', icon: '◉' },
      { id: 'disabled-yield', title: 'Yield Prediction', icon: '⌁', disabled: true },
      { id: 'disabled-planting', title: 'Planting Planner', icon: '▤', disabled: true },
    ],
  },
  {
    label: 'ANALYTICS',
    links: [
      { id: 'simulation', title: 'Climate Simulation', icon: '◌' },
      { id: 'disabled-comparison', title: 'Crop Comparison', icon: '⌘', disabled: true },
    ],
  },
]

function Navbar({ page, onNavigate, isOpen, onClose }) {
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
        <button className="agri-settings" disabled>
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
    </aside>
  )
}

export default Navbar
