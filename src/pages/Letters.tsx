import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { letters } from "@/data/content";
import PageTransition from "@/components/PageTransition";
import JourneyNav from "@/components/JourneyNav";

const Letters = () => {
  const [current, setCurrent] = useState(0);
  const letter = letters[current];

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
          💌 Love Letters
        </h2>
        <p className="font-script text-lg text-muted-foreground mb-8">
          Three letters, one heart
        </p>

        {/* Letter navigation tabs */}
        <div className="flex gap-2 mb-8">
          {letters.map((l, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`px-4 py-2 rounded-full text-sm font-body transition-all duration-300 ${
                i === current
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {l.title}
            </button>
          ))}
        </div>

        {/* Letter content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl w-full bg-card border border-border rounded-2xl p-6 md:p-10 shadow-lg"
          >
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-1">
              {letter.title}
            </h3>
            <p className="font-script text-base text-muted-foreground mb-6 border-b border-border pb-4">
              {letter.subtitle}
            </p>

            <div className="space-y-4">
              {letter.content.map((paragraph, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`font-body leading-relaxed ${
                    i === 0 || i >= letter.content.length - 2
                      ? "font-script text-lg text-primary"
                      : "text-foreground/85"
                  }`}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Letter arrows */}
        <div className="flex gap-4 mt-8 mb-8">
          <button
            onClick={() => setCurrent(Math.max(0, current - 1))}
            disabled={current === 0}
            className="p-2 rounded-full bg-secondary text-secondary-foreground disabled:opacity-30 hover:bg-secondary/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-body text-muted-foreground self-center">
            {current + 1} / {letters.length}
          </span>
          <button
            onClick={() => setCurrent(Math.min(letters.length - 1, current + 1))}
            disabled={current === letters.length - 1}
            className="p-2 rounded-full bg-secondary text-secondary-foreground disabled:opacity-30 hover:bg-secondary/80 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <JourneyNav />
      </div>
    </PageTransition>
  );
};

export default Letters;
