import React from "react";

export default function About({ lang }) {
  return (
    <section id="about" className="bg-white py-20 px-6 text-center">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        {lang === "en" ? "About Our Company" : "எங்கள் நிறுவனத்தை பற்றி"}
      </h2>

      <div className="max-w-4xl mx-auto text-gray-700 leading-relaxed space-y-4">
        <p>
          {lang === "en"
            ? "Vijayan Groups started with a vision to provide reliable and high-quality services to customers. Over the years, we have built a strong reputation through dedication, consistency, and customer satisfaction."
            : "விஜயன் குழுமம் நம்பகமான மற்றும் உயர்தர சேவைகளை வழங்கும் நோக்கத்துடன் தொடங்கப்பட்டது."}
        </p>

        <p>
          {lang === "en"
            ? "Led by experienced professionals, our company has successfully completed numerous projects and earned the trust of many happy clients."
            : "அனுபவமுள்ள நிபுணர்களால் வழிநடத்தப்பட்ட எங்கள் நிறுவனம் பல திட்டங்களை வெற்றிகரமாக நிறைவேற்றியுள்ளது."}
        </p>

        <p>
          {lang === "en"
            ? "Our mission is to deliver fast, reliable, and affordable services while maintaining long-term relationships with our customers."
            : "எங்கள் நோக்கம் வேகமான மற்றும் நம்பகமான சேவைகளை வழங்குவது மற்றும் வாடிக்கையாளர்களுடன் நீண்டநாள் உறவை உருவாக்குவது."}
        </p>
      </div>
    </section>
  );
}