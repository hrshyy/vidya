import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Web Developer | Designer | Creator ";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 70);
    return () => clearInterval(interval);
  }, []);

  // Added space after "IM" for better separation
  const name = "VIDYASHREE.R".split("");

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-blue-100 via-white to-purple-100 overflow-hidden px-4 sm:px-6">
      
      {/* Floating background blobs */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
        className="absolute top-10 left-10 w-52 h-52 sm:w-72 sm:h-72 bg-blue-300/30 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute bottom-10 right-10 w-60 h-60 sm:w-80 sm:h-80 bg-purple-300/30 rounded-full blur-3xl"
      />

      {/* Profile Picture */}
      <motion.img
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        src="/profile.jpg"
        alt="Profile"
        className="w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 rounded-full border-4 border-white shadow-xl object-cover mb-6 hover:scale-105 transition-transform"
      />

      {/* Animated Name - Letter by Letter */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-shine leading-tight tracking-wide">
        {name.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            className="inline-block"
          >
            {letter}
          </motion.span>
        ))}
      </h1>

      {/* Typing subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mt-4 text-base sm:text-xl md:text-2xl text-gray-700 font-medium h-10"
      >
        {typedText}
      </motion.p>

      {/* Scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10"
      >
        <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-gray-600 animate-bounce" />
      </motion.div>

      {/* Shine animation for name */}
      <style>
        {`
          .animate-shine {
            background-size: 200% auto;
            animation: shine 3s linear infinite;
          }
          @keyframes shine {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </section>
  );
}
