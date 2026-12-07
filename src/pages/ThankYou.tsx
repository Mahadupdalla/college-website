import { Link, useLocation } from 'react-router'

export function ThankYou() {
  // The state that Contact passed to navigate(). It is null if the user
  // opened /thank-you directly, so it has to be checked before use.
  const state: unknown = useLocation().state

  let name = ''
  if (typeof state === 'object' && state !== null && 'name' in state && typeof state.name === 'string') {
    name = state.name
  }

  return (
    <section>
      <h1>Thank you{name === '' ? '' : `, ${name}`}!</h1>
      <p className="lead">We have your message and will reply soon.</p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  )
}
