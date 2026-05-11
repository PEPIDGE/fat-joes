import Link from 'next/link';
import { contactDetails, deliveryAreas, hours } from '@/lib/site-data';

export const metadata = {
  title: 'Contact'
};

export default function ContactPage() {
  return (
    <>
      <section className="page-intro">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>
            Clear contact info, <em>opening hours</em> and delivery coverage.
          </h1>
          <p>
            This page gives the practical details customers expect from a real production website: phone, address,
            hours and service areas.
          </p>
        </div>
      </section>

      <section className="section-block">
        <div className="container contact-grid">
          {contactDetails.map((detail) => (
            <article key={detail.label} className="contact-card">
              <span>{detail.label}</span>
              {detail.href ? (
                <a href={detail.href} target={detail.label === 'Address' ? '_blank' : undefined} rel={detail.label === 'Address' ? 'noreferrer' : undefined}>
                  {detail.value}
                </a>
              ) : (
                <strong>{detail.value}</strong>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="container split-layout">
          <div>
            <span className="eyebrow">Opening hours</span>
            <h2 className="split-title">
              Hours that make sense for a <em>late-night takeaway</em>.
            </h2>
            <div className="stack" style={{ marginTop: 18 }}>
              {hours.map((item) => (
                <article key={item.day} className="info-card">
                  <h3>{item.day}</h3>
                  <p className="card-copy">{item.time}</p>
                </article>
              ))}
            </div>
          </div>
          <div>
            <span className="eyebrow">Delivery areas</span>
            <h2 className="split-title">
              Additional charges for <em>outer delivery zones</em>.
            </h2>
            <div className="grid-3" style={{ marginTop: 18 }}>
              {deliveryAreas.map((area) => (
                <article key={area.area} className="delivery-card">
                  <h3>{area.area}</h3>
                  <p className="card-copy">{area.fee}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container cta-card">
          <div className="section-heading">
            <span className="eyebrow">Need to order fast?</span>
            <h2>
              Call the shop or jump back to the <em>menu pages</em>.
            </h2>
          </div>
          <div className="action-row">
            <a className="primary-button" href="tel:+441738638638">
              Call now
            </a>
            <Link className="secondary-button" href="/menu">
              Full menu
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
