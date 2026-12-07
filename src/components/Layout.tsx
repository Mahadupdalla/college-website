import { NavLink, Outlet } from 'react-router'

// The shared layout: the navigation bar and footer are drawn once,
// and <Outlet /> shows whichever child route matches the URL.
export function Layout() {
  return (
    <>
      <header className="site-header">
        <span className="site-name">Delhi College</span>
        <nav className="site-nav" aria-label="Main">
          {/* NavLink adds the class "active" by itself when its link matches the URL.
              "end" stops Home from being active on every page. */}
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-footer">Delhi College student project</footer>
    </>
  )
}
