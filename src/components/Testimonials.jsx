import React from "react";
import { motion } from "framer-motion";

export default function Testimonials({ lang }) {
  const reviews = [
    {
      name: "Ramesh",
      avatar: "/dp.webp", // place image in public/avatars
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

  const renderStars = (num) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < num ? "text-yellow-400" : "text-gray-300"}>
        ⭐
      </span>
    ));
  };

  return (
    <section className="bg-gray-100 py-20 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12">
        {lang === "en" ? "Customer Reviews" : "வாடிக்கையாளர் கருத்துகள்"}
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            {/* REVIEW HEADER */}
            <div className="flex items-center mb-3">
              <img
                src={review.avatar}
                alt={review.name}
                className="w-12 h-12 rounded-full mr-3"
              />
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

            {/* STARS */}
            <div className="mb-2 text-lg">{renderStars(review.rating)}</div>

            {/* REVIEW TEXT */}
            <p className="text-gray-600">{lang === "en" ? review.text_en : review.text_ta}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}