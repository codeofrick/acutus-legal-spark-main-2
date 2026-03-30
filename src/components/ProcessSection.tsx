import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MessageSquare, Search, Briefcase, CheckCircle } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Consultation", desc: "We listen to understand your business, goals, and legal needs." },
  { icon: Search, title: "Scoping & Strategy", desc: "We map out a clear legal strategy with timelines and deliverables." },
  { icon: Briefcase, title: "Execution", desc: "Our team delivers with precision — drafting, negotiating, and advising." },
  { icon: CheckCircle, title: "Review & Support", desc: "Ongoing review and advisory to keep you covered as you grow." },
];

const ProcessSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const stepsY = useTransform(scrollYProgress, [0, 1], [50, -15]);

  return (
    <section ref={ref} id="process" className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          style={{ y: headingY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">Our Approach</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-5">
            Simple. Structured. Efficient.
          </h2>
          <p className="text-muted-foreground">
            Four clear steps from first conversation to lasting partnership.
          </p>
        </motion.div>

        <motion.div style={{ y: stepsY }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative text-center p-6 rounded-xl border border-transparent
                hover:border-sage/20 hover:bg-background hover:shadow-lg hover:shadow-sage/5
                transition-all duration-300 cursor-default"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-gradient-to-r from-sage/20 to-transparent" />
              )}
              <motion.div
                whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.4 }}
                className="w-16 h-16 rounded-full bg-sage-light flex items-center justify-center mx-auto mb-4
                  group-hover:bg-sage/20 transition-colors duration-300 relative"
              >
                <s.icon className="w-7 h-7 text-sage" />
                <div className="absolute inset-0 rounded-full border-2 border-sage/0 group-hover:border-sage/20 group-hover:scale-125 transition-all duration-500" />
              </motion.div>
              <span className="text-xs font-bold text-sage uppercase">Step {i + 1}</span>
              <h3 className="font-heading text-lg text-navy mt-1 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
