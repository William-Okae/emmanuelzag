import { motion } from "framer-motion";

function ScrollDown() {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-6 h-6 border-b-2 border-r-2 border-white rotate-45"
      />
    </div>
  );
}

export default ScrollDown;
