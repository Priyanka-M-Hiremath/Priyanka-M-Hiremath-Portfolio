import { motion } from "framer-motion";
import { Download } from "lucide-react";
import ParticleBackground from "./ParticleBackground.jsx";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Particle background */}
      <ParticleBackground />

      {/* Floating blobs */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, -60, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 w-72 h-72 bg-highlight/10 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-primary font-medium mb-4 tracking-widest uppercase text-sm"
          >
            Full-Stack Developer & UI/UX Enthusiast
          </motion.p>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-6">
            Crafting <span className="text-gradient">Digital</span> Experiences
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
            Detail-oriented engineering graduate focused on building scalable
            web applications and clean, responsive user interfaces.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:glow-primary transition-shadow duration-300"
            >
              View Projects
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 glass rounded-full font-semibold text-lg text-foreground hover:bg-white/10 transition-all duration-300"
            >
              Contact Me
            </motion.a>

            <motion.a
              href="https://drive.google.com/file/d/1aKnfROnPKKtWEf0RVQ4Il1AVy37yTmIb/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 rounded-full font-semibold text-lg text-foreground border border-primary/30 hover:border-primary/60 hover:glow-primary transition-all duration-300 flex items-center gap-2"
            >
              <Download size={18} /> Resume
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
