import { motion } from "framer-motion";
import { affirmations } from "@/data/content";
import PageTransition from "@/components/PageTransition";
import JourneyNav from "@/components/JourneyNav";

const Affirmations = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
          ✨ Affirmations for Kemisola
        </h2>
        <p className="font-script text-lg text-muted-foreground mb-10">
          30 truths about the incredible woman you are
        </p>

        <div className="max-w-3xl w-full grid gap-4 md:grid-cols-2 mb-10">
          {affirmations.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 6) * 0.08, duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              <span className="text-xs font-body text-accent font-semibold mb-2 block">
                #{a.id}
              </span>
              <p className="font-body text-foreground/85 leading-relaxed text-sm">
                {a.text}
              </p>
            </motion.div>
          ))}
        </div>

        <JourneyNav />
      </div>
    </PageTransition>
  );
};

export default Affirmations;
