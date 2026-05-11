import Link from 'next/link';
import { contactDetails, hours, navLinks } from '@/lib/site-data';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">FAT <span>JOES</span></div>
          <p className="footer-copy">
            Perth&apos;s most addictive takeaway. The new site is structured like a real restaurant brand with
            separate pages for browsing, trust building and contact.
          </p>
        </div>

        <div>
          <h2 className="footer-title">Explore</h2>
          <div className="footer-links">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="footer-title">Hours</h2>
          <div className="footer-meta-list">
            {hours.map((item) => (
              <div key={item.day} className="footer-meta-row">
                <span>{item.day}</span>
                <strong>{item.time}</strong>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="footer-title">Contact</h2>
          <div className="footer-links">
            {contactDetails.map((detail) =>
              detail.href ? (
                <a key={detail.label} href={detail.href} target={detail.label === 'Address' ? '_blank' : undefined} rel={detail.label === 'Address' ? 'noreferrer' : undefined}>
                  <span>{detail.label}</span>
                  {detail.value}
                </a>
              ) : (
                <div key={detail.label}>
                  <span>{detail.label}</span>
                  {detail.value}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Fat Joes. All rights reserved.</p>
        <div className="footer-legal">
          <Link href="/contact">Allergens</Link>
          <Link href="/about">Catering</Link>
          <Link href="/reviews">Reviews</Link>
        </div>
      </div>
    </footer>
  );
}
