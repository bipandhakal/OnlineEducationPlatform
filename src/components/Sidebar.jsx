import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Sidebar.css'

export default function Sidebar() {
  const { user, enrolledCourses, notifications, dismissNotification } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showNotifs, setShowNotifs] = useState(false)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/courses', label: 'Courses' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/profile', label: 'Profile' },
  ]

  return (
    <>
      <button
        className="sidebar-toggle"
        onClick={() => setMobileOpen(p => !p)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <aside className={`sidebar ${mobileOpen ? 'sidebar--open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-logo">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            Online Education Platform
          </Link>
        </div>

        <nav className="sidebar-nav" aria-label="Site navigation">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
              {link.to === '/dashboard' && enrolledCourses.size > 0 && (
                <span className="sidebar-count">{enrolledCourses.size}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-notif">
            <button
              className="sidebar-notif-btn"
              onClick={() => setShowNotifs(p => !p)}
              aria-expanded={showNotifs}
            >
              Notifications
              {notifications.length > 0 && (
                <span className="sidebar-notif-count">{notifications.length}</span>
              )}
            </button>
            {showNotifs && notifications.length > 0 && (
              <div className="sidebar-notif-list" role="region" aria-label="Notifications">
                {notifications.slice(0, 5).map(n => (
                  <div key={n.id} className="sidebar-notif-item">
                    <span>{n.message}</span>
                    <button onClick={() => dismissNotification(n.id)} aria-label="Dismiss">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link to="/profile" className="sidebar-user" aria-label="Profile">
            <div className="sidebar-avatar">{user.avatar}</div>
            <div className="sidebar-user-info">
              <span className="sidebar-user-name">{user.name}</span>
              <span className="sidebar-user-email">{user.email}</span>
            </div>
          </Link>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
