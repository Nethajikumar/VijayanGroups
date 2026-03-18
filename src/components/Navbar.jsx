import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import vg from "/vj.png";

export default function Navbar({ lang, setLang }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Scroll Spy
  useEffect(() => {
    const sections = ["home", "services", "about", "contact"];

    const handleScroll = () => {
      let current = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop - 120;
          if (window.scrollY >= top) {
            current = id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Language content
  const navItems = {
    en: {
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
      quote: "Get Quote",
    },
    ta: {
      home: "முகப்பு",
      services: "சேவைகள்",
      about: "எங்களை பற்றி",
      contact: "தொடர்பு",
      quote: "விலை கேள்",
    },
  };

  const t = navItems[lang];

  const linkClass = (section) =>
    `cursor-pointer ${
      active === section
        ? "text-blue-700 font-semibold"
        : "text-gray-700 hover:text-blue-700"
    }`;

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img src={vg} alt="logo" className="h-12" />
            <h1 className="text-xl font-bold text-blue-700">
              Vijayan Groups
            </h1>
          </div>

          {/* DESKTOP */}
          <div className="hidden md:flex gap-6 text-sm items-center">
            <a href="#home" className={linkClass("home")}>{t.home}</a>
            <a href="#services" className={linkClass("services")}>{t.services}</a>
            <a href="#about" className={linkClass("about")}>{t.about}</a>
            <a href="#contact" className={linkClass("contact")}>{t.contact}</a>

            <button
              onClick={() => setLang(lang === "en" ? "ta" : "en")}
              className="px-4 py-1 border border-blue-600 text-blue-600 rounded-lg text-sm hover:bg-blue-600 hover:text-white transition"
            >
              {lang === "en" ? "தமிழ்" : "English"}
            </button>

            <a
              href="https://wa.me/918778329957"
              target="_blank"
              className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition"
            >
              {t.quote}
            </a>
          </div>

          {/* MOBILE */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setLang(lang === "en" ? "ta" : "en")}
              className="px-3 py-1 border border-blue-600 text-blue-600 rounded text-xs"
            >
              {lang === "en" ? "தமிழ்" : "EN"}
            </button>

            <button onClick={() => setMenuOpen(true)}>
              <Menu size={26} />
            </button>
          </div>
        </div>
      </nav>

      {/* 🔥 OVERLAY + SLIDE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* DARK OVERLAY */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMenuOpen(false)}
            />

            {/* SIDE MENU */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 right-0 w-64 h-full bg-white z-50 shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-blue-700">Menu</h2>
                <button onClick={() => setMenuOpen(false)}>
                  <X />
                </button>
              </div>

              <div className="flex flex-col gap-4 text-lg">
                <a href="#home" onClick={() => setMenuOpen(false)}>{t.home}</a>
                <a href="#services" onClick={() => setMenuOpen(false)}>{t.services}</a>
                <a href="#about" onClick={() => setMenuOpen(false)}>{t.about}</a>
                <a href="#contact" onClick={() => setMenuOpen(false)}>{t.contact}</a>

                <a
                  href="https://wa.me/918778329957"
                  target="_blank"
                  className="mt-4 bg-green-500 text-white px-4 py-2 rounded-lg text-center font-semibold"
                >
                  {t.quote}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}