import { useState } from 'react';
import { Mail, MapPin, Send, Linkedin, Github, Instagram } from 'lucide-react';
import { SectionHeader } from './ui';

const FORMSPREE_URL = 'https://formspree.io/f/xgvgyddb';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMessage('');

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage('❌ Fill all of the column.');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage('✅ Message successfully sent! Thank you!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await response.json();
        const errorMessage = data.error || 'Server responded with an error.';
        setStatusMessage(`❌ Error sending message: ${errorMessage}`);
      }
    } catch {
      setStatusMessage('❌ Network error or failed to send the message. Try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isOk = statusMessage.startsWith('✅');

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          label="Contact"
          meta="Say hello"
          title={
            <>
              Get In <em className="serif accent">Touch</em>
            </>
          }
        />

        <p className="mono muted contact__sub">I like to discuss about new project or thing that i like.</p>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__block">
              <h3 className="contact__label">Contact Information</h3>

              <span className="mono muted" style={{ display: 'block', marginBottom: '0.5rem' }}>
                My Email
              </span>
              <a href="mailto:dhabitmuhammadfaqih@gmail.com" className="contact__email">
                dhabitmuhammadfaqih@gmail.com
              </a>

              <span className="mono muted" style={{ display: 'block', margin: '1.5rem 0 0.5rem' }}>
                My Location
              </span>
              <p className="contact__place" style={{ margin: 0 }}>
                <MapPin size={16} aria-hidden="true" />
                Gunung Putri, West Java, Indonesia
              </p>
            </div>

            <div className="contact__block">
              <h3 className="contact__label">Follow Me</h3>
              <div className="contact__socials">
                <a
                  href="https://linkedin.com/in/dh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my LinkedIn profile"
                  className="contact__social"
                >
                  <Linkedin size={20} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Voltsat"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my GitHub profile"
                  className="contact__social"
                >
                  <Github size={20} aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com/dhabitmfaqih"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my Instagram profile"
                  className="contact__social"
                >
                  <Instagram size={20} aria-hidden="true" />
                </a>
                <a href="mailto:dhabitmuhammadfaqih@gmail.com" aria-label="Send me an email" className="contact__social">
                  <Mail size={20} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="contact__label">Send Message</h3>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Input your name here"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Input your active email here"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What are you wanted to tell me about?"
                  required
                ></textarea>
              </div>

              {statusMessage && (
                <p role="status" aria-live="polite" className={`form-status ${isOk ? 'is-ok' : 'is-error'}`}>
                  {statusMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn--solid contact__submit"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}