import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
const projects = [
  {
    title: "Real-Time Chat Application",
    description:
      "A real-time messaging platform enabling instant communication between users with a modern chat interface.",
    features: [
      "Real-time messaging with Socket.io",
      "Secure authentication using JWT and bcrypt",
      "Media storage with Cloudinary",
      "Live chat UI with instant updates",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    gradient: "from-primary/20 to-secondary/5",
  },
  {
    title: "Indo Link – Smart Import Export Platform",
    description:
      "A digital platform designed to modernize global trade by connecting Indian producers, brokers, and international buyers using a demand-based export model.",
    features: [
      "Connects producers with international buyers",
      "Broker incentive system",
      "Market demand based selling strategy",
      "Platform for exporting non-perishable goods",
    ],
    tech: ["Market Analysis", "Business Logic", "Node.js"],
    gradient: "from-secondary/20 to-highlight/5",
    note: "Startup idea presented at the FKCCI Manthan event.",
  },
  {
    title: "Event Management Platform",
    description:
      "A full-stack web application for organizing and managing events efficiently.",
    features: [
      "Event creation and management dashboard",
      "Participant registration system",
      "Admin controls for managing events",
      "Event schedule and updates",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    gradient: "from-highlight/20 to-primary/5",
  },
];
export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-grid relative">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading
          title="Selected Works"
          subtitle="Projects I've crafted with care and precision."
        />{" "}
        <div className="grid lg:grid-cols-3 gap-8">
          {" "}
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              {" "}
              <GlassCard className="h-full group">
                {" "}
                <div
                  className={`h-32 bg-gradient-to-br ${project.gradient}`}
                />{" "}
                <div className="p-8">
                  {" "}
                  <h3 className="text-2xl font-display font-bold text-foreground mb-4">
                    {" "}
                    {project.title}{" "}
                  </h3>{" "}
                  <p className="text-muted-foreground text-base leading-relaxed mb-4">
                    {" "}
                    {project.description}{" "}
                  </p>{" "}
                  <ul className="space-y-2 mb-6">
                    {" "}
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="text-muted-foreground text-base flex items-start gap-2"
                      >
                        {" "}
                        <span className="text-primary mt-1 text-xs">
                          ▹
                        </span>{" "}
                        {f}{" "}
                      </li>
                    ))}{" "}
                  </ul>{" "}
                  {project.note && (
                    <p className="text-xs text-secondary/80 italic mb-4">
                      {" "}
                      {project.note}{" "}
                    </p>
                  )}{" "}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {" "}
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono text-primary uppercase tracking-widest"
                      >
                        {" "}
                        {t}{" "}
                      </span>
                    ))}{" "}
                  </div>{" "}
                  {/* <button className="text-foreground text-sm font-semibold flex items-center gap-2 group-hover:gap-4 transition-all duration-300">
                    {" "}
                    View Case Study <span className="text-primary">→</span>{" "}
                  </button> */}
                </div>{" "}
              </GlassCard>{" "}
            </motion.div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
