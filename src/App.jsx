import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Instagram, MapPin, Menu, MessageCircle, Phone, Scissors, X } from 'lucide-react';

const phone = '9553356595';
const whatsappNumber = '9553356595';

const looks = [
  {
    name: 'Precision styling',
    detail: 'Akhil Akkineni · On-set styling',
    image: '/images/styling-instagram-01.jpg',
    postUrl: 'https://www.instagram.com/p/C5ffWWCLMQD/?img_index=1',
    alt: 'Rakesh styling Akhil Akkineni’s hair on set',
  },
  {
    name: 'Volume & texture',
    detail: 'Allu Arjun · Signature style',
    image: '/images/styling-instagram-02.jpg',
    postUrl: 'https://www.instagram.com/p/C5fewtUrUde/?img_index=1',
    alt: 'Rakesh shaping Allu Arjun’s hairstyle',
  },
  {
    name: 'Film styling',
    detail: 'Akhil Akkineni · Mr. Agent',
    image: '/images/styling-instagram-03.jpg',
    postUrl: 'https://www.instagram.com/p/CrjTqbKSBNf/',
    alt: 'Rakesh adjusting Akhil Akkineni’s hair on the Mr. Agent set',
  },
];

function HairToolsArtwork() {
  return (
    <svg className="hair-tools-art" viewBox="0 0 720 620" role="img" aria-label="Illustration of barber scissors, a comb, a straight razor, and clippers">
      <defs>
        <linearGradient id="toolGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2d8a9" />
          <stop offset=".48" stopColor="#b88d59" />
          <stop offset="1" stopColor="#6e5436" />
        </linearGradient>
        <linearGradient id="toolSteel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3eee4" />
          <stop offset=".52" stopColor="#9f9b93" />
          <stop offset="1" stopColor="#55534e" />
        </linearGradient>
        <radialGradient id="toolHalo">
          <stop offset="0" stopColor="#d4aa70" stopOpacity=".2" />
          <stop offset="1" stopColor="#d4aa70" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="390" cy="300" r="280" fill="url(#toolHalo)" />
      <circle cx="390" cy="300" r="238" fill="none" stroke="#c39a66" strokeOpacity=".24" />
      <circle cx="390" cy="300" r="211" fill="none" stroke="#f3eee4" strokeOpacity=".1" strokeDasharray="2 12" />
      <path d="M120 329a270 270 0 0 1 508-88M153 455a270 270 0 0 0 486-26" fill="none" stroke="#c39a66" strokeOpacity=".32" />

      {/* Tail comb */}
      <g transform="rotate(-43 534 319)" stroke="url(#toolGold)" strokeLinecap="round" strokeLinejoin="round">
        <rect x="511" y="111" width="42" height="315" rx="18" fill="#29241e" fillOpacity=".8" strokeWidth="2.5" />
        <path d="M520 137h24M520 153h24M520 169h24M520 185h24M520 201h24M520 217h24M520 233h24M520 249h24M520 265h24M520 281h24M520 297h24M520 313h24M520 329h24M520 345h24M520 361h24M520 377h24" strokeWidth="2" />
        <path d="M532 426v79c0 12 7 21 14 21s13-9 13-21v-41" fill="none" strokeWidth="4" />
      </g>

      {/* Barber shears */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M357 304 205 104c-8-11 7-24 18-15l187 184" fill="#29241e" stroke="url(#toolGold)" strokeWidth="7" />
        <path d="M357 304 535 126c10-10 24 3 15 15L388 325" fill="#29241e" stroke="url(#toolSteel)" strokeWidth="7" />
        <path d="M357 304c-39 12-90 57-125 111-21 33-28 59-16 70 12 12 38 0 69-24 40-31 74-81 88-125" fill="#26231f" stroke="url(#toolGold)" strokeWidth="7" />
        <path d="M357 304c38 13 85 53 121 103 24 34 35 62 22 74-13 12-40-2-71-28-38-33-69-78-82-119" fill="#26231f" stroke="url(#toolSteel)" strokeWidth="7" />
        <circle cx="269" cy="437" r="36" fill="#171614" stroke="url(#toolGold)" strokeWidth="7" />
        <circle cx="455" cy="433" r="36" fill="#171614" stroke="url(#toolSteel)" strokeWidth="7" />
        <circle cx="357" cy="304" r="13" fill="#c59c68" stroke="#f0d6ad" strokeWidth="3" />
        <circle cx="357" cy="304" r="4" fill="#33281c" />
      </g>

      {/* Classic straight razor */}
      <g transform="rotate(34 206 338)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M177 286h48v203c0 12-10 22-22 22h-4c-12 0-22-10-22-22z" fill="#27231e" stroke="url(#toolGold)" strokeWidth="3" />
        <path d="M177 286v-96c0-17 11-30 24-30h1c13 0 23 13 23 30v96" fill="#c5a06f" fillOpacity=".16" stroke="url(#toolSteel)" strokeWidth="4" />
        <path d="M184 201v75m14-104v103m15-74v75" stroke="#eee4d4" strokeOpacity=".72" strokeWidth="2" />
        <circle cx="201" cy="304" r="5" fill="#d3ad78" />
      </g>

      {/* Compact clipper */}
      <g transform="rotate(31 557 451)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M528 430q0-22 22-22h40q22 0 22 22v119q0 25-25 25h-34q-25 0-25-25z" fill="#24211d" stroke="url(#toolGold)" strokeWidth="3" />
        <path d="M530 426v-17h80v17M539 409v-20m14 20v-25m14 25v-28m14 28v-25m14 25v-20" stroke="url(#toolSteel)" strokeWidth="4" />
        <path d="M548 457h44M548 469h44" stroke="#d0aa75" strokeOpacity=".8" strokeWidth="2" />
        <circle cx="558" cy="500" r="5" fill="#d0aa75" />
        <path d="M552 526h37" stroke="#8e714c" strokeWidth="3" />
      </g>

      <g fill="#e4c391">
        <circle cx="159" cy="245" r="3" /><circle cx="588" cy="200" r="3" />
        <circle cx="620" cy="344" r="2" /><circle cx="218" cy="533" r="2.5" />
      </g>
      <path d="m146 374 4 10 10 4-10 4-4 10-4-10-10-4 10-4zM611 285l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#c59c68" fillOpacity=".78" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const today = new Date();
  const minBookingDate = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');

  const sendBooking = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      'Hi Rakesh, I would like to request an appointment. Please check availability and confirm this slot.',
      '',
      `Name: ${form.get('name')}`,
      `Phone: ${form.get('customerPhone')}`,
      `Haircut / service: ${form.get('service')}`,
      `Preferred date: ${form.get('date')}`,
      `Preferred time: ${form.get('time')}`,
      form.get('note') ? `Note: ${form.get('note')}` : '',
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Master of Hair Styling home">
          <span className="wordmark-icon"><Scissors size={18} /></span>
          <span>MASTER <i>OF</i> HAIR STYLING</span>
        </a>
        <nav id="main-nav" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#looks" onClick={() => setMenuOpen(false)}>Haircuts</a>
          <a href="#booking" onClick={() => setMenuOpen(false)}>Book a visit</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <button className="mobile-nav-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <a className="top-book" href="#booking" onClick={() => setMenuOpen(false)}>Book a cut <ArrowUpRight size={15} /></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-art"><HairToolsArtwork /></div>
          <div className="hero-copy">
            <p className="eyebrow"><span /> MEN’S GROOMING · BY RAKESH</p>
            <h1>A sharper cut.<br /><em>A better you.</em></h1>
            <p className="hero-description">Thoughtful cuts, clean fades, and styling made for you.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#booking">Book your appointment <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#looks">Explore haircuts <ArrowDown size={15} /></a>
            </div>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>THE CRAFT OF A GOOD CUT</span></div>
        </section>

        <section className="booking-steps" aria-label="How booking works">
          <div className="booking-step"><span>01</span><p>Find a look you like</p></div>
          <div className="booking-step"><span>02</span><p>Request a day and time</p></div>
          <div className="booking-step"><span>03</span><p>Rakesh confirms on WhatsApp</p></div>
        </section>

        <section className="looks-section" id="looks">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark-eyebrow">FROM THE STYLING CHAIR</p>
              <h2>Real work.<br /><em>Real style.</em></h2>
            </div>
            <p className="section-intro">A few looks and behind-the-scenes moments from Rakesh’s styling work. Tap a photo to view its original Instagram post.</p>
          </div>
          <div className="look-grid">
            {looks.map((look, index) => (
              <article className="look-card" key={look.name}>
                <a className="look-image-wrap" href={look.postUrl} target="_blank" rel="noreferrer" aria-label={`View Instagram post: ${look.name}`}>
                  <img src={look.image} alt={look.alt} loading="lazy" />
                  <span className="look-number">0{index + 1}</span>
                </a>
                <div className="look-meta"><div><h3>{look.name}</h3><p>{look.detail}</p></div><ArrowUpRight size={19} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="booking-section" id="booking">
          <div className="booking-heading">
            <p className="eyebrow dark-eyebrow">BOOK YOUR CHAIR</p>
            <h2>Choose a time.<br /><em>We’ll take it from here.</em></h2>
            <p>Submit your details to open a WhatsApp message to +91 85019134176. Review it and tap Send; Rakesh will reply to confirm whether the requested slot is available.</p>
          </div>
          <form className="booking-form" onSubmit={sendBooking}>
            <label className="booking-field">
              <span>Your name</span>
              <input name="name" autoComplete="name" placeholder="Name" required />
            </label>
            <label className="booking-field">
              <span>Your phone number</span>
              <input name="customerPhone" type="tel" autoComplete="tel" placeholder="Phone number" required />
            </label>
            <label className="booking-field">
              <span>Haircut or service</span>
              <select name="service" defaultValue="" required>
                <option value="" disabled>Select a service</option>
                <option>Haircut</option>
                <option>Fade or crop</option>
                <option>Scissor cut</option>
                <option>Beard trim</option>
                <option>Haircut and beard</option>
                <option>Other / not sure yet</option>
              </select>
            </label>
            <div className="booking-field-pair">
              <label className="booking-field">
                <span>Preferred date</span>
                <input name="date" type="date" min={minBookingDate} required />
              </label>
              <label className="booking-field">
                <span>Preferred time</span>
                <select name="time" defaultValue="" required>
                  <option value="" disabled>Select a time</option>
                  <option>10:00 AM</option><option>11:00 AM</option><option>12:00 PM</option>
                  <option>1:00 PM</option><option>2:00 PM</option><option>3:00 PM</option>
                  <option>4:00 PM</option><option>5:00 PM</option><option>6:00 PM</option>
                  <option>7:00 PM</option><option>8:00 PM</option>
                </select>
              </label>
            </div>
            <label className="booking-field booking-note">
              <span>Anything else? <small>Optional</small></span>
              <textarea name="note" rows="3" placeholder="A style reference, notes, or questions" />
            </label>
            <button className="button booking-submit" type="submit">Review &amp; send on WhatsApp <ArrowUpRight size={17} /></button>
            <p className="booking-hint">Your slot is a request until Rakesh confirms it in WhatsApp.</p>
          </form>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">YOUR CHAIR IS WAITING</p>
            <h2>Let’s get you<br /><em>looking sharp.</em></h2>
            <p>Message Rakesh to choose a time and tell us what you have in mind.</p>
            <a className="button button-light" href="#booking">Book an appointment <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-details">
            <a className="contact-row" href={`tel:+91${phone}`}><span className="contact-icon"><Phone size={18} /></span><span><small>CALL THE STUDIO</small><strong>+91 {phone}</strong></span><ArrowUpRight className="contact-arrow" size={17} /></a>
            <a className="contact-row" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Rakesh, I have a question about booking an appointment.')}`} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={18} /></span><span><small>WHATSAPP THE STUDIO</small><strong>+91 85019134176</strong></span><ArrowUpRight className="contact-arrow" size={17} /></a>
            <a className="contact-row" href="https://www.instagram.com/master_of_styling/" target="_blank" rel="noreferrer"><span className="contact-icon"><Instagram size={18} /></span><span><small>FOLLOW ALONG</small><strong>@master_of_styling</strong></span><ArrowUpRight className="contact-arrow" size={17} /></a>
            <div className="contact-row contact-location"><span className="contact-icon"><MapPin size={18} /></span><span><small>YOUR STYLIST</small><strong>Rakesh · Master Hair Stylist</strong></span></div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="wordmark" href="#home"><span className="wordmark-icon"><Scissors size={16} /></span><span>MASTER <i>OF</i> HAIR STYLING</span></a><span>Good hair starts with a good conversation.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  );
}
