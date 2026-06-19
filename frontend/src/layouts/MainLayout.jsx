import { Outlet, useLocation } from 'react-router-dom'

function MainLayout() {
  const location = useLocation()
  const hideNav = location.pathname.includes('/configuracion')

  return (
    <div className="min-h-screen w-full bg-background flex flex-col relative font-sans text-foreground">
      <Outlet />
    </div>
  )
}

export default MainLayout
