import { motion } from "framer-motion";
import { reasons } from "@/data/content";
import { Heart } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import JourneyNav from "@/components/JourneyNav";

const Reasons = () => {
  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
          ❤️ 30 Reasons I Love You
        </h2>
        <p className="font-script text-lg text-muted-foreground mb-10">
          Each one a thread in the tapestry of us
        </p>

        <div className="max-w-2xl w-full space-y-3 mb-10">
          {reasons.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: (i % 5) * 0.06, duration: 0.4 }}
              className="flex gap-4 items-start bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-semibold font-body">
                {r.id}
              </span>
              <p className="font-body text-sm text-foreground/85 leading-relaxed">
                {r.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-lg mb-10 py-8 border-t border-border"
        >
          <Heart className="w-10 h-10 text-primary fill-primary mx-auto mb-4 animate-pulse-glow rounded-full" />
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-4">
            Forever Yours
          </h3>
          <p className="font-body text-foreground/80 leading-relaxed mb-4">
            Kemisola, every word on this site was born from the deepest chamber of my heart. You are
            my answered prayer, my beautiful mystery, my divine gift. I choose you — today, tomorrow,
            and for every sunrise that follows.
          </p>
          <p className="font-script text-xl text-primary">
            With all my love, always and forever 💕
          </p>
        </motion.div>

        <JourneyNav />
      </div>
    </PageTransition>
  );
};

export default Reasons;
