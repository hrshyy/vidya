// src/components/Loader.jsx
import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <div className="flex items-center justify-center h-screen bg-white dark:bg-gray-900">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full"
      ></motion.div>
    </div>
  )
}
