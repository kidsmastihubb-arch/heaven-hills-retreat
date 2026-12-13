import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  CalendarDays,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleParking,
  Clock3,
  Coffee,
  ConciergeBell,
  Flame,
  Instagram,
  KeyRound,
  Luggage,
  Menu,
  MessageCircle,
  Mountain,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Utensils,
  Waves,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import image from "../assets/image.png";
import image2 from "../assets/image-2.png";
import image3 from "../assets/image-3.png";
import image4 from "../assets/image-4.png";
import image5 from "../assets/image-5.png";
import image6 from "../assets/image-6.png";
import image7 from "../assets/image-7.png";
import image8 from "../assets/image-8.png";
import image9 from "../assets/image-9.png";
import image10 from "../assets/image-10.png";
import { bookingEnquirySchema, buildWhatsAppEnquiryUrl } from "../lib/booking-validation";

export const Route = createFileRoute("/")({ component: Index });

const phone = "+918694000751";
const phoneDisplay = "+91 86940 00751";
const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3362.4705573711544!2d76.12998081127311!3d32.56697257364252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391cbdf61acca68d%3A0x98175ef2f90a6e00!2sHotel%20heaven%20hills!5e0!3m2!1sen!2sin!4v1797162785193!5m2!1sen!2sin";

const heroSlides = [
  {
    src: image,
    eyebrow: "A hillside hideaway in Chamba",
    title: "The mountains are closer than you think.",
  },
  {
    src: image3,
    eyebrow: "Slow mornings. Warm evenings.",
    title: "A stay shaped by Himalayan calm.",
  },
  {
    src: image7,
    eyebrow: "Gather above the valley",
    title: "Good food, glowing skies, lasting memories.",
  },
];

const gallery = [
  { src: image, alt: "Hotel Heaven Hills exterior with swimming pool", label: "The retreat" },
  { src: image3, alt: "Open terrace at Hotel Heaven Hills", label: "Open-air living" },
  { src: image4, alt: "Warmly lit hotel bedroom", label: "Deluxe room" },
  { src: image6, alt: "Rooftop dining room", label: "At the table" },
  { src: image7, alt: "Evening terrace gathering", label: "After sunset" },
  { src: image2, alt: "Wood-lined hotel lounge", label: "Quiet corners" },
  { src: image9, alt: "Warm wood hotel corridor", label: "A sense of place" },
  { src: image10, alt: "Hotel Heaven Hills sign", label: "Welcome home" },
];

const amenities = [
  [Wifi, "Free Wi-Fi"],
  [CircleParking, "On-site parking"],
  [Utensils, "Rooftop restaurant"],
  [Waves, "Swimming pool"],
  [ConciergeBell, "Room service"],
  [Sparkles, "Daily housekeeping"],
  [Luggage, "Luggage storage"],
  [Clock3, "24-hour front desk"],
  [ShieldCheck, "Security"],
  [Flame, "Bonfire arrangements"],
  [Mountain, "Trekking packages"],
  [CarFront, "Rental car assistance"],
] as const;

