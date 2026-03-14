import { useState, useEffect } from "react";
import { motion } from "framer-motion";
const navLinks = ["About", "Projects", "Skills", "Achievements", "Contact"];
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.toLowerCase());
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "py-4 glass border-b border-white/5" : "py-6 bg-transparent"}`}
    >
      {" "}
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {" "}
        <a href="#" className="text-3xl font-display font-bold text-gradient">
          {" "}
          PMH{" "}
        </a>{" "}
        {/* Desktop */}{" "}
        <div className="hidden md:flex gap-8 text-base font-medium">
          {" "}
          {navLinks.map((link) => {
            const isActive = activeSection === link.toLowerCase();
            return (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`relative transition-colors duration-200 after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary after:origin-left after:transition-transform after:duration-300 ${isActive ? "text-foreground after:scale-x-100" : "text-muted-foreground hover:text-foreground after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left"}`}
              >
                {" "}
                {link}{" "}
              </a>
            );
          })}{" "}
        </div>{" "}
        {/* Mobile toggle */}{" "}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          {" "}
          <span
            className={`w-6 h-0.5 bg-foreground transition-transform duration-200 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />{" "}
          <span
            className={`w-6 h-0.5 bg-foreground transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
          />{" "}
          <span
            className={`w-6 h-0.5 bg-foreground transition-transform duration-200 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />{" "}
        </button>{" "}
      </div>{" "}
      {/* Mobile menu */}{" "}
      {mobileOpen && (
        <motion.div
          initial={{ opacity, y: -10 }}
          animate={{ opacity, y: 0 }}
          className="md:hidden glass mt-2 mx-4 rounded-xl p-6 flex flex-col gap-4"
        >
          {" "}
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className={`transition-colors text-lg ${activeSection === link.toLowerCase() ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
            >
              {" "}
              {link}{" "}
            </a>
          ))}{" "}
        </motion.div>
      )}{" "}
    </motion.nav>
  );
}
