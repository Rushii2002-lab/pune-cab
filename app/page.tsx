const icon = (name: "car" | "shield" | "plane" | "clock" | "price" | "pin" | "phone" | "whatsapp" | "users" | "calendar" | "briefcase" | "heart" | "check" | "route" | "cab" | "star") => {
  const paths = {
    car: '<path d="M5 17h14l-1.5-6H6.5L5 17Z"/><path d="M7 11l1.5-4h7L17 11M7 17v2M17 17v2M3 14h2M19 14h2"/>',
    shield: '<path d="M12 3l7 3v5c0 4.6-2.8 7.8-7 10-4.2-2.2-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-5"/>',
    plane: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    price: '<path d="M20 12V5h-7L3 15l6 6 11-9Z"/><circle cx="16" cy="9" r="1"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    whatsapp: '<path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.6A9 9 0 1 1 21 11.5Z"/><path d="M8 7.5c.5 3 2.5 5.5 5.5 7l1.5-1.5 2 1c-.5 2-2 2.5-3.5 2-4-1.5-6.5-4-7.5-7.5-.5-1.5 0-3 1-3.5l1 2Z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.8M16 3.2a4 4 0 0 1 0 7.6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18M10 12v2h4v-2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h3a3 3 0 0 0 3-3V8a3 3 0 0 1 3-3"/>',
    cab: '<path d="M5 17h14l-1.5-6H6.5L5 17Z"/><path d="M7 11l1.5-4h7L17 11M7 17v2M17 17v2"/>',
    star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/>',
  };
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: paths[name] }} />;
};

const services = [
  ["Outstation Cab", "Comfortable one-way and round-trip rides across Maharashtra and beyond.", "route"],
  ["Airport Transfer", "Punctual Pune airport pickups and drops for hassle-free travel.", "plane"],
  ["Local Rental", "Flexible hourly rentals for errands, meetings and city travel.", "clock"],
  ["Corporate Travel", "Reliable travel arrangements for teams, guests and business trips.", "briefcase"],
  ["Wedding & Events", "Cab and traveller arrangements for guests and special occasions.", "heart"],
];

const routes = [
  ["Pune to Mumbai", "148 km", "Mumbai"],
  ["Pune to Shirdi", "187 km", "Shirdi"],
  ["Pune to Goa", "450 km", "Goa"],
  ["Pune to Mahabaleshwar", "120 km", "Mahabaleshwar"],
  ["Pune to Lonavala", "66 km", "Lonavala"],
  ["Pune to Nashik", "214 km", "Nashik"],
  ["Pune to Hyderabad", "560 km", "Hyderabad"],
];

const cityPhotos = [
  { city: "Mumbai", photos: ["Mumbai 1", "Mumbai 2", "Mumbai 3", "Mumbai 4", "Mumbai 5"].map((alt, index) => ({
    src: `/cities/mumbai${index + 1}.jpg`,
    alt,
  })) },
  { city: "Goa", photos: ["Goa 1", "Goa 2", "Goa 3", "Goa 4"].map((alt, index) => ({
    src: `/cities/Goa${index + 1}.jpg`,
    alt,
  })) },
];

const fleet = [
  ["Hatchback", "[ADD SEATS]", "[ADD LUGGAGE]", "AC"],
  ["Sedan (Dzire)", "[ADD SEATS]", "[ADD LUGGAGE]", "AC"],
  ["Ertiga", "[ADD SEATS]", "[ADD LUGGAGE]", "AC"],
  ["Innova / Crysta", "[ADD SEATS]", "[ADD LUGGAGE]", "AC"],
  ["Tempo Traveller", "[ADD SEATS]", "[ADD LUGGAGE]", "AC"],
];

