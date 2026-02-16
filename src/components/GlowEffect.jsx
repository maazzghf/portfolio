// GlowEffect.jsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GlowEffect = () => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 600000); // بعد ثانيتين يخفي glow
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed top-0 left-0 w-full h-full z-50 pointer-events-none"
        >
          <div className="w-full h-full bg-gradient-to-br from-green-400/10 via-green-600/20 to-transparent blur-3xl animate-pulse" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlowEffect;
