"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const words = [
  "React 💻",
  "Laravel 🚀",
  "Next.js ⚡",
  "PHP 🔧",
  "Full Stack 🌐",
];

export default function AnimatedText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500); // প্রতি 2.5 সেকেন্ড পর লেখা পরিবর্তন হবে
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center text-center">
      <motion.h1
        key={index}
        className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
      >
        {words[index]}
      </motion.h1>
    </div>
  );
}
