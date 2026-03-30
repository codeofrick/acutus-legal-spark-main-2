import { useRef } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

const faqs = [
  { q: "What types of businesses do you work with?", a: "We primarily serve startups, scale-ups, tech companies, investors, and SMEs. Our clients range from pre-seed founders to growth-stage companies across FinTech, HealthTech, EdTech, and more." },
  { q: "Can you help with fundraising and investor negotiations?", a: "Absolutely. We advise on term sheets, SAFEs, convertible notes, equity rounds, and due diligence. We've supported over 80 funding rounds across Africa." },
  { q: "What does a typical engagement look like?", a: "We start with a consultation to understand your needs, then scope the work and provide a clear fee estimate. Most engagements are project-based with transparent pricing." },
];

const FAQSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const contentY = useTransform(scrollYProgress, [0, 1], [40, -10]);

  return (
    <section ref={ref} id="faq" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            Questions We Hear Often
          </h2>
        </motion.div>

        <motion.div style={{ y: contentY }}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border rounded-xl px-6 bg-background">
                <AccordionTrigger className="text-left font-medium text-navy hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              to="/faq"
              className="inline-block px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-muted transition-colors"
            >
              View All FAQs
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
