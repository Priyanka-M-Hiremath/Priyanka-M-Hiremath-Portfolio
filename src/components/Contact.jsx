import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
import { useToast } from "../hooks/use-toast.js";

export default function Contact() {
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef(null);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formData = new FormData(formRef.current);
      const response = await fetch(
        "https://formsubmit.co/priyankahiremath0348@gmail.com",
        {
          method: "POST",
          body: formData,
        },
      );

      if (response.ok) {
        toast({
          title: "Success!",
          description: "Message sent successfully! I'll get back to you soon.",
        });
        formRef.current?.reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      console.error("Form submission error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section id="contact" className="py-32 relative">
      {" "}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />{" "}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {" "}
        <SectionHeading title="Get In Touch" />{" "}
        <GlassCard hover={false} className="p-8 md:p-16">
          {" "}
          <div className="grid md:grid-cols-2 gap-12">
            {" "}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {" "}
              <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-8">
                {" "}
                Let's build something{" "}
                <span className="text-secondary">extraordinary</span>.{" "}
              </h3>{" "}
              <p className="text-muted-foreground text-lg mb-8\">
                {" "}
                Currently open for Full-stack and UI/UX roles.{" "}
              </p>{" "}
              <div className="space-y-5 mb-8">
                {" "}
                <a
                  href="mailto:priyankahiremath0348@gmail.com"
                  className="flex items-center gap-3 text-lg text-muted-foreground hover:text-foreground transition-colors"
                >
                  {" "}
                  <Mail size={18} className="text-primary" />{" "}
                  priyankahiremath0348@gmail.com{" "}
                </a>{" "}
                <p className="flex items-center gap-3 text-lg text-muted-foreground">
                  {" "}
                  <Phone size={18} className="text-primary" />{" "}
                  +91-7975770113{" "}
                </p>{" "}
              </div>{" "}
              <div className="flex gap-4">
                {" "}
                <motion.a
                  href="https://linkedin.com/in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                >
                  {" "}
                  <Linkedin size={20} />{" "}
                </motion.a>{" "}
                <motion.a
                  href="https://github.com/Priyanka-M-Hiremath"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
                >
                  {" "}
                  <Github size={20} />{" "}
                </motion.a>{" "}
              </div>{" "}
            </motion.div>{" "}
            <motion.form
              ref={formRef}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
              onSubmit={handleSubmit}
            >
              {" "}
              <input type="hidden" name="_captcha" value="false" />{" "}
              <input type="hidden" name="_template" value="table" />{" "}
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none text-foreground placeholder:text-muted-foreground transition-colors duration-300"
              />{" "}
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none text-foreground placeholder:text-muted-foreground transition-colors duration-300"
              />{" "}
              <textarea
                name="message"
                placeholder="Message"
                rows={4}
                required
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-primary outline-none text-foreground placeholder:text-muted-foreground transition-colors duration-300 resize-none"
              />{" "}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold rounded-xl transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {" "}
                {isLoading ? "Sending..." : "Send Message"}{" "}
              </motion.button>{" "}
            </motion.form>{" "}
          </div>{" "}
        </GlassCard>{" "}
      </div>{" "}
    </section>
  );
}
