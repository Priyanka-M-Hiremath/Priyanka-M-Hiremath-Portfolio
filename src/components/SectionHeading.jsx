import { motion } from "framer-motion";
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-16">
      {" "}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6 tracking-tight"
      >
        {" "}
        {title}{" "}
      </motion.h2>{" "}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl leading-relaxed"
        >
          {" "}
          {subtitle}{" "}
        </motion.p>
      )}{" "}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="h-1 w-20 mt-4 bg-gradient-to-r from-primary via-secondary to-highlight rounded-full origin-left"
      />{" "}
    </div>
  );
}
