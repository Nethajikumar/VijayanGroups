import React from "react";
import { motion } from "framer-motion";

export default function Gallery({ lang }) {
  const content = {
    en: {
      title: "Our Successful Services",
      items: [
        { img: "/work1.jpg", text: "Driving License Approved" },
        { img: "/work2.avif", text: "RC Transfer Completed" },
        { img: "/work3.png", text: "Business Registration Done" },
        { img: "/work4.webp", text: "Customer Work Completed" },
      ],
    },
    ta: {
      title: "எங்கள் வெற்றிகரமான சேவைகள்",
      items: [
        { img: "/work1.jpg", text: "டிரைவிங் லைசன்ஸ் அங்கீகரிக்கப்பட்டது" },
        { img: "/work2.avif", text: "RC மாற்றம் முடிந்தது" },
        { img: "/work3.png", text: "வணிக பதிவு முடிந்தது" },
        { img: "/work4.webp", text: "வாடிக்கையாளர் வேலை முடிந்தது" },
      ],
    },
  };

  const t = content[lang];

  return (
    <section id="gallery" className="py-20 px-6 bg-white">
      
      {/* TITLE */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-700 mb-12">
        {t.title}
      </h2>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {t.items.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-100 rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            
            {/* IMAGE */}
            <img
              src={item.img}
              alt="work"
              className="w-full h-48 object-cover"
            />

            {/* TEXT */}
            <div className="p-4 text-center font-medium text-gray-700">
              {item.text}
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}