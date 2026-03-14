import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
const steps = [
  {
    title: "Research",
    icon: "🔍",
    description: "Understanding user needs and market context.",
  },
  {
    title: "Wireframing",
    icon: "✏️",
    description: "Sketching layouts and user flows.",
  },
  {
    title: "Prototyping",
    icon: "🧩",
    description: "Building interactive mockups for testing.",
  },
  {
    title: "UI Design",
    icon: "🎨",
    description: "Crafting polished visual designs.",
  },
  {
    title: "Development",
    icon: "⚡",
    description: "Bringing designs to life with clean code.",
  },
];
export default function DesignProcess() {
  return (
    <section className="py-32 relative">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading
          title="Design Process"
          subtitle="My approach to building digital products."
        />{" "}
        <div className="relative">
          {" "}
          {/* Timeline line */}{" "}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-primary/50 via-secondary/50 to-highlight/50" />{" "}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {" "}
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center relative"
              >
                {" "}
                <div className="glass-card rounded-2xl p-6 hover:bg-white/[0.06] transition-colors duration-300">
                  {" "}
                  <div className="text-3xl mb-4">{step.icon}</div>{" "}
                  <h4 className="font-display font-bold text-lg text-foreground mb-3">
                    {" "}
                    {step.title}{" "}
                  </h4>{" "}
                  <p className="text-muted-foreground text-base">
                    {" "}
                    {step.description}{" "}
                  </p>{" "}
                </div>{" "}
              </motion.div>
            ))}{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
