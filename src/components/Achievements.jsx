import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import GlassCard from "./GlassCard.jsx";
const achievements = [
  "Reliance Foundation Scholar – Recognized for academic excellence and leadership potential",
  "Bharathanatyam Junior Exam – Passed with Distinction",
  "Hoysala Mathu Keladi Chennamma Prashasthi – Awarded for excellence in cultural or academic contributions",
  "78th Akhila Bharatha Sahithya Sammelana Prashasthi – Honored for participation in national literary events",
  "State Level Prathibha Karanji Participation – Represented at the state level showcasing talent and creativity",
];
export default function Achievements() {
  return (
    <section id="achievements" className="py-32 bg-grid relative">
      {" "}
      <div className="max-w-7xl mx-auto px-6">
        {" "}
        <SectionHeading
          title="Achievements"
          subtitle="Milestones and recognitions along the way."
        />{" "}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {" "}
          {achievements.map((item, i) => {
            const [title, desc] = item.split(" – ");
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                {" "}
                <GlassCard className="p-6 h-full border-l-2 border-l-primary/50">
                  {" "}
                  <h4 className="font-display font-semibold text-foreground mb-2 text-base">
                    {" "}
                    {title}{" "}
                  </h4>{" "}
                  <p className="text-muted-foreground text-base">{desc}</p>{" "}
                </GlassCard>{" "}
              </motion.div>
            );
          })}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
