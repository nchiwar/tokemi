import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <PageTransition>
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="mb-8"
        >
          <Heart className="w-16 h-16 text-primary fill-primary animate-pulse-glow rounded-full" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-script text-xl md:text-2xl text-muted-foreground mb-4"
        >
          A journey through my heart, written for...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-primary mb-6"
        >
          Kemisola
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="max-w-lg mb-10"
        >
          <p className="text-lg md:text-xl text-foreground/80 font-body leading-relaxed">
            Before you lies a journey — not of miles, but of words. Each page is a room in my heart
            that I've opened just for you. Take your time. Feel every word. Because every single one
            was written with you breathing through my thoughts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-col items-center gap-3"
        >
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-primary/50 to-primary" />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/letters")}
            className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-body text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Begin the Journey 💕
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 font-script text-sm text-muted-foreground"
        >
          Made with all my love, for you alone
        </motion.p>
      </div>
    </PageTransition>
  );
};

export default Welcome;
