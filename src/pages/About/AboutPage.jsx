import { useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Icon from "../../components/ui/Icon";

const media = "/media/";
const benefits = [
  ["✧", "30+ Years", "of Experience"],
  ["⚒", "High-Quality", "Parts & Accessories"],
  ["⌁", "Proudly Serving", "Customers Australia-Wide"],
  ["♧", "Trusted by", "Land Rover Owners"],
];

function BenefitsStrip() {
  return (
    <section className="benefits-section about-benefits">
      <div className="container">
        <div className="benefit-grid">
          {benefits.map(([icon, title, copy]) => (
            <div className="benefit" key={title}>
              <Icon label={title}>{icon}</Icon>
              <div>
                <strong>{title}</strong>
                <span>{copy}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    if (email.trim()) setSubmitted(true);
  };
  return (
    <section className="newsletter" id="newsletter">
      <div className="container newsletter-grid">
        <div className="newsletter-block">
          <Icon label="Email" />
          <div>
            <p className="eyebrow">Exclusive discounts</p>
            <h2>Stay Connected</h2>
            <p>Subscribe to our news and get a 10% discount coupon!</p>
            <form onSubmit={submit}>
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSubmitted(false);
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                required
              />
              <button type="submit">
                {submitted ? "Subscribed" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>
        <div className="social-block">
          <p className="eyebrow">Join us in the group</p>
          <h2>Get Social</h2>
          <p>Follow along for product news, promotions and offers.</p>
          <div className="social-links">
            <a
              href="https://www.facebook.com/performancelandies"
              aria-label="Facebook"
            >
              <Icon label="Facebook" />
            </a>
            <a
              href="https://www.instagram.com/performancelandies/"
              aria-label="Instagram"
            >
              <Icon label="Instagram" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutPage({ menuOpen, setMenuOpen }) {
  return (
    <div className="site about-page" id="top">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <section
          className="about-hero"
          style={{ backgroundImage: `url(${media}about-3.jpg)` }}
        >
          <div className="about-hero-overlay" />
          <div className="container about-hero-content">
            <p className="about-breadcrumb">
              <a href="/">Home</a>
              <span>›</span>About Us
            </p>
            <h1>About Us</h1>
            <span className="about-title-rule" />
            <p>
              A trusted Australian source for Land Rover
              <br className="desktop-break" /> parts, accessories and expert
              support.
            </p>
          </div>
        </section>
        <section className="about-story section">
          <div className="container about-story-grid">
            <div className="about-feature-image image-accent-left">
              <img
                src={`${media}4WD.jpg`}
                alt="Land Rover Defender driving through the countryside"
              />
            </div>
            <div className="about-story-copy">
              <p className="eyebrow">Our story</p>
              <h2>Performance Landies</h2>
              <p>
                Performance Landies was born out of 30 years of experience from
                Davis Performance Landys. We created a spare parts division to
                service our loyal customer base.
              </p>
              <p>
                We specialise in Land Rover parts and accessories and all things
                Land Rover, providing genuine parts, expert advice and reliable
                service.
              </p>
            </div>
          </div>
        </section>
        <BenefitsStrip />
        <section className="about-expertise section">
          <div className="container about-expertise-grid">
            <div className="about-expertise-copy">
              <p className="eyebrow">What we do</p>
              <h2>Quality Parts. Real Expertise.</h2>
              <p>
                We provide parts to thousands of owners worldwide and aim to
                offer the highest level of service and quality genuine products
                to clients caring for vehicles that have been out of production
                for years or current.
              </p>
              <p>
                All parts are manufactured to Land Rover’s precise
                specifications by original suppliers wherever possible, with
                authentic Land Rover drawings and tooling used to ensure 100%
                authenticity. We list Genuine, OEM, and aftermarket parts.
              </p>
            </div>
            <div className="about-feature-image image-accent-right">
              <img
                src={`${media}quality-parts.jpg`}
                alt="Close-up of a Land Rover Defender grille"
                loading="lazy"
              />
            </div>
          </div>
        </section>
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
