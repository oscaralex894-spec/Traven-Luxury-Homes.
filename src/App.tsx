import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  MapPin, 
  Phone, 
  Wifi, 
  Coffee, 
  Waves, 
  Shield, 
  Calendar, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Clock,
  Utensils
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", href: "#overview" },
    { name: "Suites", href: "#suites" },
    { name: "Amenities", href: "#amenities" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#location" },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      isScrolled ? "glass-nav py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex flex-col">
          <span className={cn(
            "text-2xl font-serif font-bold tracking-tight transition-colors",
            isScrolled ? "text-charcoal" : "text-white"
          )}>
            TRAVEN
          </span>
          <span className={cn(
            "text-[10px] tracking-[0.3em] uppercase font-sans transition-colors",
            isScrolled ? "text-gold" : "text-white/80"
          )}>
            Luxury Homes
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide hover:text-gold transition-colors",
                isScrolled ? "text-charcoal" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <button className="gold-gradient text-white px-6 py-2.5 rounded-full text-sm font-semibold luxury-shadow hover:scale-105 transition-transform">
            Book Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled ? "text-charcoal" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-charcoal" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-charcoal hover:text-gold"
              >
                {link.name}
              </a>
            ))}
            <button className="gold-gradient text-white px-6 py-3 rounded-xl font-semibold">
              Check Availability
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center space-x-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-gold fill-gold" />
            ))}
            <span className="text-white/90 text-sm font-medium tracking-widest uppercase ml-2">
              The Ultimate B&B Experience
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-8 leading-[1.1]">
            Your Sanctuary of <br />
            <span className="italic font-normal">Luxury & Comfort</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the finest hospitality in Ruiru Sunrise Estate. A perfect blend of modern elegance and home-like warmth.
          </p>
          
          {/* Booking Widget */}
          <div className="bg-white/10 backdrop-blur-xl p-2 rounded-2xl md:rounded-full border border-white/20 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-2">
            <div className="flex-1 w-full px-6 py-3 flex items-center gap-3 text-white border-b md:border-b-0 md:border-r border-white/10">
              <Calendar className="w-5 h-5 text-gold" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-white/60">Check In</p>
                <p className="text-sm font-semibold">Apr 05, 2026</p>
              </div>
            </div>
            <div className="flex-1 w-full px-6 py-3 flex items-center gap-3 text-white border-b md:border-b-0 md:border-r border-white/10">
              <Clock className="w-5 h-5 text-gold" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-white/60">Check Out</p>
                <p className="text-sm font-semibold">Apr 06, 2026</p>
              </div>
            </div>
            <button className="w-full md:w-auto gold-gradient text-white px-10 py-4 rounded-full font-bold luxury-shadow hover:scale-105 transition-transform whitespace-nowrap">
              Check Availability
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-3xl luxury-shadow border border-gray-50 group"
  >
    <div className="w-14 h-14 rounded-2xl bg-ivory flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-500">
      <Icon className="w-7 h-7 text-gold group-hover:text-white transition-colors" />
    </div>
    <h3 className="text-xl font-serif font-bold mb-3">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const SuiteCard = ({ image, title, price, features }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative overflow-hidden rounded-[2.5rem] luxury-shadow"
  >
    <div className="aspect-[4/5] overflow-hidden">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
      />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
    <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-1">{title}</h3>
          <div className="flex gap-4">
            {features.map((f: string, i: number) => (
              <span key={i} className="text-[10px] uppercase tracking-widest text-white/60">{f}</span>
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-gold font-serif text-2xl font-bold">{price}</p>
          <p className="text-[10px] uppercase tracking-widest text-white/40">per night</p>
        </div>
      </div>
      <button className="w-full py-4 border border-white/20 rounded-2xl hover:bg-white hover:text-charcoal transition-all font-semibold flex items-center justify-center gap-2">
        View Details <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </motion.div>
);

const ReviewCard = ({ name, date, text }: any) => (
  <div className="bg-ivory p-8 rounded-3xl border border-gold/10">
    <div className="flex items-center gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-gold fill-gold" />
      ))}
    </div>
    <p className="text-charcoal/80 italic mb-6 leading-relaxed">"{text}"</p>
    <div className="flex items-center justify-between">
      <div>
        <p className="font-serif font-bold text-charcoal">{name}</p>
        <p className="text-xs text-gray-400">{date}</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center luxury-shadow">
        <img src="https://www.gstatic.com/images/branding/product/2x/maps_96in128dp.png" alt="Google" className="w-5 h-5" />
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <Hero />

      {/* Overview Section */}
      <section id="overview" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-sans text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
              Welcome to Traven
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              A Bespoke Luxury <br />
              Experience in Ruiru
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Nestled in the serene Ruiru Sunrise Estate, Traven Luxury Homes offers an unparalleled blend of sophistication and comfort. Whether you're here for a weekend getaway or an extended stay, our meticulously designed spaces provide the perfect backdrop for relaxation.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-serif font-bold text-charcoal">5.0</p>
                <p className="text-sm text-gray-400 uppercase tracking-widest">Google Rating</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-charcoal">24/7</p>
                <p className="text-sm text-gray-400 uppercase tracking-widest">Concierge</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden luxury-shadow">
              <img 
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000" 
                alt="Luxury Lounge" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl luxury-shadow hidden md:block max-w-xs border border-gray-50">
              <p className="text-charcoal font-serif italic text-lg mb-2">"The attention to detail is simply breathtaking."</p>
              <p className="text-gold text-sm font-bold">— Happy Guest</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Suites Section */}
      <section id="suites" className="py-24 bg-charcoal text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-gold font-sans text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
                Accommodations
              </span>
              <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                Luxury Suites & <br />Private Spaces
              </h2>
            </div>
            <p className="text-white/40 max-w-md text-sm leading-relaxed">
              Each room is a masterpiece of design, featuring premium linens, curated art, and state-of-the-art technology for your ultimate comfort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SuiteCard 
              image="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800"
              title="Royal Master Suite"
              price="Ksh 15,000"
              features={["King Bed", "Balcony", "Spa Bath"]}
            />
            <SuiteCard 
              image="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800"
              title="Executive Studio"
              price="Ksh 12,500"
              features={["Queen Bed", "Workstation", "Kitchenette"]}
            />
            <SuiteCard 
              image="https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800"
              title="Garden View Deluxe"
              price="Ksh 10,000"
              features={["Twin Beds", "Garden Access", "Lounge"]}
            />
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-sans text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
              The Experience
            </span>
            <h2 className="text-4xl md:text-5xl font-serif">World-Class Amenities</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Coffee}
              title="Gourmet Breakfast"
              description="Start your day with a curated selection of local and international delicacies."
            />
            <FeatureCard 
              icon={Wifi}
              title="High-Speed Fiber"
              description="Stay connected with seamless high-speed internet throughout the property."
            />
            <FeatureCard 
              icon={Waves}
              title="Private Pool"
              description="Relax and rejuvenate in our temperature-controlled infinity pool."
            />
            <FeatureCard 
              icon={Shield}
              title="Elite Security"
              description="24/7 professional security and surveillance for your peace of mind."
            />
            <FeatureCard 
              icon={Utensils}
              title="Private Chef"
              description="Enjoy personalized dining experiences prepared by our world-class chefs."
            />
            <FeatureCard 
              icon={Clock}
              title="Flexible Check-in"
              description="We accommodate your schedule with our seamless arrival process."
            />
            <FeatureCard 
              icon={MapPin}
              title="Prime Location"
              description="Located in the heart of Ruiru Sunrise Estate with easy transit access."
            />
            <FeatureCard 
              icon={Phone}
              title="24/7 Support"
              description="Our dedicated team is always available to cater to your every need."
            />
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-serif mb-4">Guest Testimonials</h2>
              <div className="flex items-center justify-center md:justify-start gap-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                  ))}
                </div>
                <span className="text-charcoal font-bold">5.0 Rating</span>
                <span className="text-gray-400">• 4 Reviews</span>
              </div>
            </div>
            <button className="border-b-2 border-gold text-gold font-bold tracking-widest uppercase text-sm hover:text-charcoal hover:border-charcoal transition-all">
              Read All Google Reviews
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ReviewCard 
              name="Sarah Johnson"
              date="2 weeks ago"
              text="Absolutely stunning property. The host was incredibly welcoming and the breakfast was the best I've had in Kenya. Highly recommend!"
            />
            <ReviewCard 
              name="David Mwangi"
              date="1 month ago"
              text="A hidden gem in Ruiru. Very secure, very quiet, and the interior design is top-notch. Perfect for business travelers."
            />
            <ReviewCard 
              name="Elena Petrova"
              date="3 months ago"
              text="Luxury at its finest. The pool area is beautiful and the rooms are so spacious. Will definitely be coming back."
            />
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-24 px-6 bg-ivory">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-video rounded-[3rem] overflow-hidden luxury-shadow border-8 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.972346765715!2d36.9634913!3d-1.1732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTAnMjMuNSJTIDM2wrA1Nyc0OC42IkU!5e0!3m2!1sen!2ske!4v1712160000000!5m2!1sen!2ske" 
                  className="w-full h-full border-0 grayscale contrast-125"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-gold font-sans text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
                Find Us
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Prime Location in Ruiru Sunrise Estate</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white luxury-shadow flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl mb-1">Address</h4>
                    <p className="text-gray-500">RXP8+JXR, Ruiru Sunrise Estate, Ruiru, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-white luxury-shadow flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl mb-1">Contact</h4>
                    <p className="text-gray-500">0716 539029</p>
                    <p className="text-gray-500">hello@travenluxury.com</p>
                  </div>
                </div>
                <div className="pt-4">
                  <button className="gold-gradient text-white px-10 py-4 rounded-full font-bold luxury-shadow hover:scale-105 transition-transform flex items-center gap-3">
                    Get Directions <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 lg:col-span-1">
              <a href="#" className="flex flex-col mb-8">
                <span className="text-3xl font-serif font-bold tracking-tight">TRAVEN</span>
                <span className="text-xs tracking-[0.3em] uppercase font-sans text-gold">Luxury Homes</span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                Redefining luxury hospitality in Ruiru. Experience the perfect blend of modern elegance and home-like warmth.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-8">Quick Links</h4>
              <ul className="space-y-4 text-white/60 text-sm">
                <li><a href="#overview" className="hover:text-gold transition-colors">Overview</a></li>
                <li><a href="#suites" className="hover:text-gold transition-colors">Luxury Suites</a></li>
                <li><a href="#amenities" className="hover:text-gold transition-colors">Amenities</a></li>
                <li><a href="#reviews" className="hover:text-gold transition-colors">Guest Reviews</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-8">Neighborhood</h4>
              <ul className="space-y-4 text-white/60 text-sm">
                <li>Ruiru Sunrise Estate</li>
                <li>Local Sightseeing</li>
                <li>Transit Hubs</li>
                <li>Airports</li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-8">Newsletter</h4>
              <p className="text-white/40 text-sm mb-6">Subscribe to receive exclusive offers and luxury travel tips.</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-sm focus:outline-none focus:border-gold transition-colors"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-gold text-white px-4 rounded-lg hover:bg-gold/80 transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-[10px] uppercase tracking-[0.2em]">
            <p>© 2026 Traven Luxury Homes. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
