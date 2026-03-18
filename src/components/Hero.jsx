import React from "react";
import { motion } from "framer-motion";

export default function Hero({ lang }) {
  return (
    <section id="home" className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-400 text-white py-28 px-6 text-center overflow-hidden">

      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
      >
        {lang === "en"
          ? "Reliable Services You Can Trust"
          : "நம்பகமான சேவைகள் உங்கள் நம்பிக்கைக்கு"}
      </motion.h1>

      {/* Animated Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-lg md:text-xl mb-10 max-w-2xl mx-auto"
      >
        {lang === "en"
          ? "Fast, affordable and professional services with 100+ happy customers."
          : "வேகமான, மலிவான மற்றும் நம்பகமான சேவைகள்"}
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center gap-4 flex-wrap"
      >
        <a
          href="tel:8778329957"
          className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          📞 Call Now
        </a>

        <a
          href="https://wa.me/918778329957"
          target="_blank"
          className="bg-green-500 px-6 py-3 rounded-xl font-semibold hover:bg-green-600 transition"
        >
          💬 WhatsApp
        </a>
      </motion.div>

    </section>
  );
}