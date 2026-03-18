import React from "react";

export default function Location({ lang }) {
  return (
    <section id="location" className="py-20 px-6 bg-gray-100 text-center">
      
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        {lang === "en" ? "Our Service Area" : "எங்கள் சேவை பகுதி"}
      </h2>

      <p className="mb-6 text-gray-600">
        {lang === "en"
          ? "We serve in Erode, Coimbatore and nearby areas"
          : "ஈரோடு, கோயம்புத்தூர் மற்றும் அருகிலுள்ள பகுதிகளில் சேவை"}
      </p>

      <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps?q=Erode&output=embed"
          width="100%"
          height="300"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

    </section>
  );
}