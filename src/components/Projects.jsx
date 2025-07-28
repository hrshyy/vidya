import { motion } from 'framer-motion'

const projects = [
  { 
    title: "Portfolio Website", 
    desc: "A personal portfolio built with React & Tailwind showcasing my skills and projects." 
  },
  { 
    title: "Shri Bhadrakali Temple Website", 
    desc: "An elegant, animated website for Shri Bhadrakali Temple with gallery, timings, and more." 
  },
  { 
    title: "Phone Tracking App", 
    desc: "A concept web app for tracking and managing mobile devices securely." 
  },
  { 
    title: "Wadhwani Skill Development Portal", 
    desc: "An interactive skill development portal designed for students and professionals to learn industry-ready skills." 
  }
]

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="min-h-screen px-6 py-20 bg-gradient-to-br from-blue-100 via-white to-purple-100"
    >
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
        My Projects
        <span className="block w-28 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full"></span>
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 50 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: i * 0.2 }}
            className="p-6 rounded-xl shadow-lg bg-white/60 backdrop-blur-md border border-white/50 hover:scale-105 transition-transform hover:shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">{p.title}</h3>
            <p className="text-gray-700">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
