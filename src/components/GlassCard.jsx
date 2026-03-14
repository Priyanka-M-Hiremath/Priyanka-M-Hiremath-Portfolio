import { motion } from "framer-motion";
export default function GlassCard({ children, className = "", hover = true }) {
  const Component = hover ? motion.div : "div";
  const hoverProps = hover
    ? { whileHover: { y: -5, transition: { duration: 0.2 } } }
    : {};
  return (
    <Component
      {...hoverProps}
      className={`relative overflow-hidden rounded-2xl glass-card ${className}`}
    >
      {" "}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />{" "}
      <div className="relative z-10">{children}</div>{" "}
    </Component>
  );
}
