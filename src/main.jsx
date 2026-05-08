import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MapPin,
  Phone,
  Star,
  Users,
  Coffee,
  Utensils,
} from "lucide-react";
import "./styles.css";

const data = {
  "slug": "fryde-cafe",
  "company": "Fryde Cafe",
  "category": "Restaurant / Cafe / Cultural Community Space",
  "city": "Belghoria, Kolkata",
  "website": "https://frydecafe.com/",
  "phone": "+91 89105 33376",
  "founderLine": "Sudipta Roy",
  "hero": "Belghoria's homely cafe for continental comfort, culture, and community gatherings.",
  "product": "Continental cafe food, beverages, sizzlers, and a vibrant cultural event space.",
  "personalization": "A space where Bengali warmth meets global flavors. Host your next exhibition, book launch, or private gathering with us.",
  "cta": "Book a Table",
  "services": [
    "Signature Fish n Chips",
    "Hand-tossed Pizzas",
    "Sizzlers & Grills",
    "Artisan Coffee",
    "Cultural Exhibitions",
    "Community Events"
  ]
};

const images = {
  hero: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
  event: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
  community: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
  pizza: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  sizzler: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
};

const contactHref = "tel:" + data.phone.replace(/\s/g, "");

function App() {
  return (
    <main className="site template-food">
      <nav className="nav">
        <div className="brand">
          <div className="mark"><Utensils size={24} /></div>
          <div className="brand-text">
            <strong>{data.company}</strong>
            <small>{data.city}</small>
          </div>
        </div>
        <div className="navlinks">
          <a href="#menu">Menu</a>
          <a href="#events">Events</a>
          <a href="#about">Our Story</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="navcta" href={contactHref}>
          <span>{data.cta}</span>
          <ArrowRight size={18} />
        </a>
      </nav>

      <header className="hero">
        <div className="heroGrid">
          <div className="heroCopy">
            <span className="eyebrow">{data.category}</span>
            <h1>{data.hero}</h1>
            <p className="lede">{data.personalization}</p>
            <div className="actions">
              <a className="button primary" href={contactHref}>
                {data.cta} <ArrowRight size={20} />
              </a>
              <a className="button secondary" href="#menu">
                View Menu
              </a>
            </div>
          </div>
          <div className="visual">
            <img className="heroImage" src={images.hero} alt="Fryde Cafe Interior" />
            <div className="visualPanel">
              <strong>Cozy & Cultural</strong>
              <p>Experience the perfect blend of homely comfort and premium continental dining in Belghoria.</p>
            </div>
            <div className="miniCard one">
              <Star size={18} fill="var(--accent)" />
              <strong>4.8/5 Rating</strong>
            </div>
            <div className="miniCard two">
              <Calendar size={18} />
              <strong>Events Every Weekend</strong>
            </div>
          </div>
        </div>
      </header>

      <section className="rail" id="menu">
        <article>
          <img src={images.fish} alt="Fish n Chips" />
          <span>01</span>
          <h3>Signature Fish n Chips</h3>
        </article>
        <article>
          <img src={images.pizza} alt="Pizzas" />
          <span>02</span>
          <h3>Gourmet Pizzas</h3>
        </article>
        <article>
          <img src={images.coffee} alt="Coffee" />
          <span>03</span>
          <h3>Artisan Coffee</h3>
        </article>
        <article>
          <img src={images.sizzler} alt="Sizzlers" />
          <span>04</span>
          <h3>Sizzlers & Grills</h3>
        </article>
      </section>

      <section className="section split" id="about">
        <div className="sectionHead">
          <span className="eyebrow">Our Story</span>
          <h2>A community-led cultural space.</h2>
          <p>Founded by {data.founderLine}, Fryde Cafe is more than just a restaurant. It's a hub for creators, students, and families to come together over great food and meaningful conversations.</p>
        </div>
        <div className="productGrid">
          <article id="events">
            <img src={images.event} alt="Cultural Event" />
            <div>
              <h3>Cultural Hub</h3>
              <p>From book launches to art exhibitions, we host events that celebrate local talent and culture.</p>
            </div>
          </article>
          <article>
            <img src={images.community} alt="Community" />
            <div>
              <h3>Work & Relax</h3>
              <p>The perfect spot for remote work, study sessions, or just a quiet afternoon with a book and coffee.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="proofBand">
        <div className="proofContent">
          <div className="sectionHead">
            <span className="eyebrow">Why Choose Us</span>
            <h2>Resilient, local, and family-like.</h2>
          </div>
          <div className="proofGrid">
            <article>
              <Users size={32} />
              <strong>1000+</strong>
              <span>Happy Guests</span>
            </article>
            <article>
              <Coffee size={32} />
              <strong>50+</strong>
              <span>Coffee Blends</span>
            </article>
            <article>
              <MapPin size={32} />
              <strong>Heart of</strong>
              <span>Belghoria</span>
            </article>
          </div>
        </div>
      </section>

      <section className="contactSection" id="contact">
        <div className="sectionHead">
          <span className="eyebrow">Get in Touch</span>
          <h2>Ready to host an event or book a table?</h2>
          <p>Contact us for private gatherings, exhibitions, or simply to reserve your spot for dinner.</p>
        </div>
        <div className="contactCard">
          <h2>Let's talk.</h2>
          <div className="info">
            <div className="info-item">
              <Phone size={24} />
              <span>{data.phone}</span>
            </div>
            <div className="info-item">
              <ExternalLink size={24} />
              <span>frydecafe.com</span>
            </div>
          </div>
          <a className="button" href={contactHref}>
            Call Us Now <ArrowRight size={20} />
          </a>
        </div>
      </section>

      <section className="mapSection">
        <div className="mapContainer">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3681.332304886!2d88.3790659!3d22.6640582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89dbeafd2f88f%3A0xbb7d99ce79f5d218!2sFryDe%20Cafe!5e0!3m2!1sen!2sin!4v1715165568420!5m2!1sen!2sin" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Fryde Cafe Location"
          ></iframe>
        </div>
      </section>

      <footer>
        <p>Concept mockup by Pantechsoft for outreach review. Template direction adapted from current Dribbble category patterns and matched with category-specific imagery.</p>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
