import { motion } from 'framer-motion'

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50 relative overflow-hidden"
    >
      {/* Background animated glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-100/40 via-purple-100/40 to-pink-100/40 animate-pulse"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl font-extrabold mb-12 text-center text-gray-900 relative z-10"
      >
        About Me
        <span className="block w-28 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-3 rounded-full"></span>
      </motion.h2>

      {/* Main Content Box */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl backdrop-blur-md bg-white/70 border border-white/40 rounded-xl shadow-xl p-8 md:p-12"
      >
        <p className="text-lg md:text-xl text-gray-800 leading-relaxed text-center">
          I’m <span className="font-bold text-blue-600">Vidyashree.R</span>, a final-year Diploma student in 
          <span className="font-semibold text-purple-600"> Computer Science & Engineering</span> at 
          <span className="font-bold"> Karnataka Polytechnic (KPT), Mangalore</span>.  
          I have a strong passion for <span className="font-semibold text-blue-500">web development</span> 
          and am currently sharpening my skills in 
          <span className="font-semibold text-purple-600"> React</span> and 
          <span className="font-semibold text-purple-600"> Tailwind CSS</span> 
          to create modern, responsive websites.
        </p>

        <p className="mt-6 text-lg md:text-xl text-gray-800 leading-relaxed text-center">
          Throughout my diploma, I’ve built a solid foundation in programming, databases, data structures, 
          computer networks, and software engineering. I’ve gained practical experience through mini-projects, 
          lab work, and collaborative assignments, helping me turn ideas into real solutions.
        </p>

        <p className="mt-6 text-lg md:text-xl text-gray-800 leading-relaxed text-center">
          I enjoy coding, exploring new technologies, and actively participating in cultural and technical events 
          at college. My goal is to design and develop innovative software solutions that can make a positive impact.
        </p>
      </motion.div>
    </section>
  )
}
