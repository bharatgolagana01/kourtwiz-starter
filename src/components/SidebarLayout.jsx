import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { TopToolbar } from '../features/layout/TopToolbar'
const navItems = [
  { label: 'Members', path: '/app/members', icon: '👥' },
  { label: 'Bookings', path: '/app/bookings', icon: '📅' },
  { label: 'Membership Plans', path: '/app/membership-plans', icon: '👑' },
  { label: 'Devices', path: '/app/devices', icon: '🎛️' },
  { label: 'Courts', path: '/app/courts', icon: '📍' },
  { label: 'Profile', path: '/app/profile', icon: '👤' },
  { label: 'Create Play', path: '/app/create-play', icon: '➕' },
  { label: 'Coach', path: '/app/coach', icon: '🎾' }
]

export default function SidebarLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()

  return (
    <div className={`kw-layout ${collapsed ? 'kw-layout--collapsed' : ''}`}>
      <aside className="kw-sidenav">
        <div className="kw-sidenav__header">
          <button className="kw-sidenav__logo" onClick={() => navigate('/')}>
            <img src="/images/logo.svg" alt="KourtWiz" height="28" />
          </button>
          <button
            className="kw-sidenav__toggle"
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
          >
            ☰
          </button>
        </div>

        <nav className="kw-sidenav__nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                'kw-sidenav__item' + (isActive ? ' kw-sidenav__item--active' : '')
              }
            >
              <span className="kw-sidenav__icon">{item.icon}</span>
              <span className="kw-sidenav__label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="kw-layout__content">
         <TopToolbar />
        <Outlet />
      </main>
    </div>
  )
}
