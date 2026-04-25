import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import BookingForm from "@/components/BookingForm";
import gorillaMascot from "@/assets/gorilla-mascot.jpeg";

const Contact = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-20 bg-secondary text-secondary-foreground">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="font-heading text-5xl md:text-6xl font-bold">
              CONTACT <span className="text-primary">US</span>
            </h1>
            <p className="text-secondary-foreground/80 mt-4 text-lg">
              Ready to start your roofing project? Get in touch for a free estimate.
            </p>
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm opacity-70">Call Us</p>
                  <a href="tel:7472497802" className="font-bold text-lg hover:text-primary transition-colors">(747) 249-7802</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm opacity-70">Email Us</p>
                  <a href="mailto:info@premierroofing.com" className="font-bold hover:text-primary transition-colors">info@premierroofing.com</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm opacity-70">Location</p>
                  <p className="font-bold">Pacoima, CA 91331-3806</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm opacity-70">Business Hours</p>
                  <p className="font-bold">Mon-Sat: 7:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <img src={gorillaMascot} alt="Premier Roofing" className="max-h-[400px] rounded-2xl shadow-2xl" />
          </motion.div>
        </div>
      </div>
    </section>

    <BookingForm />
  </Layout>
);

export default Contact;
