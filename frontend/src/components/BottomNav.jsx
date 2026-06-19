import { NavLink } from 'react-router-dom'

function BottomNav() {
  const navItems = [
    { to: '/', icon: 'lucide:house', label: 'Inicio' },
    { to: '/reportes/operativo', icon: 'lucide:chart-bar', label: 'Reportes' },
    { to: '/reportes/cancelaciones', icon: 'lucide:funnel', label: 'Filtros' },
    { to: '/configuracion', icon: 'lucide:user', label: 'Perfil' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border flex justify-around items-center p-3 pb-6 shadow-lg z-20">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-muted-foreground'}`
          }
        >
          <iconify-icon icon={item.icon} class="text-xl"></iconify-icon>
          <span className="text-[10px]">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav
