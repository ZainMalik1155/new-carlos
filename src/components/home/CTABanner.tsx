import { Link } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import gorillaCharacter from "@/assets/gorilla-character.png";

const CTABanner = () => (
  <section className="py-20 bg-gradient-to-r from-primary via-accent to-primary relative overflow-hidden">
    {/* Pattern overlay */}
    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23000\" fill-opacity=\"0.3\"%3E%3Cpath d=\"m0 40 40-40h-20l-20 20zm40 0v-20l-20 20z\"/%3E%3C/g%3E%3C/svg%3E')" }} />
    
    <div className="container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
      <div className="text-center lg:text-left">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
          READY TO GET STARTED?
        </h2>
        <p className="text-primary-foreground/80 mb-8 max-w-lg">
          Contact us today for a free inspection and estimate. No obligation, no pressure — just honest roofing advice.
        </p>
        <div className="flex justify-center lg:justify-start gap-4 flex-wrap">
          <Link to="/contact">
            <Button className="bg-secondary text-secondary-foreground font-heading text-lg px-8 py-6 hover:bg-secondary/80 shadow-xl">
              BOOK NOW <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <a href="tel:7472497802">
            <Button className="bg-background text-foreground font-heading text-lg px-8 py-6 hover:bg-background/90 shadow-xl">
              <Phone className="mr-2" /> CALL (747) 249-7802
            </Button>
          </a>
        </div>
      </div>
      <img src={gorillaCharacter} alt="Premier Gorilla" className="h-48 lg:h-64 drop-shadow-2xl hidden md:block" />
    </div>
  </section>
);

export default CTABanner;
