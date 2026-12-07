import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // navigate lets code move to another page, here after the form is sent
  const navigate = useNavigate()

  function handleSubmit(event: FormEvent) {
    // Stop the browser from reloading the page
    event.preventDefault()

    if (name.trim() === '' || message.trim() === '') {
      setError('Enter your name and a message.')
      return
    }
    if (!email.includes('@')) {
      setError('Enter a valid email address.')
      return
    }

    // There is no server in this project, so the message is not sent anywhere.
    // The name is passed along so the next page can greet the person.
    navigate('/thank-you', { state: { name: name.trim() } })
  }

  return (
    <section>
      <h1>Contact us</h1>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Message
          <textarea rows={4} value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <button type="submit" className="button">
          Send message
        </button>
        {error !== '' && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  )
}
