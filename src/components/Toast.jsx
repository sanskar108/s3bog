import { motion, AnimatePresence } from "framer-motion";

export default function Toast({ show, type = "success", message }) {
  const colors = {
    success: "text-green-400 border-green-500",
    error: "text-red-400 border-red-500",
    info: "text-blue-400 border-blue-500",
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className={`fixed bottom-10 right-10 z-50 px-6 py-4 bg-zinc-900 border rounded-xl shadow-2xl ${colors[type]}`}
        >
          <p className="font-bold text-lg">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
