import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import { EMAIL, FORM_ENDPOINT, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../config.js';
import './Contact.css';

const TOPICS = ['Internship opportunity', 'Project collaboration', 'Freelance work', 'Just saying hi'];
const EMPTY = { name: '', email: '', topic: TOPICS[0], message: '' };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Please enter your name.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) errors.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) errors.message = 'Please write at least a short message (10+ characters).';
  return errors;
}

const Icons = {
  linkedin: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#292018" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z" />
    </svg>
  ),
  github: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="#292018" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  ),
  doc: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#292018" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h6" />
    </svg>
  ),
};

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto | error
  const [resumeOpen, setResumeOpen] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (FORM_ENDPOINT) {
      setStatus('sending');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        setValues(EMPTY);
      } catch {
        setStatus('error');
      }
    } else {
      // No form service yet: open the visitor's email app with the message filled in.
      const subject = encodeURIComponent(`${values.topic} — from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus('mailto');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      /* clipboard blocked — the address is still visible to copy by hand */
    }
  };

  const socials = [
    {
      key: 'linkedin',
      title: 'LinkedIn',
      text: 'Experience, Republic Polytechnic milestones and professional network.',
      foot: 'linkedin.com/in/may-thinzar-htet',
      href: LINKEDIN_URL,
      badge: <span className="social__badge social__badge--open">● Open to work</span>,
    },
    {
      key: 'github',
      title: 'GitHub',
      text: 'Full-stack web apps, Python scripts and open-source builds.',
      foot: 'github.com/mthinzar',
      href: GITHUB_URL,
      deco: 'grid',
    },
    {
      key: 'doc',
      title: 'Resume / CV',
      text: '1-page overview of my tech stack, UI/UX work and awards.',
      foot: 'Preview or Download PDF',
      href: RESUME_URL || null,
      badge: <span className="social__badge social__badge--pdf">PDF · UPDATED NOV 2026</span>,
      deco: 'paper',
    },
  ];

  return (
    <>
      <section className="section contact">
        <div className="contact__intro">
          <h1>
            Have an idea? <span>Let’s build something meaningful.</span>
          </h1>
          <p className="contact__lead">
            I&apos;m always open to internship opportunities, collaborations, and interesting projects. Feel free to reach out, and
            let&apos;s connect.
          </p>
          <div className="contact__email">
            <p>Prefer email?</p>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button type="button" className="contact__copy" onClick={copyEmail}>
              Copy
            </button>
          </div>
        </div>

        <form className="card contact__form" onSubmit={onSubmit} noValidate>
          <h2>Send me a message</h2>
          <p className="contact__req">Fields marked * are required.</p>

          <div className="contact__row">
            <label className="field">
              <span>Name *</span>
              <input value={values.name} onChange={set('name')} placeholder="e.g. Alex Tan" aria-invalid={!!errors.name} autoComplete="name" />
              {errors.name && <em>{errors.name}</em>}
            </label>
            <label className="field">
              <span>Email *</span>
              <input type="email" value={values.email} onChange={set('email')} placeholder="you@example.com" aria-invalid={!!errors.email} autoComplete="email" />
              {errors.email && <em>{errors.email}</em>}
            </label>
          </div>

          <label className="field">
            <span>What’s it about?</span>
            <select value={values.topic} onChange={set('topic')}>
              {TOPICS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Message *</span>
            <textarea rows={5} value={values.message} onChange={set('message')} placeholder="Tell me a little about the role or project…" aria-invalid={!!errors.message} />
            {errors.message && <em>{errors.message}</em>}
          </label>

          <button type="submit" className="contact__send" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message  →'}
          </button>
          {status === 'error' && <p className="contact__error">Something went wrong. Please email me directly instead.</p>}
          <p className="contact__note">I’ll reply to the email address you provide.</p>
        </form>
      </section>

      <section className="section socials" aria-labelledby="socials-title">
        <div className="section-heading">
          <p className="eyebrow">Elsewhere</p>
          <h2 id="socials-title">Find me online</h2>
        </div>

        <div className="socials__grid">
          {socials.map((s) => {
            const inner = (
              <>
                {s.deco === 'grid' && (
                  <span className="social__grid" aria-hidden="true">
                    {Array.from({ length: 28 }, (_, i) => (
                      <i key={i} style={{ opacity: [0.25, 0.5, 0.2, 0.8, 0.35, 0.6, 0.9][(i * 3) % 7] }} />
                    ))}
                  </span>
                )}
                {s.deco === 'paper' && (
                  <span className="social__paper" aria-hidden="true">
                    <i /> <i /> <i /> <i />
                  </span>
                )}
                <span className="social__top">
                  <span className="social__tile">{Icons[s.key]}</span>
                  <span className="social__right">
                    {s.badge}
                    <span className="social__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </span>
                <span className="social__title">{s.title}</span>
                <span className="social__text">{s.text}</span>
                <span className={`social__foot ${s.key === 'doc' ? 'social__foot--gold' : ''}`}>{s.foot}</span>
              </>
            );
            return s.href ? (
              <a key={s.key} className="social" href={s.href} target="_blank" rel="noreferrer">
                {inner}
              </a>
            ) : (
              <button key={s.key} type="button" className="social" onClick={() => setResumeOpen(true)}>
                {inner}
              </button>
            );
          })}
        </div>
      </section>

      <Modal open={status === 'sent' || status === 'mailto'} onClose={() => setStatus('idle')} labelledBy="sent-title" size="sm">
        <div className="sent__tick" aria-hidden="true">
          ✓
        </div>
        <h2 id="sent-title" className="modal__title" style={{ margin: '0 0 10px' }}>
          {status === 'sent' ? 'Message sent' : 'Almost there!'}
        </h2>
        <p className="modal__text">
          {status === 'sent'
            ? 'Thanks for reaching out! I’ll reply to the email address you provided.'
            : 'Your email app should now be open with your message filled in. Just press send there.'}
        </p>
        <button type="button" className="btn-sm btn-sm--dark" onClick={() => setStatus('idle')}>
          Done
        </button>
      </Modal>

      <Modal open={resumeOpen} onClose={() => setResumeOpen(false)} labelledBy="resume-title" size="sm">
        <p className="modal__eyebrow">Resume</p>
        <h2 id="resume-title" className="modal__title" style={{ margin: '0 0 10px' }}>
          May Thinzar Htet
        </h2>
        <p className="modal__text">My resume PDF is on its way. In the meantime, feel free to email me and I’ll send it over.</p>
        <a className="btn-sm btn-sm--dark" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Resume request')}`}>
          Email me
        </a>
      </Modal>
    </>
  );
}
