import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'Catalog', to: '/catalog' },
  { label: 'Services', to: '/#services' },
  { label: 'Parts', to: '/#parts' },
  { label: 'Buy cars', to: '/cars' },
  { label: 'How it works', to: '/#how' },
]

const policyLinks = [
  { label: 'Privacy policy', to: '/#' },
  { label: 'Terms of use', to: '/#' },
  { label: 'Returns', to: '/#' },
  { label: 'Warranty', to: '/#' },
]

function IconX(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  )
}

const social = [
  { Icon: IconX, href: 'https://twitter.com', label: 'X' },
  { Icon: IconInstagram, href: 'https://instagram.com', label: 'Instagram' },
]

export function Footer() {
  return (
    <footer id="contact" className="border-t border-steel/60 bg-ink px-4 py-16 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/logo-carnalysys.png"
              alt="CARNALYSYS"
              className="h-11 w-11 rounded-full border border-steel/70 object-cover"
              loading="lazy"
              decoding="async"
            />
            <p className="font-display text-2xl font-black uppercase tracking-tight text-fog">CARNALYSYS</p>
          </div>
          <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-mist">
            Genuine automotive parts, assured delivery, and OEM brands — built for drivers who want clarity, not
            guesswork.
          </p>
          <div className="mt-6 flex gap-3">
            {social.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-steel/70 text-mist transition-[color,transform] hover:border-accent hover:text-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-fog">Links</h3>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-sans text-sm text-mist transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-fog">Policy</h3>
          <ul className="mt-5 space-y-3">
            {policyLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="font-sans text-sm text-mist transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-fog">Contact us</h3>
          <ul className="mt-5 space-y-4 font-sans text-sm text-mist">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>+91 90000 12345</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>hello@carnalysys.demo</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>Bangalore · Mumbai · Delhi NCR</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-6xl border-t border-steel/60 pt-8 text-center font-sans text-xs text-mist">
        © {new Date().getFullYear()} CARNALYSYS demo · Frontend only · No backend
      </div>
    </footer>
  )
}