const attractions = [
  ["01", "Khajjiar", "A meadow among cedar forests and a beautiful day out from Chamba."],
  ["02", "Akhand Chandi Palace", "Discover the layered history and architecture of Chamba."],
  ["03", "Laxmi Narayan Temple", "A landmark temple complex in the heart of the old town."],
  ["04", "Chamunda Devi Temple", "A peaceful spiritual stop with a strong sense of place."],
  ["05", "Chamba Town", "Markets, temples, river air and the easy rhythm of local life."],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [formState, setFormState] = useState({
    guestName: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    adults: "2",
    children: "0",
    roomType: "Deluxe Room",
    message: "",
  });
  const [formMessage, setFormMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % heroSlides.length),
      6500,
    );
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage(null);
    const parsed = bookingEnquirySchema.safeParse(formState);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      setFormMessage({
        type: "error",
        text: firstIssue?.message ?? "Please check the details and try again.",
      });
      return;
    }
    window.open(buildWhatsAppEnquiryUrl(parsed.data), "_blank", "noopener,noreferrer");
    setFormMessage({
      type: "success",
      text: "Your enquiry is ready in WhatsApp. Please send it there so the hotel can confirm availability directly.",
    });
  };

  return (
    <main>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#top" aria-label="Hotel Heaven Hills home">
          <span className="brand-mark">HH</span>
          <span>
            <strong>HEAVEN HILLS</strong>
            <small>HOTEL · CHAMBA</small>
          </span>
        </a>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {["stay", "experiences", "gallery", "discover", "contact"].map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href="#enquire" onClick={() => setMenuOpen(false)}>
            Enquire <ArrowRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-slides">
          {heroSlides.map((item, index) => (
            <img
              key={item.src}
              src={item.src}
              alt="Hotel Heaven Hills"
              className={index === slide ? "is-active" : ""}
            />
          ))}
        </div>
        <div className="hero-shade" />
        <div className="hero-content reveal">
          <p className="eyebrow light">{heroSlides[slide].eyebrow}</p>
          <h1>{heroSlides[slide].title}</h1>
          <p className="hero-copy">
            Experience the beauty of Chamba at a warm, easygoing hillside hotel made for unhurried
            days.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#stay">
              Explore the hotel <ArrowDown size={16} />
            </a>
            <a className="text-link light" href="#enquire">
              Book your stay <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="hero-meta">
          <span>Village Phulnutala</span>
          <span className="meta-line" />
          <span>Chamba, Himachal Pradesh</span>
        </div>
        <div className="slider-controls">
          <button
            onClick={() => setSlide((slide - 1 + heroSlides.length) % heroSlides.length)}
            aria-label="Previous slide"
          >
            <ChevronLeft />
          </button>
          <div>
            {heroSlides.map((_, index) => (
              <button
                key={index}
                aria-label={`Go to slide ${index + 1}`}
                className={index === slide ? "active" : ""}
                onClick={() => setSlide(index)}
              />
            ))}
          </div>
          <button onClick={() => setSlide((slide + 1) % heroSlides.length)} aria-label="Next slide">
            <ChevronRight />
          </button>
        </div>
      </section>

      <section className="intro section-pad" id="stay">
        <div className="section-kicker">
          01 <span /> The house
        </div>
        <div className="intro-grid">
          <div>
            <h2>
              A softer side of the <em>Himalayas.</em>
            </h2>
          </div>
          <div>
            <p className="lead">
              Hotel Heaven Hills is a 3-star hillside stay in Village Phulnutala, just 2–3 km from
              Chamba town. Come for the mountain air, stay for the warmth that makes a place feel
              like yours.
            </p>
            <a className="text-link" href="#contact">
              Find your way here <ArrowRight size={16} />
            </a>
          </div>
        </div>
        <div className="feature-strip">
          <div>
            <span className="feature-number">01</span>
            <h3>Peaceful hillside location</h3>
            <p>Quiet enough to slow down, close enough to explore.</p>
          </div>
          <div>
            <span className="feature-number">02</span>
            <h3>Views worth waking up for</h3>
            <p>Open skies, wooded slopes and the changing mountain light.</p>
          </div>
          <div>
            <span className="feature-number">03</span>
            <h3>Hospitality with heart</h3>
            <p>Thoughtful essentials and a team that makes you feel welcome.</p>
          </div>
        </div>
      </section>

      <section className="rooms section-pad">
        <div className="section-kicker">
          02 <span /> Rest well
        </div>
        <div className="section-heading">
          <div>
            <h2>
              Rooms made for <em>recharging.</em>
            </h2>
          </div>
          <p>Comfortable, calm and considered. Choose the room that fits your Chamba escape.</p>
        </div>
        <div className="room-grid">
          <RoomCard
            imageSrc={image4}
            title="Deluxe Room"
            detail="Approx. 120 sq. ft."
            description="A warm double room with an attached bathroom, TV, complimentary mineral water and a valley view."
          />
          <RoomCard
            imageSrc={image5}
            title="Superior Deluxe Room"
            detail="Approx. 120 sq. ft."
            description="A restful double room with an attached bathroom, TV, complimentary mineral water and mountain views."
          />
        </div>
      </section>

      <section className="experiences section-pad" id="experiences">
        <div className="section-kicker light">
          03 <span /> Make a day of it
        </div>
        <div className="experience-layout">
          <div>
            <h2>
              Eat, swim, <em>gather.</em>
            </h2>
            <p className="lead light-text">
              From breakfast on the terrace to evenings under a sky full of stars, the best moments
              are often the simplest ones.
            </p>
            <a className="button button-outline" href="#enquire">
              Plan your stay <ArrowRight size={16} />
            </a>
          </div>
          <div className="experience-collage">
            <img src={image6} alt="Rooftop restaurant interior" />
            <img src={image7} alt="Evening terrace gathering" />
            <div className="collage-note">
              <Coffee size={19} />
              <span>
                Fresh food
                <br />
                <small>Easy conversations</small>
              </span>
            </div>
          </div>
        </div>
        <div className="experience-tags">
          <span>
            <Utensils size={16} /> Rooftop restaurant
          </span>
          <span>
            <Coffee size={16} /> Breakfast options
          </span>
          <span>
            <Waves size={16} /> Outdoor swimming pool
          </span>
          <span>
            <Flame size={16} /> Bonfire arrangements
          </span>
        </div>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="section-kicker">
          04 <span /> Around the house
        </div>
        <div className="section-heading">
          <h2>
            Stay awhile. <em>Look around.</em>
          </h2>
          <p>Little details, warm light and the easy beauty of a hillside home.</p>
        </div>
        <div className="masonry">
          {gallery.map((item, index) => (
            <button
              className={`gallery-item gallery-item-${index + 1}`}
              key={item.src}
              onClick={() => setLightbox(index)}
            >
              <img src={item.src} alt={item.alt} />
              <span>
                {item.label}
                <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="discover section-pad" id="discover">
        <div className="section-kicker">
          05 <span /> Go a little further
        </div>
        <div className="discover-grid">
          <div>
            <h2>
              Chamba, <em>unfolded.</em>
            </h2>
            <p className="lead">
              Use Heaven Hills as your quiet base for temple walks, meadow picnics, old-town
              wandering and slow mountain days.
            </p>
            <a
              className="text-link"
              href="https://maps.app.goo.gl/"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <Navigation size={16} />
            </a>
          </div>
          <div className="attractions">
            {attractions.map(([number, title, copy]) => (
              <div className="attraction" key={title}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                <ArrowRight size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="amenities section-pad">
        <div className="section-kicker light">
          06 <span /> The essentials
        </div>
        <div className="section-heading">
          <h2>
            Everything you <em>need.</em>
          </h2>
          <p className="light-text">
            The small comforts that let you focus on the reason you came.
          </p>
        </div>
        <div className="amenity-grid">
          {amenities.map(([Icon, label]) => (
            <div className="amenity" key={label}>
              <Icon size={20} strokeWidth={1.5} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="review section-pad">
        <div className="review-mark">“</div>
        <div>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} size={16} fill="currentColor" />
            ))}
          </div>
          <h2>
            Mountain views. Clean rooms. Fresh food. <em>Helpful people.</em>
          </h2>
          <p>What guests tell us they love most about their time here.</p>
        </div>
        <div className="rating">
          <strong>4.1</strong>
          <span>/ 5</span>
          <small>
            Google rating
            <br />
            45 reviews
          </small>
        </div>
      </section>

      <section className="enquire section-pad" id="enquire">
        <div className="enquire-intro">
          <div className="section-kicker light">
            07 <span /> Start planning
          </div>
          <h2>
            Your room in the <em>mountains</em> is waiting.
          </h2>
          <p>
            Send an enquiry on WhatsApp and our team will get back to you with availability and
            details. No automatic booking confirmation.
          </p>
          <div className="check-times">
            <div>
              <span>Check-in</span>
              <strong>12:00 PM</strong>
            </div>
            <div>
              <span>Check-out</span>
              <strong>11:30 AM</strong>
            </div>
          </div>
          <small>Please confirm timings directly with the hotel.</small>
        </div>
        <form className="booking-form" onSubmit={submitEnquiry}>
          <div className="form-row">
            <label>
              Guest name
              <input
                required
                value={formState.guestName}
                onChange={(e) => setFormState({ ...formState, guestName: e.target.value })}
                placeholder="Your full name"
              />
            </label>
            <label>
              Phone number
              <input
                required
                type="tel"
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                placeholder="+91 ..."
              />
            </label>
          </div>
          <div className="form-row">
            <label>
              Check-in
              <input
                required
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={formState.checkIn}
                onChange={(e) => setFormState({ ...formState, checkIn: e.target.value })}
              />
            </label>
            <label>
              Check-out
              <input
                required
                type="date"
                value={formState.checkOut}
                onChange={(e) => setFormState({ ...formState, checkOut: e.target.value })}
              />
            </label>
          </div>
          <div className="form-row three">
            <label>
              Adults
              <select
                value={formState.adults}
                onChange={(e) => setFormState({ ...formState, adults: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Children
              <select
                value={formState.children}
                onChange={(e) => setFormState({ ...formState, children: e.target.value })}
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
            <label>
              Room type
              <select
                value={formState.roomType}
                onChange={(e) => setFormState({ ...formState, roomType: e.target.value })}
              >
                <option>Deluxe Room</option>
                <option>Superior Deluxe Room</option>
              </select>
            </label>
          </div>
          <label>
            Additional message
            <textarea
              rows={3}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              placeholder="Tell us anything that would make your stay better..."
            />
          </label>
          <button className="button button-gold" type="submit">
            Send booking enquiry <MessageCircle size={17} />
          </button>
          {formMessage && (
            <p className={`form-feedback ${formMessage.type}`}>
              {formMessage.type === "success" ? <Check size={16} /> : <X size={16} />}
              {formMessage.text}
            </p>
          )}
        </form>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="section-kicker">
          08 <span /> Come find us
        </div>
        <div className="contact-grid">
          <div>
            <h2>
              See you in <em>Chamba.</em>
            </h2>
            <p className="lead">
              Village Phulnutala, Near Chamba-Saho Bypass Road, Chamba, Himachal Pradesh 176318,
              India.
            </p>
            <div className="contact-actions">
              <a className="button button-dark" href={`tel:${phone}`}>
                <Phone size={16} /> Call now
              </a>
              <a
                className="button button-light"
                href="https://maps.app.goo.gl/"
                target="_blank"
                rel="noreferrer"
              >
                <Navigation size={16} /> Directions
              </a>
            </div>
            <div className="contact-list">
              <a href={`tel:${phone}`}>{phoneDisplay}</a>
              <a href="tel:+917087322074">+91 70873 22074</a>
              <a href="https://www.instagram.com/heavenhills__/" target="_blank" rel="noreferrer">
                <Instagram size={15} /> @heavenhills__
              </a>
            </div>
          </div>
          <div className="map-frame">
            <iframe
              title="Hotel Heaven Hills location map"
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-top">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">HH</span>
            <span>
              <strong>HEAVEN HILLS</strong>
              <small>HOTEL · CHAMBA</small>
            </span>
          </a>
          <p>A warm hillside stay for mountain days and easy evenings.</p>
          <div className="footer-links">
            <a href="#stay">Stay</a>
            <a href="#experiences">Experiences</a>
            <a href="#gallery">Gallery</a>
            <a href="#enquire">Enquire</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hotel Heaven Hills</span>
          <span>Village Phulnutala · Chamba, Himachal Pradesh</span>
        </div>
      </footer>

      <a className="floating-call" href={`tel:${phone}`} aria-label="Call Hotel Heaven Hills">
        <Phone size={19} />
      </a>
      {lightbox !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setLightbox(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close photo viewer"
          >
            <X />
          </button>
          <button
            className="lightbox-arrow prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox - 1 + gallery.length) % gallery.length);
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft />
          </button>
          <img
            src={gallery[lightbox].src}
            alt={gallery[lightbox].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="lightbox-arrow next"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % gallery.length);
            }}
            aria-label="Next photo"
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </main>
  );
}

function RoomCard({
  imageSrc,
  title,
  detail,
  description,
}: {
  imageSrc: string;
  title: string;
  detail: string;
  description: string;
}) {
  return (
    <article className="room-card">
      <div className="room-image">
        <img src={imageSrc} alt={title} />
        <span>{detail}</span>
      </div>
      <div className="room-copy">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <a className="circle-arrow" href="#enquire" aria-label={`Enquire about ${title}`}>
          <ArrowRight size={17} />
        </a>
      </div>
    </article>
  );
}
