import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const industries = ["Startups", "FinTech", "HealthTech", "EdTech", "E-commerce", "Investors & VCs", "SMEs", "SaaS", "Family Law"];

const ClientsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const badgesY = useTransform(scrollYProgress, [0, 1], [50, -15]);

  return (
    <section ref={ref} className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">Industries</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            Sectors We Champion
          </h2>
        </motion.div>

        <motion.div style={{ y: badgesY }} className="flex flex-wrap justify-center gap-3">
          {industries.map((ind, i) => (
            <motion.span
              key={ind}
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ scale: 1.08, y: -3, transition: { duration: 0.2 } }}
              className="px-5 py-2.5 rounded-full border border-border bg-card text-sm font-medium text-foreground
                hover:border-sage/50 hover:bg-sage-light hover:shadow-md hover:shadow-sage/5
                transition-all duration-300 cursor-default"
            >
              {ind}
            </motion.span>
          ))}
        </motion.div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 opacity-30">
          {["Greenmouse Technologies", "FezMarc Innovations", "Digital Quest", "My Property Map", "Flagscale PR"].map((name) => (
            <span key={name} className="text-lg font-heading text-navy tracking-wide">{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
