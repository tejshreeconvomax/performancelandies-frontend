import { useState } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Icon from '../../components/ui/Icon';
import './ContactPage.css';

const initialValues = { fullName: '', mobile: '', email: '', reason: '', message: '' };

function validateField(name, value) {
  const clean = value.trim();
  if (!clean) return 'Please fill in this field.';
  if (name === 'fullName' && clean.length < 2) return 'Enter your full name.';
  if (name === 'mobile') {
    const digits = clean.replace(/\D/g, '');
    const national = digits.startsWith('61') ? digits.slice(2) : digits;
    if (!/^0?4\d{8}$/.test(national)) return 'Enter a valid Australian mobile number.';
  }
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) return 'Enter a valid email address.';
  if (name === 'message' && clean.length < 10) return 'Please add a little more detail (at least 10 characters).';
  return '';
}

function ContactDetails() {
  return (
    <aside className="contact-details" aria-labelledby="contact-details-title">
      <div className="contact-details-heading">
        <span className="contact-kicker">Talk to a Land Rover specialist</span>
        <h2 id="contact-details-title">We’re here to help.</h2>
        <p>Need help choosing a part or checking an order? Reach our team directly.</p>
      </div>
      <div className="contact-details-list">
        <a className="contact-detail" href="https://maps.google.com/?q=18%2F62+Argyle+Street+South+Windsor+NSW+2756" target="_blank" rel="noreferrer">
          <Icon label="Address" className="contact-detail-icon" />
          <span><strong>Visit us</strong><span>18/62 Argyle Street<br />South Windsor, NSW 2756</span></span>
        </a>
        <a className="contact-detail" href="tel:0296791978">
          <Icon label="Phone" className="contact-detail-icon" />
          <span><strong>Call our team</strong><span>02 9679 1978</span></span>
        </a>
        <div className="contact-detail">
          <Icon label="Business hours" className="contact-detail-icon" />
          <span><strong>Opening hours</strong><span>9 am — 6 pm<br />Monday – Friday</span></span>
        </div>
        <a className="contact-detail" href="mailto:sales@performancelandies.com">
          <Icon label="Email" className="contact-detail-icon" />
          <span><strong>Email</strong><span>sales@performancelandies.com</span></span>
        </a>
      </div>
      <div className="contact-aside-note"><span aria-hidden="true">PL</span><p><strong>Real advice from people who know Land Rovers.</strong><br />Parts, fitment and touring support Australia-wide.</p></div>
    </aside>
  );
}

export default function ContactPage({ menuOpen, setMenuOpen }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setValidated(false);
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  function blurField(event) {
    const { name, value } = event.target;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  function submitForm(event) {
    event.preventDefault();
    const nextErrors = Object.fromEntries(Object.entries(values).map(([name, value]) => [name, validateField(name, value)]));
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setValidated(false);
      document.getElementById(Object.keys(nextErrors).find((name) => nextErrors[name]))?.focus();
      return;
    }
    setValidated(true);
  }

  const fieldProps = (name) => ({
    name,
    value: values[name],
    onChange: updateField,
    onBlur: blurField,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: errors[name] ? 'has-error' : '',
  });

  return (
    <div className="site contact-page" id="top">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <section className="contact-hero" style={{ backgroundImage: "url('/media/about-3.jpg')" }}>
          <div className="contact-hero-shade" />
          <div className="container contact-hero-copy">
            <p className="contact-breadcrumb"><a href="/">Home</a><span>›</span>Contact Us</p>
            <p className="eyebrow">Support for the road ahead</p>
            <h1>Contact Us</h1>
            <p>Tell us what you need. Our team will help you find the right way forward.</p>
          </div>
        </section>

        <section className="contact-main-section">
          <div className="container contact-layout">
            <ContactDetails />
            <section className="contact-form-panel" aria-labelledby="contact-form-title">
              <div className="contact-form-heading">
                <p className="eyebrow">Send an enquiry</p>
                <h2 id="contact-form-title">How can we help?</h2>
                <p>Complete the form and include any details that will help us answer your enquiry.</p>
              </div>
              <form className="contact-form" onSubmit={submitForm} noValidate>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="fullName">Full name <span>*</span></label>
                    <input id="fullName" type="text" autoComplete="name" placeholder="Your full name" {...fieldProps('fullName')} />
                    {errors.fullName && <small className="contact-error" id="fullName-error">{errors.fullName}</small>}
                  </div>
                  <div className="contact-field">
                    <label htmlFor="mobile">Mobile <span>*</span></label>
                    <input id="mobile" type="tel" inputMode="tel" autoComplete="tel" placeholder="04XX XXX XXX" {...fieldProps('mobile')} />
                    {errors.mobile && <small className="contact-error" id="mobile-error">{errors.mobile}</small>}
                  </div>
                </div>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="email">Email <span>*</span></label>
                    <input id="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
                    {errors.email && <small className="contact-error" id="email-error">{errors.email}</small>}
                  </div>
                  <div className="contact-field">
                    <label htmlFor="reason">Reason for contact <span>*</span></label>
                    <select id="reason" {...fieldProps('reason')}>
                      <option value="">Choose an enquiry type</option>
                      <option value="Order enquiry">Order enquiry</option>
                      <option value="Product enquiry">Product enquiry</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.reason && <small className="contact-error" id="reason-error">{errors.reason}</small>}
                  </div>
                </div>
                <div className="contact-field">
                  <label htmlFor="message">Message <span>*</span></label>
                  <textarea id="message" rows="6" placeholder="Tell us what you need help with…" {...fieldProps('message')} />
                  {errors.message && <small className="contact-error" id="message-error">{errors.message}</small>}
                </div>
                <div className="contact-submit-row">
                  <button type="submit" className="contact-submit">Check and send enquiry <span aria-hidden="true">→</span></button>
                  <span className="contact-required-note">* Required fields</span>
                </div>
                {validated && <p className="contact-form-status" role="status">Your details are valid. This preview doesn’t deliver messages yet; please use the phone or email details alongside the form to contact us.</p>}
              </form>
            </section>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
