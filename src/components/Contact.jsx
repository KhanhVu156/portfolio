import { useState } from 'react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data/profile.js'

export default function Contact() {
  const [state, setState] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    try {
      const res = await fetch(profile.formspree, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error(res.status)
      form.reset()
      setState('sent')
    } catch {
      setState('error')
    }
  }

  const info = [
    { icon: FaEnvelope, text: profile.email, href: `mailto:${profile.email}` },
    { icon: FaGithub, text: profile.github, href: profile.github },
    { icon: FaLinkedin, text: 'LinkedIn', href: profile.linkedin },
  ]

  return (
    <section id="contact" className="bg-white py-20 transition-colors dark:bg-night-card">
      <div className="container-x" data-aos="fade-up">
        <h2 className="section-title">Get In Touch</h2>
        <div className="mb-8 space-y-2 text-center">
          {info.map(({ icon: Icon, text, href }) => (
            <p key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-brand">
                <Icon className="text-brand" /> {text}
              </a>
            </p>
          ))}
        </div>
        <form onSubmit={onSubmit} className="mx-auto flex max-w-xl flex-col gap-4">
          <input className="field" type="text" name="name" placeholder="Your Name" required />
          <input className="field" type="email" name="email" placeholder="Your Email" required />
          <textarea className="field" name="message" placeholder="Your Message" rows="5" required />
          <button type="submit" disabled={state === 'sending'} className="btn self-center bg-brand text-white disabled:opacity-60">
            {state === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {state === 'sent' && <p className="text-center text-emerald-600">Message sent successfully!</p>}
          {state === 'error' && <p className="text-center text-red-500">There was a problem. Please try again.</p>}
        </form>
      </div>
    </section>
  )
}
