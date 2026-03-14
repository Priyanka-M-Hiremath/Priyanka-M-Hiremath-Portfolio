import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
export default function About() {
  return (
    <section id="about" className="py-32 relative bg-grid">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading title="About Me" />{" "}
        <div className="grid md:grid-cols-2 gap-10">
          {" "}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {" "}
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
              {" "}
              Priyanka M Hiremath{" "}
            </h3>{" "}
            <p className="text-secondary text-base font-medium mb-6">
              {" "}
              Bengaluru, Karnataka{" "}
            </p>{" "}
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              {" "}
              Detail-oriented engineering graduate with strong problem-solving
              skills and hands-on experience in building data-driven web
              applications using JavaScript, Node.js, Express, and SQL. Skilled
              in designing RESTful APIs, implementing business logic, and
              developing clean and responsive user interfaces using HTML, CSS,
              and JavaScript.{" "}
            </p>{" "}
            <p className="text-muted-foreground text-lg leading-relaxed">
              {" "}
              Passionate about writing efficient code, handling edge cases, and
              building reliable applications while continuously learning and
              improving full-stack developer.{" "}
            </p>{" "}
          </motion.div>{" "}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {" "}
            <GlassCard className="p-8">
              {" "}
              <h4 className="text-lg font-display font-semibold text-foreground mb-1">
                {" "}
                Education{" "}
              </h4>{" "}
              <p className="text-primary text-sm font-medium mb-4">
                {" "}
                B.E. Electronics & Communication Engineering{" "}
              </p>{" "}
              <p className="text-muted-foreground text-sm mb-1">
                {" "}
                SJB Institute of Technology{" "}
              </p>{" "}
              <div className="flex items-center gap-3 mt-4">
                {" "}
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
                  {" "}
                  CGPA: 7.92{" "}
                </span>{" "}
              </div>{" "}
            </GlassCard>{" "}
          </motion.div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
