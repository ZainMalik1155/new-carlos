import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Mail, Menu, X, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoClean from "@/assets/premier-roofing-logo.png";

const services = [
  { label: "Roof Repair", path: "/services/roof-repair" },
  { label: "Roof Replacement", path: "/services/roof-replacement" },
  { label: "Roof Inspection", path: "/services/roof-inspection" },
  { label: "Roof Maintenance", path: "/services/roof-maintenance" },
  { label: "Emergency Repair", path: "/services/emergency-roofing" },
  { label: "Residential Roofing", path: "/services/residential-roofing" },
  { label: "Commercial Roofing", path: "/services/commercial-roofing" },
  { label: "Flat Roofing", path: "/services/flat-roofing" },
  { label: "Metal Roofing", path: "/services/metal-roofing" },
  { label: "Cool Roofing", path: "/services/cool-roofing" },
  { label: "Eco-Friendly Roofing", path: "/services/eco-roofing" },
];

const navItems = [
  { label: "HOME", path: "/" },
  { label: "ABOUT", path: "/about" },
  { label: "SERVICES", path: "/services", children: services },
  { label: "GALLERY", path: "/gallery" },
  { label: "VIDEOS", path: "/videos" },
  { label: "PRICING", path: "/pricing" },
  { label: "FINANCING", path: "/financing" },
  { label: "BLOG", path: "/blog" },
  { label: "AREAS", path: "/service-areas" },
  { label: "CONTACT", path: "/contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground text-sm py-2">
        <div className="container flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              Los Angeles · Ventura · Orange · Santa Barbara
            </span>
            <a href="mailto:info@premierroofing.com" className="hidden md:flex items-center gap-1 hover:text-primary transition-colors">
              <Mail className="w-3 h-3" />
              info@premierroofing.com
            </a>
          </div>
          <a href="tel:7472497802" className="flex items-center gap-1 font-semibold hover:text-primary transition-colors">
            <Phone className="w-3 h-3" />
            (747) 249-7802
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur shadow-md">
        <div className="container flex items-center justify-between py-3 gap-4">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img src={logoClean} alt="Premier Roofing Solutions" className="h-12 object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-0">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    to={item.path}
                    className={`px-3 py-2 font-heading text-sm font-semibold tracking-wide transition-colors hover:text-primary flex items-center gap-1 ${
                      location.pathname.startsWith("/services") ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {item.label} <ChevronDown className="w-3 h-3" />
                  </Link>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 bg-background shadow-2xl rounded-lg py-3 min-w-[260px] border z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`px-3 py-2 font-heading text-sm font-semibold tracking-wide transition-colors hover:text-primary ${
                    location.pathname === item.path ? "text-primary" : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Link to="/contact" className="hidden sm:block">
              <Button className="bg-primary text-primary-foreground font-heading tracking-wide hover:bg-accent">
                FREE QUOTE
              </Button>
            </Link>
            <a href="tel:7472497802" className="hidden md:block">
              <Button className="bg-secondary text-secondary-foreground font-heading hover:bg-secondary/80">
                <Phone className="w-4 h-4 mr-1" /> CALL
              </Button>
            </a>
            <button className="xl:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="xl:hidden bg-background border-t px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="flex items-center justify-between w-full py-2 font-heading font-semibold text-foreground hover:text-primary"
                  >
                    {item.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                  </button>
                  {mobileServicesOpen &&
                    item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className="block py-1.5 pl-4 text-sm text-muted-foreground hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.path}
                  className="block py-2 font-heading font-semibold text-foreground hover:text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )
            )}
            <div className="pt-3 mt-3 border-t flex flex-col gap-2">
              <a href="tel:7472497802">
                <Button className="w-full bg-secondary text-secondary-foreground font-heading">
                  <Phone className="w-4 h-4 mr-1" /> (747) 249-7802
                </Button>
              </a>
              <Link to="/contact" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-primary text-primary-foreground font-heading hover:bg-accent">
                  FREE QUOTE
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
