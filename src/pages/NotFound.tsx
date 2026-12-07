import { Link } from 'react-router'

export function NotFound() {
  return (
    <section>
      <h1>404: Page not found</h1>
      <p className="lead">There is no page at this address.</p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  )
}
