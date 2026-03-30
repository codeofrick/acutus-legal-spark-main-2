import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef, useMemo } from "react";
import { ArrowRight, Scale, Shield, TrendingUp } from "lucide-react";

const metrics = [
  { icon: Scale, value: "25+", label: "Years Experience" },
  { icon: TrendingUp, value: "₦5B+", label: "Deals Closed" },
  { icon: Shield, value: "80+", label: "Clients Served" },
];

/* Animated grid node positions */
const nodes = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 55 + Math.random() * 42,
  y: 8 + Math.random() * 84,
  size: 2 + Math.random() * 3,
  delay: Math.random() * 4,
  duration: 4 + Math.random() * 4,
}));

const connections = [
  [0, 3], [1, 5], [2, 7], [3, 8], [4, 9], [5, 10],
  [6, 11], [7, 12], [8, 13], [9, 14], [10, 15], [11, 16],
  [1, 8], [3, 10], [5, 12], [7, 14], [2, 9], [4, 11],
];

/* Floating particles */
const particles = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 2.5,
  duration: 12 + Math.random() * 18,
  delay: Math.random() * 8,
  driftX: -15 + Math.random() * 30,
  driftY: -40 - Math.random() * 30,
}));

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      {/* Full-bleed dark background */}
      <div className="absolute inset-0 gradient-navy" />

      {/* Animated gradient sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 50%, hsl(var(--sage) / 0.06) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 30%, hsl(var(--navy-light) / 0.15) 0%, transparent 70%)",
        }}
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Rising particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={`particle-${p.id}`}
            className="absolute rounded-full bg-sage"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.35, 0.15, 0.3, 0],
              x: [0, p.driftX],
              y: [0, p.driftY],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Animated network / constellation background */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {/* Connection lines */}
        {connections.map(([a, b], i) => (
          <motion.line
            key={`line-${i}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="hsl(var(--sage))"
            strokeWidth="0.08"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.25, 0] }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Nodes */}
        {nodes.map((node) => (
          <motion.circle
            key={`node-${node.id}`}
            cx={node.x}
            cy={node.y}
            r={node.size * 0.15}
            fill="hsl(var(--sage))"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.5, 0.2, 0.5, 0],
              scale: [0.5, 1, 0.8, 1, 0.5],
            }}
            transition={{
              duration: node.duration,
              repeat: Infinity,
              delay: node.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Rotating diamond */}
        <motion.div
          className="absolute top-[15%] right-[12%] w-20 h-20 border border-sage/10 rotate-45"
          animate={{ rotate: [45, 405], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        {/* Pulsing ring */}
        <motion.div
          className="absolute bottom-[25%] right-[20%] w-32 h-32 rounded-full border border-sage/10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.05, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Small accent square */}
        <motion.div
          className="absolute top-[60%] right-[35%] w-8 h-8 bg-sage/5 rounded-sm"
          animate={{ y: [0, -20, 0], rotate: [0, 90, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Horizontal rule accent */}
        <motion.div
          className="absolute top-[40%] right-[8%] w-24 h-px bg-gradient-to-r from-transparent via-sage/20 to-transparent"
          animate={{ x: [0, 30, 0], opacity: [0, 0.4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Ambient glow */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-sage/[0.07] blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full bg-navy-light/30 blur-[100px]" />
      <div className="absolute top-[10%] right-[15%] w-[300px] h-[300px] rounded-full bg-sage/[0.04] blur-[100px]" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 container mx-auto px-4 lg:px-8 min-h-screen flex items-center pt-28 pb-16"
      >
        <div className="w-full max-w-4xl">
          {/* Text content — now full width centered */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: textY }}
          >

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-heading leading-[1.1] text-primary-foreground mb-6">
              Your Legal Edge
              <br />
              <span className="text-sage">in a Fast-Moving</span>
              <br />
              Market
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/50 leading-relaxed max-w-lg mb-10">
              From incorporation to exit, we equip founders, investors, and
              growth-stage companies with the legal clarity to move boldly —
              across Nigeria and beyond.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <Link
                to="/consultation"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-sage text-accent-foreground font-semibold hover:opacity-90 transition-all"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#services"
                className="px-7 py-3.5 rounded-lg border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/5 transition-colors"
              >
                Explore Services
              </a>
            </div>

            {/* Metrics bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex gap-8 lg:gap-12"
            >
              {metrics.map((m) => (
                <div key={m.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center">
                    <m.icon className="w-5 h-5 text-sage" />
                  </div>
                  <div>
                    <p className="text-xl font-heading text-primary-foreground">{m.value}</p>
                    <p className="text-xs text-primary-foreground/40">{m.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-primary-foreground/30 text-[10px] uppercase tracking-widest font-nav">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-primary-foreground/20 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-sage" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