export default function Home() {
  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#home" aria-label="CityCab home"><span className="brand-mark">{icon("car")}</span>CityCab</a>
          <nav className="nav-links" id="main-navigation" aria-label="Primary navigation">
            <a href="#home">Home</a><a href="#services">Services</a><a href="#routes">Routes</a><a href="#fleet">Fleet</a><a href="#about">About</a><a href="#contact">Contact</a>
            <a className="btn btn-primary" href="#booking">Book Now</a>
          </nav>
          <button className="menu-toggle" type="button" aria-label="Open navigation" aria-controls="main-navigation" aria-expanded="false">
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true"></div>
          <div className="container hero-inner">
            <div className="hero-copy reveal">
              <span className="eyebrow" style={{color:"#ffca3a"}}>Pune&apos;s intercity travel partner</span>
              <h1>Go farther with <span>CityCab.</span></h1>
              <p>Reliable outstation and intercity cab service across Pune and popular destinations in Maharashtra and India.</p>
              <div className="hero-badges"><span>24×7 service</span><span>Verified drivers</span><span>Transparent pricing</span></div>
            </div>
            <form className="booking-card reveal" id="booking" noValidate>
              <h2>Plan your ride</h2>
              <div className="trip-toggle" role="radiogroup" aria-label="Trip type">
                <label><input type="radio" name="tripType" value="One-way" defaultChecked/><span>One-way</span></label>
                <label><input type="radio" name="tripType" value="Round-trip"/><span>Round-trip</span></label>
                <label><input type="radio" name="tripType" value="Airport"/><span>Airport</span></label>
              </div>
              <div className="form-grid">
                <div className="field full"><label htmlFor="pickup">Pickup</label><input id="pickup" name="pickup" placeholder="Pickup area or city" required/></div>
                <div className="field full"><label htmlFor="drop">Drop</label><input id="drop" name="drop" placeholder="Destination" required/></div>
                <div className="field"><label htmlFor="date">Date</label><input id="date" name="date" type="date" required/></div>
                <div className="field"><label htmlFor="time">Time</label><input id="time" name="time" type="time" required/></div>
                <div className="field full"><label htmlFor="cabType">Cab type</label><select id="cabType" name="cabType" required><option value="">Choose a cab</option><option>Hatchback</option><option>Sedan (Dzire)</option><option>Ertiga</option><option>Innova / Crysta</option><option>Tempo Traveller</option></select></div>
              </div>
              <p className="form-error" role="alert"></p>
              <button className="btn btn-primary" type="submit">Get Fare on WhatsApp {icon("whatsapp")}</button>
            </form>
          </div>
        </section>

        <section className="trust-bar" aria-label="Service assurances">
          <div className="container trust-grid">
            {[["clock","24×7 service","Available around the clock"],["shield","Verified drivers","Background-checked chauffeurs"],["price","Transparent pricing","Clear fare breakdown"],["check","No hidden charges","Know before you go"]].map(([i,t,d]) => <div className="trust-item" key={t}><span className="trust-icon">{icon(i as "clock")}</span><div><strong>{t}</strong><span>{d}</span></div></div>)}
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className="section-heading reveal"><span className="eyebrow">What we offer</span><h2>Travel, your way</h2><p>Purpose-built cab services for quick commutes and memorable long journeys.</p></div>
            <div className="card-grid">
              {services.map(([title,copy,type]) => <article className="card service-card reveal" key={title}><span className="card-icon">{icon(type as "route")}</span><h3>{title}</h3><p>{copy}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section section-soft" id="routes">
          <div className="container">
            <div className="section-heading reveal"><span className="eyebrow">Popular destinations</span><h2>Routes from Pune</h2><p>Explore popular intercity routes. Starting fares need to be confirmed by CityCab.</p></div>
            <div className="card-grid">
              {routes.map(([route,distance,destination]) => <article className="card route-card reveal" key={route}>
                <img src={destination === "Mumbai" ? "/cities/mumbai1.jpg" : destination === "Goa" ? "/cities/Goa1.jpg" : `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=75`} alt={`Scenic journey to ${destination}`} loading="lazy"/>
                <div className="route-content"><div className="route-meta"><span>{distance}</span><strong>Starting fare: [ADD FARE]</strong></div><h3>{route}</h3><a className="btn btn-outline route-book" href="#booking" data-route={route}>Book {icon("route")}</a></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section" id="city-photos">
          <div className="container">
            <div className="section-heading reveal"><span className="eyebrow">Destination gallery</span><h2>Explore Mumbai and Goa</h2><p>Photos from the destinations available for travel planning.</p></div>
            {cityPhotos.map(({ city, photos }) => (
              <div className="city-gallery reveal" key={city}>
                <h3>{city}</h3>
                <div className="city-photo-grid">
                  {photos.map((photo) => <img src={photo.src} alt={photo.alt} loading="lazy" key={photo.src}/>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="fleet">
          <div className="container">
            <div className="section-heading reveal"><span className="eyebrow">Our fleet</span><h2>Choose your comfort</h2><p>From compact city rides to spacious group travel.</p></div>
            <div className="card-grid">
              {fleet.map(([name,seats,luggage,ac]) => <article className="card fleet-card reveal" key={name}><div className="fleet-image"><img src="/next.svg" alt={`${name} cab placeholder image`} loading="lazy"/></div><div className="fleet-content"><h3>{name}</h3><div className="fleet-specs"><span>Seats: {seats}</span><span>Luggage: {luggage}</span><span>{ac}</span></div></div></article>)}
            </div>
          </div>
        </section>

        <section className="section section-soft" id="about">
          <div className="container">
            <div className="section-heading reveal"><span className="eyebrow">Why CityCab</span><h2>Built around a better ride</h2></div>
            <div className="benefits-grid">
              {[["shield","Safety first","Verified chauffeurs and maintained vehicles."],["clock","Punctual pickups","We plan travel so you stay on schedule."],["price","Honest fares","Pricing clarity before your journey."],["phone","Easy assistance","Quick help for bookings and trip updates."],["route","Wide route coverage","Outstation and intercity travel from Pune."],["users","Professional drivers","Courteous chauffeurs for a comfortable ride."]].map(([i,t,d]) => <article className="benefit reveal" key={t}><span className="card-icon">{icon(i as "shield")}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading center reveal"><span className="eyebrow">Simple process</span><h2>How it works</h2></div>
            <div className="steps">
              {[["1","Choose route","Tell us your pickup, destination and travel details."],["2","Confirm cab","Share preferences and confirm availability and fare."],["3","Enjoy the ride","Meet your driver and travel comfortably."]].map(([n,t,d]) => <div className="step reveal" key={n}><div className="step-number">{n}</div><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="section section-soft">
          <div className="container"><div className="section-heading reveal"><span className="eyebrow">Testimonials</span><h2>Customer stories</h2></div><div className="testimonials-placeholder reveal">No existing CityCab testimonials were found in this workspace. [ADD REAL REVIEWS AND CUSTOMER NAMES WITH PERMISSION]</div></div>
        </section>

        <section className="section" id="faq">
          <div className="container">
            <div className="section-heading center reveal"><span className="eyebrow">Common questions</span><h2>Frequently asked questions</h2></div>
            <div className="faq-list reveal">
              {[["How do I book a cab?","Use the booking form to send your trip details on WhatsApp, or call CityCab."],["Can I change or cancel my trip?","Change and cancellation terms should be confirmed directly with CityCab before travel."],["Are tolls and parking included?","This depends on the quote. Confirm inclusions and extra charges before booking."],["Do you provide airport transfers?","Yes, airport pickup and drop options can be requested through the booking form."],["What payment methods are available?","Available payment methods need to be confirmed with CityCab."]].map(([q,a]) => <div className="faq-item" key={q}><h3><button className="faq-question" type="button" aria-expanded="false"><span>{q}</span><span aria-hidden="true">+</span></button></h3><div className="faq-answer"><p>{a}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="cta section" id="contact">
          <div className="container cta-inner reveal"><div><h2>Ready to travel?</h2><p>Call or WhatsApp Intercity Rides to plan your next ride.</p></div><div className="cta-actions"><a className="btn btn-primary contact-call" href="tel:+918805963225">Call +91 88059 63225</a><a className="btn btn-outline contact-whatsapp" href="https://wa.me/918805963225" style={{background:"white"}}>WhatsApp +91 88059 63225</a></div></div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div><a className="brand" href="#home"><span className="brand-mark">{icon("car")}</span>CityCab</a><p>Pune outstation and intercity cab service.</p></div>
            <div><h3>Quick links</h3><div className="footer-links"><a href="#services">Services</a><a href="#routes">Routes</a><a href="#fleet">Fleet</a><a href="#faq">FAQ</a></div></div>
            <div><h3>Contact</h3><p>+91 88059 63225<br/>+91 88059 63225<br/>support@cabforintercityride.com<br/>Dadaji Vasti, Lohgaon, Pune, Maharashtra 411047</p></div>
            <div><h3>Service areas</h3><p>Pune, Maharashtra and intercity destinations.</p></div>
          </div>
          <div className="copyright">© {new Date().getFullYear()} CityCab. All rights reserved.</div>
        </div>
      </footer>

      <div className="floating-actions" aria-label="Quick contact">
        <a className="call contact-call" href="#" aria-label="Call CityCab">{icon("phone")}</a>
        <a className="whatsapp contact-whatsapp" href="#" aria-label="WhatsApp CityCab">{icon("whatsapp")}</a>
      </div>
    </>
  );
}
