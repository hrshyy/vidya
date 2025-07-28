import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava } from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500 text-5xl" />, desc: "Semantic, SEO-friendly structures" },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-500 text-5xl" />, desc: "Modern layouts, animations & responsive design" },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-5xl" />, desc: "Dynamic functionality & interactive UI" },
  { name: "React.js", icon: <FaReact className="text-blue-400 text-5xl" />, desc: "Component-based, fast web apps" },
  { name: "Python", icon: <FaPython className="text-green-500 text-5xl" />, desc: "Backend, data handling & scripting" },
  { name: "Java", icon: <FaJava className="text-red-500 text-5xl" />, desc: "OOP concepts & robust applications" },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen bg-gradient-to-br from-white to-blue-50 px-6 py-20">
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center mb-12"
      >
        My Skills
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="p-6 rounded-xl shadow-lg bg-white/60 backdrop-blur-lg border border-white/30 hover:scale-105 transition transform text-center"
          >
            <div className="flex justify-center mb-4">{skill.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
            <p className="text-gray-700 text-sm">{skill.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
