
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, Linkedin } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { profile, socialLinks, web3formsKey } from '../data'

const FORM_URL = 'https://api.web3forms.com/submit'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  async function submit(e) {
    e.preventDefault()

    const subject = `New Portfolio Inquiry from ${form.name}`

    // No Access Key yet: open the visitor's email app with the message filled in
    if (!web3formsKey) {
      const body = `${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`
      window.location.href = `${socialLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('Your email app should open now. Please press send there.')
      return
    }

    setSending(true)
    setStatus('')

    try {
      const response = await fetch(FORM_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({ access_key: web3formsKey, subject, ...form })
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message.')
      }

      setStatus('Thank you! Your message has been sent successfully.')

      setForm({
        name: '',
        email: '',
        message: ''
      })

    } catch (error) {
      console.error('Contact form error:', error)

      setStatus(
        error.message === 'Failed to fetch'
          ? 'Unable to connect to the server. Please try again.'
          : error.message || 'Unable to send message. Please try again.'
      )

    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">

        <SectionHeading
          eyebrow="LET'S CONNECT"
          title="Have a good idea?"
          accent="Let's talk."
        />

        <div className="contact-grid">

          <div className="contact-copy">

            <p>
              I'm open to meaningful opportunities, collaborations
              and conversations about building useful digital experiences.
            </p>

            <a href={socialLinks.email} className="contact-detail">
              <Mail size={18} />
              {profile.email}
            </a>

            <a
              href={`tel:${profile.phone.replaceAll(' ', '')}`}
              className="contact-detail"
            >
              <Phone size={18} />
              {profile.phone}
            </a>

            <div className="contact-detail">
              <MapPin size={18} />
              {profile.location}
            </div>

            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-detail"
            >
              <Linkedin size={18} />
              LinkedIn Profile
            </a>

          </div>

          <motion.form
            className="contact-form"
            onSubmit={submit}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Your name"
                required
                minLength="2"
                maxLength="80"
              />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@email.com"
                required
                maxLength="120"
              />
            </label>

            <label>
              Your message
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="Tell me a little about your idea..."
                required
                minLength="10"
                maxLength="2000"
                rows="4"
              />
            </label>

            <button
              className="button button-primary"
              type="submit"
              disabled={sending}
            >
              {sending ? 'Sending...' : 'Send a message'}
              <ArrowUpRight size={17} />
            </button>

            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}

          </motion.form>

        </div>
      </div>
    </section>
  )
}
