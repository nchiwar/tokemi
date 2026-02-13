import { motion } from "framer-motion";
import { biblicalDeclarations } from "@/data/content";
import PageTransition from "@/components/PageTransition";
import JourneyNav from "@/components/JourneyNav";

const Declarations = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
          📖 Biblical Declarations
        </h2>
        <p className="font-script text-lg text-muted-foreground mb-10">
          30 scriptures spoken over your life, Kemisola
        </p>

        <div className="max-w-3xl w-full space-y-4 mb-10">
          {biblicalDeclarations.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-xl p-5 md:p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              <p className="font-script text-lg text-primary leading-relaxed mb-2 italic">
                "{d.verse}"
              </p>
              <p className="font-body text-xs text-accent font-semibold mb-3">
                — {d.reference}
              </p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed border-t border-border pt-3">
                💕 {d.note}
              </p>
            </motion.div>
          ))}
        </div>

        <JourneyNav />
      </div>
    </PageTransition>
  );
};

export default Declarations;
