import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function Counter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

export default function Testimonials({ lang }) {
  const [start, setStart] = useState(false);

  const reviews = [
    {
      name: "Ramesh",
      avatar: "/dp.webp",
      text_en: "Very fast and reliable service. Highly recommended!",
      text_ta: "மிகவும் வேகமான மற்றும் நம்பகமான சேவை",
      date: "March 10, 2026",
      verified: true,
      rating: 5,
    },
    {
      name: "Priya",
      avatar: "/dp.webp",
      text_en: "Smooth process and friendly support.",
      text_ta: "சரியான செயல்முறை மற்றும் நல்ல சேவை",
      date: "Feb 22, 2026",
      verified: true,
      rating: 5,
    },
    {
      name: "Kumar",
      avatar: "/dp.webp",
      text_en: "Got my work done without any hassle.",
      text_ta: "எந்த சிரமமும் இல்லாமல் வேலை முடிந்தது",
      date: "Jan 15, 2026",
      verified: false,
      rating: 4,
    },
  ];

  const renderStars = (num) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < num ? "text-yellow-400" : "text-gray-300"}>
        ⭐
      </span>
    ));

  return (
    <section className="bg-gray-100 py-20 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12">
        {lang === "en" ? "Why Choose Us" : "ஏன் எங்களை தேர்வு செய்ய வேண்டும்"}
      </h2>

      {/* STATS */}
      <motion.div
        onViewportEnter={() => setStart(true)}
        className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16"
      >
        <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-xl shadow text-center">
          <h3 className="text-3xl font-bold text-blue-700">{start && <Counter end={10} />}+</h3>
          <p>{lang === "en" ? "Years Experience" : "ஆண்டுகள் அனுபவம்"}</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-xl shadow text-center">
          <h3 className="text-3xl font-bold text-blue-700">{start && <Counter end={100} />}+</h3>
          <p>{lang === "en" ? "Happy Clients" : "மகிழ்ச்சியான வாடிக்கையாளர்கள்"}</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="p-6 bg-white rounded-xl shadow text-center">
          <h3 className="text-3xl font-bold text-blue-700">⚡</h3>
          <p>{lang === "en" ? "Fast & Reliable Service" : "வேகமான சேவை"}</p>
        </motion.div>
      </motion.div>

      {/* GOOGLE-STYLE REVIEWS */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12">
        {lang === "en" ? "Customer Reviews" : "வாடிக்கையாளர் கருத்துகள்"}
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center mb-3">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full mr-3" />
              <div>
                <h4 className="font-semibold text-blue-700">{review.name}</h4>
                <div className="flex items-center text-sm text-gray-500">
                  {review.verified && (
                    <span className="mr-2 bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
                      Verified
                    </span>
                  )}
                  <span>{review.date}</span>
                </div>
              </div>
            </div>
            <div className="mb-2 text-lg">{renderStars(review.rating)}</div>
            <p className="text-gray-600">{lang === "en" ? review.text_en : review.text_ta}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}