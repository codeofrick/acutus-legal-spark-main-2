import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Globe, Users, Shield } from "lucide-react";

const highlights = [
  { icon: Award, label: "25+ Years", desc: "of combined legal experience" },
  { icon: Globe, label: "3 Jurisdictions", desc: "Nigeria, UK & US coverage" },
  { icon: Users, label: "80+ Clients", desc: "startups & enterprises served" },
  { icon: Shield, label: "₦5B+ Deals", desc: "in transactions closed" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [60, -20]);

  return (
    <section ref={ref} id="about" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">About Us</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            Counsel Built for Builders
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Acutus Law exists at the intersection of law and enterprise. We
            understand term sheets, cap tables, and regulatory landscapes because
            we've helped hundreds of ambitious companies navigate them — delivering
            practical, commercially-minded legal advice at every stage of growth.
          </p>
        </motion.div>

        <motion.div style={{ y: cardsY }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.label}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.03, transition: { duration: 0.25 } }}
              className="group p-6 rounded-xl bg-background border border-border text-center cursor-default
                hover:border-sage/40 hover:shadow-xl hover:shadow-sage/5 transition-colors duration-300
                relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-sage/5 via-transparent to-transparent pointer-events-none" />
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
                  className="w-12 h-12 rounded-lg bg-sage-light flex items-center justify-center mx-auto mb-4 group-hover:bg-sage/20 transition-colors duration-300"
                >
                  <h.icon className="w-6 h-6 text-sage" />
                </motion.div>
                <h3 className="font-heading text-xl text-navy mb-1">{h.label}</h3>
                <p className="text-sm text-muted-foreground">{h.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
