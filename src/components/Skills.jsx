import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
const skillCategories = [
  {
    title: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
    accent: "primary",
  },
  { title: "Backend", skills: ["Node.js", "Express.js"], accent: "secondary" },
  { title: "Databases", skills: ["MongoDB", "MySQL"], accent: "highlight" },
  {
    title: "Tools & APIs",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "REST APIs",
      "Cloudinary",
      "Socket.io",
    ],
    accent: "primary",
  },
];
const accentMap = {
  primary: "border-primary/20 text-primary bg-primary/10",
  secondary: "border-secondary/20 text-secondary bg-secondary/10",
  highlight: "border-highlight/20 text-highlight bg-highlight/10",
};
export default function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading
          title="Technical Arsenal"
          subtitle="Technologies I work with on a daily basis."
        />{" "}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {" "}
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {" "}
              <GlassCard className="p-8 h-full">
                {" "}
                <h3 className="text-2xl font-display font-bold text-foreground mb-6">
                  {" "}
                  {cat.title}{" "}
                </h3>{" "}
                <div className="flex flex-wrap gap-2">
                  {" "}
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${accentMap[cat.accent]}`}
                    >
                      {" "}
                      {skill}{" "}
                    </span>
                  ))}{" "}
                </div>{" "}
              </GlassCard>{" "}
            </motion.div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
