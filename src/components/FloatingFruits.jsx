import { motion } from "framer-motion";

const fruits = [
  "🍓",
  "🫐",
  "🥜",
  "🍒",
  "🍇",
];

export default function FloatingFruits() {
  return (
    <>
      {fruits.map((fruit, index) => (
        <motion.div
          key={index}
          initial={{
            y: 100,
            opacity: 0,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 15, -15, 0],
            opacity: 1,
          }}
          transition={{
            duration: 6 + index,
            repeat: Infinity,
          }}
          className={`absolute text-4xl md:text-6xl z-20`}
          style={{
            top: `${10 + index * 15}%`,
            left: `${5 + index * 18}%`,
          }}
        >
          {fruit}
        </motion.div>
      ))}
    </>
  );
}