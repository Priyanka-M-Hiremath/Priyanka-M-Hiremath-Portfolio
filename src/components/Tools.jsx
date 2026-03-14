import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
const tools = [
  { name: "Figma", icon: "🎨" },
  { name: "Framer", icon: "🖼️" },
  { name: "Notion", icon: "📝" },
  { name: "GitHub", icon: "🐙" },
  { name: "VS Code", icon: "💻" },
  { name: "Postman", icon: "📬" },
];
export default function Tools() {
  return (
    <section className="py-32 bg-grid">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading title="Tools I Use" />{" "}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
          {" "}
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card rounded-2xl p-6 flex flex-col items-center gap-3 cursor-default"
            >
              {" "}
              <span className="text-3xl">{tool.icon}</span>{" "}
              <span className="text-sm font-medium text-muted-foreground">
                {" "}
                {tool.name}{" "}
              </span>{" "}
            </motion.div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
