import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
const activities = [
  { role: "Coordinator", event: "Echora" },
  { role: "Main Coordinator", event: "Impulse (Technical Event)" },
  {
    role: "Main Coordinator",
    event: "Dance Events, Varchasva Inter-College Fest",
  },
];
export default function ExtraActivities() {
  return (
    <section className="py-32">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading
          title="Extra Activities"
          subtitle="Leadership and event coordination."
        />{" "}
        <div className="grid sm:grid-cols-3 gap-6">
          {" "}
          {activities.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {" "}
              <GlassCard className="p-6 h-full">
                {" "}
                <p className="text-secondary text-sm font-semibold uppercase tracking-widest mb-3">
                  {" "}
                  {a.role}{" "}
                </p>{" "}
                <h4 className="font-display font-bold text-lg text-foreground">
                  {" "}
                  {a.event}{" "}
                </h4>{" "}
              </GlassCard>{" "}
            </motion.div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
