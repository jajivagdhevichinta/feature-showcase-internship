import { motion } from "framer-motion";

const gradients = [
  "bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500",
  "bg-gradient-to-br from-green-400 via-teal-500 to-blue-600",
  "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600",
];

export default function PhoneMockup({ index }) {
  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
      className="relative w-56 h-[500px] border-4 border-black rounded-[3rem] overflow-hidden shadow-xl"
    >
      <div className={`w-full h-full ${gradients[index]} transition-all`} />
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-xl"></div>
    </motion.div>
  );
}
