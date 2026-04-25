import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import gorillaCharacter from "@/assets/gorilla-character.png";

const faqs = [
  {
    q: "How long does a typical roof replacement take?",
    a: "Most residential roof replacements are completed in 1-3 days, depending on the size and complexity of the project. Commercial roofing projects may take longer. We'll provide a clear timeline during your free estimate."
  },
  {
    q: "Do you offer free roof inspections?",
    a: "Yes! We offer completely free roof inspections and estimates. Our expert team will assess your roof's condition and provide honest, transparent recommendations — no obligation."
  },
  {
    q: "What types of roofing materials do you work with?",
    a: "We work with all major roofing materials including asphalt shingles, tile (clay & concrete), TPO/flat roofing membranes, metal roofing, and fire-rated materials. We'll help you choose the best option for your budget and needs."
  },
  {
    q: "Are you licensed and insured?",
    a: "Absolutely. Premier Roofing Solutions Inc. is fully licensed and insured, with complete liability and workers' compensation coverage. Your property and our crew are fully protected on every job."
  },
  {
    q: "What areas do you serve?",
    a: "We serve Los Angeles County, San Fernando Valley, Ventura County, Santa Clarita, Pacoima, Sun Valley, North Hollywood, Van Nuys, Burbank, Glendale, Sylmar, and surrounding areas."
  },
  {
    q: "Do you handle insurance claims?",
    a: "Yes, we have extensive experience working with insurance companies. We can help you navigate the claims process, provide detailed documentation, and ensure you get the coverage you deserve."
  },
  {
    q: "What warranties do you offer?",
    a: "We offer manufacturer warranties on all materials used, plus our own workmanship warranty. The specific terms depend on the materials and project scope — we'll explain all warranty details before starting any work."
  },
  {
    q: "How do I know if my roof needs repair or replacement?",
    a: "Common signs include missing/cracked shingles, water stains on ceilings, sagging areas, granules in gutters, and roofs over 20 years old. Schedule a free inspection and we'll provide an honest assessment."
  },
];

const FAQSection = () => (
  <section className="py-24 bg-muted" id="faq">
    <div className="container">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-heading text-4xl md:text-6xl font-bold text-center mb-4">
        FREQUENTLY ASKED <span className="text-primary">QUESTIONS</span>
      </motion.h2>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
        Got questions? We've got answers. Here are the most common questions our customers ask.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        <div className="lg:col-span-2">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <AccordionItem value={`faq-${i}`} className="bg-background border border-border rounded-xl px-6 overflow-hidden">
                  <AccordionTrigger className="font-heading font-bold text-left hover:text-primary">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>

        {/* Gorilla mascot */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="hidden lg:flex flex-col items-center justify-center">
          <img src={gorillaCharacter} alt="Premier Gorilla Mascot" className="max-h-[400px] drop-shadow-xl" />
          <p className="font-heading text-lg font-bold text-primary mt-4 text-center">Still have questions?</p>
          <a href="tel:7472497802" className="font-heading text-2xl font-bold text-foreground hover:text-primary transition-colors">
            (747) 249-7802
          </a>
        </motion.div>
      </div>
    </div>
  </section>
);

export default FAQSection;
