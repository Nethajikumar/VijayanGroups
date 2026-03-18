import React, { useState } from "react";

export default function Contact({ lang }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleWhatsApp = () => {
    const message = `Hi, I need your service.
Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}`;

    window.open(`https://wa.me/918778329957?text=${encodeURIComponent(message)}`);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
      
      <h2 className="text-3xl font-bold text-center mb-12">
        {lang === "en" ? "Contact & Get Quote" : "தொடர்பு & மதிப்பீடு"}
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto items-center">

        {/* LEFT SIDE - CONTACT INFO */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold">
            {lang === "en" ? "Contact Information" : "தொடர்பு தகவல்"}
          </h3>

          <p>
            📞 <strong>Phone:</strong> 87783 29957
          </p>

          <p>
            📧 <strong>Email:</strong> vijayangroups8404@gmail.com
          </p>

          <p>
            📍 <strong>
              {lang === "en" ? "Location:" : "இடம்:"}
            </strong>{" "}
            Erode, Tamil Nadu
          </p>

          <p className="text-white/80">
            {lang === "en"
              ? "We are available for fast and reliable service. Contact us anytime!"
              : "வேகமான மற்றும் நம்பகமான சேவைக்காக எங்களை தொடர்பு கொள்ளுங்கள்."}
          </p>
        </div>

        {/* RIGHT SIDE - QUOTE FORM */}
        <div className="bg-white text-black p-8 rounded-2xl shadow-xl space-y-4">
          
          <h3 className="text-xl font-semibold text-center mb-4">
            {lang === "en" ? "Get a Free Quote" : "இலவச மதிப்பீடு"}
          </h3>

          <input
            type="text"
            name="name"
            placeholder={lang === "en" ? "Your Name" : "உங்கள் பெயர்"}
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder={lang === "en" ? "Phone Number" : "தொலைபேசி எண்"}
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <input
            type="text"
            name="service"
            placeholder={lang === "en" ? "Service Needed" : "தேவைப்படும் சேவை"}
            className="w-full p-3 border rounded-lg"
            onChange={handleChange}
          />

          <button
            onClick={handleWhatsApp}
            className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
          >
            {lang === "en"
              ? "Get Quote on WhatsApp"
              : "வாட்ஸ்அப்பில் பெறுங்கள்"}
          </button>

        </div>
      </div>
    </section>
  );
}