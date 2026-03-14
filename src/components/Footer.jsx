import { Linkedin, Github, Mail } from "lucide-react";
import { motion } from "framer-motion";
export default function Footer() {
  return (
    <footer className="py-16 border-t border-white/5">
      {" "}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {" "}
        <p className="text-muted-foreground text-base">
          {" "}
          © 2024 Priyanka M Hiremath. Built with Precision.{" "}
        </p>{" "}
        <div className="flex gap-4">
          {" "}
          <motion.a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            {" "}
            <Linkedin size={18} />{" "}
          </motion.a>{" "}
          <motion.a
            href="https://github.com/Priyanka-M-Hiremath"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            {" "}
            <Github size={18} />{" "}
          </motion.a>{" "}
          <motion.a
            href="mailto:priyankahiremath0348@gmail.com"
            whileHover={{ scale: 1.1, y: -2 }}
            className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
          >
            {" "}
            <Mail size={18} />{" "}
          </motion.a>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
