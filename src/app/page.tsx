import { HeroSlider } from "@/components/home/HeroSlider";
import { Loader } from "@/components/home/Loader";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { QuoteForm } from "@/components/home/QuoteForm";
import { ScrollEffects } from "@/components/home/ScrollEffects";
import { Services } from "@/components/home/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader, TopBar } from "@/components/SiteHeader";
import { WhatsApp } from "@/components/WhatsApp";

const sectors = ["Factories", "Warehouses", "Logistics", "Sports venues", "Offices", "Retail and malls", "Roads and parking", "Oil and gas", "Petrochemical", "Mining"];

const gallery = [
  "Al Nasr Club, Dubai",
  "Aldar Property",
  "Hard Precast Building Systems (HPBS), Dubai",
  "New Site, Sharjah",
  "Oasis Water, Dubai",
  "Public Parking Lots, Sharjah",
  "Sports Light, Dubai",
  "Transmed, Dubai",
  "West Coast Cleaning & Environmental Services, Dubai",
];

const clients = [
  ["danube", "Danube"],
  ["khansaheb", "Khansaheb"],
  ["sharjah-islamic-bank", "Sharjah Islamic Bank"],
  ["safco", "SAFCO"],
  ["al-ghurair", "Al Ghurair"],
  ["mitsubishi", "Mitsubishi"],
  ["essa-al-ghurair", "Essa Al Ghurair"],
  ["life-pharmacy", "Life Pharmacy"],
];

const contacts = [
  {
    label: "Phone",
    value: <a href="tel:+971525105986">+971 52 510 5986</a>,
    icon: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.8 3.3a2 2 0 0 1-.6 2.1L8 10.4a16 16 0 0 0 5.6 5.6l1.3-1.3a2 2 0 0 1 2.1-.6l3.3.8a2 2 0 0 1 1.7 2z" />,
  },
  {
    label: "Email",
    value: <a href="mailto:info@cespledme.com">info@cespledme.com</a>,
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
  {
    label: "Address",
    value: <span>Warehouse No. 13, Industrial Area, Sharjah, UAE · P.O. Box 50036</span>,
    icon: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
];

export default function Home() {
  return (
    <div>
      <Loader />
      <TopBar />
      <SiteHeader current="/" variant="home" />
      <ScrollEffects />
      <div className="bars" />
      <HeroSlider />

      <section id="about" className="about2">
        <div className="wrap a2">
          <div className="collage">
            <img className="c1" data-speed="-.05" src="/images/image-2.jpg" alt="Warehouse lighting" />
            <img className="c2" data-speed=".08" src="/images/factory-store-lighting.jpg" alt="Factory store lighting" />
            <img className="c3" data-speed="-.11" src="/images/football-pitch-lighting.jpg" alt="Football pitch lighting" />
          </div>
          <div>
            <h2>About us</h2>
            <p className="lead">We are a leading industrial LED specialists in UAE. Our LED lighting solutions reduce energy consumption, improve safety and create a more productive working environment.</p>
            <p className="lead">We focus on safety-oriented lighting for demanding industrial environments, backed by local inventory, technical support and a reliable 5 years warranty.</p>
            <p className="lead">We help facility owners reduce power expenses and maintenance cost through reliable LED lighting solutions.</p>
            <ul className="ticks">
              <li>Large local inventory for prompt delivery</li>
              <li>Technical support</li>
              <li>5 years warranty</li>
            </ul>
            <a className="btn" href="#quote">Talk to our team</a>
          </div>
        </div>
      </section>

      <section id="products" className="cat">
        <div className="wrap">
          <h2>Our products</h2>
          <p className="lead">A range of LED lighting solutions for industrial, outdoor and commercial spaces.</p>
          <ProductShowcase />
        </div>
      </section>

      <section id="services" className="services section service-motion">
        <div className="service-heading section-heading">
          <div>
            <p className="eyebrow"><span /> OUR SERVICES</p>
            <h2>What we <em>do.</em></h2>
          </div>
          <p>Support for lighting projects at every stage, whether planning a new environment or updating an existing one.</p>
        </div>
        <Services />
        <div className="service-motion-foot">
          <a className="btn gold" href="#quote">Discuss your project</a>
        </div>
      </section>

      <section id="sectors" className="sectors fixedbg">
        <div className="wrap">
          <h2>Where we work</h2>
          <p className="lead">Lighting for demanding spaces across the UAE.</p>
          <div className="chips">
            {sectors.map((sector) => <span key={sector}>{sector}</span>)}
          </div>
        </div>
      </section>

      <section id="gallery">
        <div className="wrap">
          <h2>OUR VALUABLE LIGHTING PROJECTS</h2>
          <p className="lead">Our lighting installations.</p>
          <div className="gallery">
            {gallery.map((name) => (
              <div className="project-card" key={name}>
                <img src={`/projects%20images/${encodeURIComponent(name)}.png`} alt={name} loading="lazy" decoding="async" />
                <p className="project-name">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="clientsec">
        <div className="wrap">
          <h2 style={{ marginBottom: 22 }}>Our clients</h2>
          <div className="clients">
            <div className="track">
              {/* Listed twice so the strip loops without a gap. */}
              {[...clients, ...clients].map(([file, name], i) => (
                <div key={i} aria-hidden={i >= clients.length || undefined}>
                  <img src={`/images/${file}.jpg`} alt={name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="blue" id="quote">
        <div className="wrap grid g2">
          <div>
            <h2>Get a quote or free site survey</h2>
            <p className="lead">Tell us about your site and our team will contact you.</p>
            <div className="quote-contact-list">
              {contacts.map((contact) => (
                <div className="quote-contact-item" key={contact.label}>
                  <span className="quote-contact-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                      {contact.icon}
                    </svg>
                  </span>
                  <div className="quote-contact-info">
                    <b>{contact.label}</b>
                    {contact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <SiteFooter />
      <WhatsApp />
    </div>
  );
}
