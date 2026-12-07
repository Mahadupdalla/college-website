import { Link } from 'react-router'

export function Home() {
  return (
    <section>
      <h1>Welcome to Delhi College</h1>
      <p className="lead">Practical courses in ICT, business and hospitality, taught by people who work in the field.</p>
      {/* Link changes the URL without reloading the page */}
      <Link className="button" to="/courses">
        See our courses
      </Link>
    </section>
  )
}
