import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Star } from "lucide-react";
import logoClean from "@/assets/premier-roofing-logo.png";
import gorillaCharacter from "@/assets/gorilla-character.png";

const Footer = () => (
  <footer className="bg-secondary text-secondary-foreground">
    <div className="container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-2">
        <div className="flex items-center gap-3 mb-4">
          <img src={logoClean} alt="Premier Roofing" className="h-14 object-contain" />
        </div>
        <p className="text-sm opacity-80 mb-4 max-w-sm">
          Southern California's most trusted roofing contractor. Family-owned, GAF Master Elite certified, and committed to honest, quality work that lasts.
        </p>
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <a href="https://www.facebook.com/share/1CGkupHkxV/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
            <Facebook className="w-4 h-4" />
          </a>
          <a href="https://www.instagram.com/roofing_la?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/company/premier-roofing-ca" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="https://m.yelp.com/biz/premier-roofing-solutions-los-angeles" target="_blank" rel="noopener noreferrer" aria-label="Yelp" className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
            <Star className="w-4 h-4" />
          </a>
          <a href="https://www.youtube.com/@premierroofingsolutionsinc" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full bg-secondary-foreground/10 hover:bg-primary flex items-center justify-center transition-colors">
            <Youtube className="w-4 h-4" />
          </a>
        </div>
        <img src={gorillaCharacter} alt="Premier Gorilla Mascot" className="h-32 object-contain" />
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold mb-4 text-primary">SERVICES</h3>
        <ul className="space-y-2 text-sm">
          <li><Link to="/services/roof-repair" className="hover:text-primary transition-colors">Roof Repair</Link></li>
          <li><Link to="/services/roof-replacement" className="hover:text-primary transition-colors">Roof Replacement</Link></li>
          <li><Link to="/services/roof-inspection" className="hover:text-primary transition-colors">Roof Inspection</Link></li>
          <li><Link to="/services/roof-maintenance" className="hover:text-primary transition-colors">Maintenance</Link></li>
          <li><Link to="/services/metal-roofing" className="hover:text-primary transition-colors">Metal Roofing</Link></li>
          <li><Link to="/services/commercial-roofing" className="hover:text-primary transition-colors">Commercial</Link></li>
          <li><Link to="/services/cool-roofing" className="hover:text-primary transition-colors">Cool Roofing</Link></li>
          <li><Link to="/services/emergency-roofing" className="hover:text-primary transition-colors">Emergency 24/7</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold mb-4 text-primary">COMPANY</h3>
        <ul className="space-y-2 text-sm">
          <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
          <li><Link to="/gallery" className="hover:text-primary transition-colors">Project Gallery</Link></li>
          <li><Link to="/financing" className="hover:text-primary transition-colors">Financing</Link></li>
          <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
          <li><Link to="/service-areas" className="hover:text-primary transition-colors">Service Areas</Link></li>
          <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="font-heading text-lg font-bold mb-4 text-primary">CONTACT</h3>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
            <a href="tel:7472497802" className="hover:text-primary transition-colors">(747) 249-7802</a>
          </li>
          <li className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary flex-shrink-0" />
            <a href="mailto:info@premierroofing.com" className="hover:text-primary transition-colors break-all">info@premierroofing.com</a>
          </li>
          <li className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
            <span>Pacoima, CA 91331</span>
          </li>
          <li className="text-xs opacity-70 mt-3">
            License #1137510<br />
            Licensed · Bonded · Insured
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-secondary-foreground/20">
      <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs opacity-60">
        <p>© {new Date().getFullYear()} Premier Roofing Solutions Inc. All rights reserved.</p>
        <p>Privacy Policy · Terms of Service · Sitemap</p>
      </div>
    </div>

    <div className="border-t border-secondary-foreground/20 bg-secondary/80">
      <div className="container py-5 flex flex-col items-center justify-center gap-1 text-center">
        <p className="text-sm">
          <span className="opacity-70">Designed & Developed by </span>
          <a
            href="https://thevisionai.us/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-heading font-bold text-primary hover:underline"
          >
            TheVisionAI
          </a>
        </p>
        <p className="text-xs opacity-60 max-w-md">
          We build trusted custom coded websites — delivered in just 2–3 working days.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
