import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Coffee,
  Facebook,
  Heart,
  Instagram,
  Leaf,
  MapPin,
  Menu as MenuIcon,
  MessageCircle,
  Moon,
  Navigation,
  Phone,
  Sun,
  Utensils,
  X,
  Clock3,
  Sparkles,
  Zap,
} from 'lucide-react';
import { cafeData, categoryLabels, MenuCategory, MenuItem } from '@/data/cafeData';

const categoryIcons: Record<MenuCategory, typeof Coffee> = {
  coffee: Coffee,
  coldDrinks: Utensils,
  snacks: Utensils,
  desserts: Sparkles,
};

const benefits = [
  { icon: Leaf, title: 'Premium Quality', text: 'We use the best beans and ingredients.' },
  { icon: Coffee, title: 'Cozy Ambience', text: 'Warm, comfortable and perfect to relax.' },
  { icon: Zap, title: 'Fast Service', text: 'Quick service and friendly staff.' },
  { icon: Heart, title: 'Loved by All', text: 'A place made for great moments.' },
];

function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('brewhouse-theme') === 'dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('coffee');
  const [showFullMenu, setShowFullMenu] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('brewhouse-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const menuItems = useMemo(() => {
    const items = cafeData.menu[activeCategory];
    return showFullMenu ? items : items.slice(0, 4);
  }, [activeCategory, showFullMenu]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const whatsappUrl = `https://wa.me/${cafeData.whatsapp}`;

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="nav-inner">
          <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to home">
            <span className="brand-mark"><Coffee size={21} strokeWidth={1.7} /></span>
            <span><strong>{cafeData.name}</strong><small>{cafeData.shortName}</small></span>
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'is-open' : ''}`}>
            {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
              <button key={item} className={item === 'Home' ? 'active' : ''} onClick={() => scrollTo(item === 'Home' ? 'home' : item.toLowerCase())}>
                {item}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setDarkMode((value) => !value)} aria-label="Toggle color theme">
              <Sun size={15} className={!darkMode ? 'selected' : ''} />
              <Moon size={15} className={darkMode ? 'selected' : ''} />
            </button>
            <a className="button button-dark nav-contact" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Contact Us</a>
            <button className="mobile-toggle" onClick={() => setMobileMenuOpen((value) => !value)} aria-label="Toggle navigation">
              {mobileMenuOpen ? <X size={21} /> : <MenuIcon size={21} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><Coffee size={13} /> {cafeData.label}</div>
            <h1>Good <em>Coffee,</em><br />Great <em>Moments</em></h1>
            <p>{cafeData.description}</p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => scrollTo('menu')}><Coffee size={16} /> View Menu</button>
              <button className="button button-outline" onClick={() => scrollTo('visit')}><MapPin size={16} /> Our Location</button>
            </div>
            <div className="hero-leaf"><Leaf size={154} strokeWidth={0.7} /></div>
          </div>
          <div className="hero-photo-wrap">
            <img className="hero-photo" src="https://images.pexels.com/photos/6612654/pexels-photo-6612654.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1600" alt="Latte art served in a warm café" />
            <div className="photo-tag"><span /> Freshly brewed, always</div>
          </div>
        </section>

        <section className="info-bar section-container" aria-label="Café information">
          <div className="info-item"><Clock3 /><div><strong>{cafeData.hours}</strong><span>{cafeData.hoursNote}</span></div></div>
          <div className="info-item"><MapPin /><div><strong>{cafeData.address}</strong><span>{cafeData.city}</span></div></div>
          <a className="info-item info-link" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle /><div><strong>Chat on WhatsApp</strong><span>Quick Response</span></div><ArrowUpRight size={16} className="info-arrow" /></a>
        </section>

        <section className="menu-section section-container" id="menu">
          <div className="section-heading centered"><span className="heading-rule" /><p>Our Menu</p><span className="heading-rule" /></div>
          <h2>Made with care, <em>served with joy.</em></h2>
          <div className="category-tabs">
            {(Object.keys(categoryLabels) as MenuCategory[]).map((category) => {
              const Icon = categoryIcons[category];
              return <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}><Icon size={16} /> {categoryLabels[category]}</button>;
            })}
          </div>
          <div className="menu-grid">
            {menuItems.map((item: MenuItem) => <MenuCard item={item} key={item.name} />)}
          </div>
          <button className="button button-dark center-button" onClick={() => setShowFullMenu((value) => !value)}><ChevronDown size={16} className={showFullMenu ? 'rotate' : ''} /> {showFullMenu ? 'Show Less' : 'View Full Menu'}</button>
        </section>

        <section className="benefits section-container" id="about">
          {benefits.map(({ icon: Icon, title, text }) => <div className="benefit" key={title}><span className="benefit-icon"><Icon size={17} /></span><div><strong>{title}</strong><p>{text}</p></div></div>)}
        </section>

        <section className="gallery-section section-container" id="gallery">
          <div className="gallery-heading"><div><div className="section-heading"><span className="heading-rule" /><p>Inside BrewHouse</p></div><h2>A little look <em>inside.</em></h2></div><p className="gallery-note">Slow mornings, warm light, and a table waiting for you.</p></div>
          <div className="gallery-grid">
            {cafeData.gallery.map((image, index) => <button key={image.src} className={`gallery-item gallery-${index + 1}`} onClick={() => setLightboxImage(image.src)}><img src={image.src} alt={image.alt} loading="lazy" /><span><ArrowUpRight size={18} /></span></button>)}
          </div>
        </section>

        <section className="visit-contact section-container" id="visit">
          <div className="visit-card">
            <div className="visit-details"><div className="section-heading"><span className="heading-rule" /><p>Come say hello</p></div><h2>Visit <em>Us</em></h2><div className="detail-row"><MapPin size={18} /><p>{cafeData.address}<br /><span>{cafeData.city}</span></p></div><div className="detail-row"><Clock3 size={18} /><p>{cafeData.hours}<br /><span>{cafeData.hoursNote}</span></p></div><a className="button button-gold" href={cafeData.googleMapsUrl} target="_blank" rel="noreferrer"><Navigation size={15} /> Open in Google Maps</a></div>
            <div className="map-frame"><iframe title="BrewHouse location map" src={cafeData.mapEmbed} loading="lazy" /><div className="map-pin"><MapPin size={18} /></div></div>
          </div>
          <div className="contact-card" id="contact"><div><div className="section-heading"><span className="heading-rule" /><p>We would love to hear from you</p></div><h2>Get in <em>Touch</em></h2></div><div className="contact-links"><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp</a><a href={`tel:${cafeData.phone}`}><Phone size={17} /> Call Now</a><a href={cafeData.instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram</a><a href={cafeData.facebook} target="_blank" rel="noreferrer"><Facebook size={17} /> Facebook</a></div></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-inner"><button className="brand footer-brand" onClick={() => scrollTo('home')}><span className="brand-mark"><Coffee size={21} /></span><span><strong>{cafeData.name}</strong><small>{cafeData.shortName}</small></span></button><div className="footer-links"><button onClick={() => scrollTo('home')}>Home</button><button onClick={() => scrollTo('menu')}>Menu</button><button onClick={() => scrollTo('gallery')}>Gallery</button><button onClick={() => scrollTo('contact')}>Contact</button></div><div className="footer-social"><a href={cafeData.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /></a><a href={cafeData.facebook} target="_blank" rel="noreferrer"><Facebook size={16} /></a><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /></a></div></div><div className="footer-bottom"><span>© 2026 {cafeData.name}. All rights reserved.</span><span>Built with NorthWeb</span></div></footer>

      {lightboxImage && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightboxImage(null)}><button onClick={() => setLightboxImage(null)} aria-label="Close image"><X size={22} /></button><img src={lightboxImage} alt="Enlarged café view" /></div>}
    </div>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return <article className="menu-card"><div className="menu-image"><img src={item.image} alt={item.name} loading="lazy" /></div><div className="menu-card-bottom"><span>{item.name}</span><strong>{item.price}</strong></div></article>;
}

export default App;
