// src/components/ProjectModal.jsx
import { motion } from 'framer-motion'

export default function ProjectModal({ project, setSelectedProject }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white dark:bg-gray-800 p-8 rounded-xl max-w-lg w-full shadow-lg"
      >
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
          {project.title}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{project.details}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          View Project
        </a>
        <button
          onClick={() => setSelectedProject(null)}
          className="ml-4 inline-block px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
        >
          Close
        </button>
      </motion.div>
    </div>
  )
}
