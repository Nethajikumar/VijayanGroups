import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Location from "./components/Location";
import { motion } from "framer-motion";
import Gallery from "./components/Gallery";

export default function App() {
  const [lang, setLang] = useState("en");

  return (
    <div className="font-sans bg-gray-50">
      
      <Navbar lang={lang} setLang={setLang} />

      <Hero lang={lang} />

      {/* SERVICES */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Services lang={lang} />
      </motion.div>

      {/* ABOUT */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <About lang={lang} />
      </motion.div>

      {/* TESTIMONIALS */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Testimonials lang={lang} />
      </motion.div>

      {/* GALLERY */}
<motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  <Gallery lang={lang} />
</motion.div>

      {/* LOCATION */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Location lang={lang} />
      </motion.div>

      {/* CONTACT + QUOTE */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Contact lang={lang} />
      </motion.div>

      <Footer />

      {/* FLOATING BUTTON (only once) */}
      <WhatsAppButton />

    </div>
  );
}