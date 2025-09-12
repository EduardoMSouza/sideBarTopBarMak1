import { NavLink } from 'react-router-dom'
import { FiHome, FiBarChart2, FiActivity, FiList, FiSettings, FiHeart } from 'react-icons/fi'

const navItems = [
  { to: '/', icon: FiHome, label: 'Dashboard', end: true },
  { to: '/workouts', icon: FiActivity, label: 'Workouts' },
  { to: '/exercises', icon: FiList, label: 'Exercises' },
  { to: '/nutrition', icon: FiHeart, label: 'Nutrition' },
  { to: '/progress', icon: FiBarChart2, label: 'Progress' },
  { to: '/settings', icon: FiSettings, label: 'Settings' },
]

function MenuItems() {
  return (
    <ul className="space-y-1">
      {navItems.map(({ to, icon: Icon, label, end }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive ? 'bg-green-50 text-green-700' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              }`
            }
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default MenuItems

