import { motion } from "framer-motion";
import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="fixed top-0 left-0 w-full z-50 px-6 md:px-14 py-3 flex justify-between items-center bg-white/30 backdrop-blur-2xl border-b border-white/30 shadow-[0_8px_30px_rgba(255,192,203,0.2)]"
    >

      <img
        src={logo}
        alt="Logo"
        className="w-20 md:w-24 object-contain"
      />

      <ul className="hidden md:flex gap-7 items-center text-pink-700 font-semibold">

        <a href="#home">
          <li className="hover:text-pink-500 transition text-[17px] tracking-wide" style={{ fontFamily: "Pacifico" }}>
            Home
          </li>
        </a>

        <a href="#menu">
          <li className="hover:text-pink-500 transition text-[17px] tracking-wide" style={{ fontFamily: "Pacifico" }}>
            Menu
          </li>
        </a>

        <a href="#gallery">
          <li className="hover:text-pink-500 transition text-[17px] tracking-wide" style={{ fontFamily: "Pacifico" }}>
            Gallery
          </li>
        </a>

        <a href="#reviews">
          <li className="hover:text-pink-500 transition text-[17px] tracking-wide" style={{ fontFamily: "Pacifico" }}>
            Reviews
          </li>
        </a>

        <a href="#contact">
          <li className="hover:text-pink-500 transition text-[17px] tracking-wide" style={{ fontFamily: "Pacifico" }}>
            Contact
          </li>
        </a>

      </ul>

      <div className="hidden md:flex items-center gap-5 text-pink-600 text-xl">

        <FaInstagram className="cursor-pointer hover:scale-125 transition" />

        <FaTiktok className="cursor-pointer hover:scale-125 transition" />

        <FaWhatsapp className="cursor-pointer hover:scale-125 transition" />

       <a
  href="https://wa.me/2349012609079?text=Hello%20👋%20my%20name%20is%20_____%20I%20want%20to%20place%20an%20order%20for%20your%20parfait%20and%20snacks.%20Please%20assist%20me%20🙏"
  target="_blank"
  rel="noopener noreferrer"
  className="ml-2 px-5 py-2 rounded-full bg-pink-600 text-white font-bold hover:scale-105 transition inline-block"
>
  Order Now
</a>

      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-3xl text-pink-700"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-pink-100 backdrop-blur-xl p-10 flex flex-col gap-8 text-center text-pink-700 font-bold text-xl shadow-2xl"
        >

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#menu" onClick={() => setMenuOpen(false)}>
            Menu
          </a>

          <a href="#gallery" onClick={() => setMenuOpen(false)}>
            Gallery
          </a>

          <a href="#reviews" onClick={() => setMenuOpen(false)}>
            Reviews
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

        </motion.div>
      )}

    </motion.nav>
  );
}