import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { quote: "Acutus Law helped us navigate our Board Formation and Advisory with incredible speed and precision. Their startup expertise is unmatched.", author: "Walter I.", role: "CEO, Ship Africa" },
  { quote: "They understood my startup needs from day one. Their guidance was instrumental in setting up my Company.", author: "Bukola A.", role: "Founder, Flagscale PR" },
  { quote: "Professional, responsive, and deeply knowledgeable. Acutus is our go-to for all corporate and IP matters.", author: "Victor. O", role: "CEO, Greenmouse Technologies" },
];

const useCountUp = (end: number, duration = 2000, start = 0) => {
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * (end - start) + start));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, end, duration, start]);

  return { count, ref };
};

const stats = [
  { value: 100, suffix: "+", label: "Startups Advised" },
  { value: 5, prefix: "₦", suffix: "B+", label: "Transactions Advised" },
  { value: 15, suffix: "+", label: "Industries Covered" },
];

const StatItem = ({ stat, index }: { stat: typeof stats[number]; index: number }) => {
  const { count, ref } = useCountUp(stat.value, 2000 + index * 300);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className="p-4 rounded-xl hover:bg-background hover:shadow-md hover:shadow-sage/5 transition-all duration-300 cursor-default"
    >
      <p className="text-2xl md:text-3xl font-heading text-sage">
        {stat.prefix || ""}{count}{stat.suffix || ""}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
    </motion.div>
  );
};

const AnimatedStats = () => (
  <div className="grid grid-cols-3 gap-6 mt-16">
    {stats.map((m, i) => (
      <StatItem key={m.label} stat={m} index={i} />
    ))}
  </div>
);

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIdx((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  const t = testimonials[idx];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(scrollYProgress, [0, 1], [30, -25]);
  const cardY = useTransform(scrollYProgress, [0, 1], [50, -15]);

  return (
    <section ref={sectionRef} className="py-24 bg-card overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
        <motion.div style={{ y: headingY }}>
          <span className="text-sage text-sm font-semibold uppercase tracking-wide">Client Voices</span>
          <h2 className="text-3xl md:text-4xl font-heading text-navy mt-3 mb-12">
            Trusted by Ambitious Teams
          </h2>
        </motion.div>

        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-8 rounded-2xl border border-border bg-background/50 backdrop-blur-sm"
        >
          <Quote className="w-10 h-10 text-sage/20 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 40, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -40, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <p className="font-semibold text-navy">{t.author}</p>
              <p className="text-sm text-muted-foreground">{t.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="p-2 rounded-full border border-border hover:bg-sage-light hover:border-sage/30 transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: i === idx ? 1.3 : 1, opacity: i === idx ? 1 : 0.3 }}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${i === idx ? "bg-sage" : "bg-muted-foreground"}`}
                />
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="p-2 rounded-full border border-border hover:bg-sage-light hover:border-sage/30 transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        <AnimatedStats />
      </div>
    </section>
  );
};

export default TestimonialsSection;
