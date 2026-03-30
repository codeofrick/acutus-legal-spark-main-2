import { motion } from "framer-motion";

/* Constellation nodes */
const nodes = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: 10 + Math.random() * 80,
  y: 5 + Math.random() * 90,
  size: 2 + Math.random() * 3,
  delay: Math.random() * 4,
  duration: 4 + Math.random() * 4,
}));

const connections = [
  [0, 3], [1, 5], [2, 7], [3, 8], [4, 9], [5, 10],
  [6, 11], [7, 12], [8, 13], [1, 8], [3, 10], [5, 12],
];

/* Floating particles */
const particles = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 1 + Math.random() * 2,
  duration: 12 + Math.random() * 18,
  delay: Math.random() * 8,
  driftX: -12 + Math.random() * 24,
  driftY: -30 - Math.random() * 20,
}));

const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Animated gradient sweep */}
    <motion.div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 20% 50%, hsl(var(--sage) / 0.06) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 80% 30%, hsl(var(--navy-light) / 0.15) 0%, transparent 70%)",
      }}
      animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Rising particles */}
    {particles.map((p) => (
      <motion.div
        key={`p-${p.id}`}
        className="absolute rounded-full bg-sage"
        style={{ width: p.size, height: p.size, left: `${p.x}%`, top: `${p.y}%` }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0.12, 0.25, 0], x: [0, p.driftX], y: [0, p.driftY] }}
        transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
      />
    ))}

    {/* Constellation network */}
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
      {connections.map(([a, b], i) => (
        <motion.line
          key={`l-${i}`}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="hsl(var(--sage))" strokeWidth="0.06"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.2, 0] }}
          transition={{ duration: 5 + Math.random() * 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
        />
      ))}
      {nodes.map((n) => (
        <motion.circle
          key={`n-${n.id}`}
          cx={n.x} cy={n.y} r={n.size * 0.12}
          fill="hsl(var(--sage))"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0.15, 0.4, 0], scale: [0.5, 1, 0.8, 1, 0.5] }}
          transition={{ duration: n.duration, repeat: Infinity, delay: n.delay, ease: "easeInOut" }}
        />
      ))}
    </svg>

    {/* Geometric accents */}
    <motion.div
      className="absolute top-[15%] right-[12%] w-16 h-16 border border-sage/10 rotate-45"
      animate={{ rotate: [45, 405], opacity: [0.08, 0.16, 0.08] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
    <motion.div
      className="absolute bottom-[20%] right-[18%] w-24 h-24 rounded-full border border-sage/10"
      animate={{ scale: [1, 1.25, 1], opacity: [0.08, 0.04, 0.08] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    />

    {/* Ambient glows */}
    <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] rounded-full bg-sage/[0.05] blur-[100px]" />
    <div className="absolute bottom-0 right-0 w-[500px] h-[300px] rounded-full bg-navy-light/20 blur-[80px]" />
  </div>
);

export default AnimatedBackground;
