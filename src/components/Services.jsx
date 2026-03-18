import React from "react";
import { FileText, Map, Copy, Globe } from "lucide-react";

const data = {
  en: [
    "Document Registration",
    "Marriage Registration",
    "Patta Services",
    "Chitta Services",
    "Duplicate Copies",
    "Encumbrance Certificate",
    "Land Surveying",
    "Document Translation",
  ],
  ta: [
    "ஆவண பதிவு",
    "திருமணம் பதிவு",
    "பட்டா சேவைகள்",
    "சிட்டா சேவைகள்",
    "நகல்",
    "வில்லங்கம்",
    "நில அளவீடு",
    "மொழிபெயர்ப்பு",
  ],
};

const icons = [FileText, FileText, FileText, FileText, Copy, FileText, Map, Globe];

export default function Services({ lang }) {
  return (
    <section id="services" className="py-20 px-6">
      <h2 className="text-3xl font-bold text-center text-blue-700 mb-12">
        {lang === "en" ? "Our Services" : "எங்கள் சேவைகள்"}
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {data[lang].map((service, index) => {
          const Icon = icons[index];
          return (
            <div key={index} className="p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition">
              <Icon className="text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg">{service}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}