import { motion } from "framer-motion";
import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";

import logo from "../assets/logo.png";

export default function Footer() {

const particles = [
  { left: "2%", bottom: "-20px", size: "30px" },
  { left: "6%", bottom: "-60px", size: "50px" },
  { left: "12%", bottom: "-100px", size: "20px" },
  { left: "18%", bottom: "-150px", size: "70px" },
  { left: "25%", bottom: "-90px", size: "40px" },
  { left: "30%", bottom: "-130px", size: "60px" },
  { left: "38%", bottom: "-70px", size: "28px" },
  { left: "45%", bottom: "-180px", size: "90px" },
  { left: "52%", bottom: "-110px", size: "35px" },
  { left: "58%", bottom: "-50px", size: "24px" },
  { left: "64%", bottom: "-160px", size: "75px" },
  { left: "70%", bottom: "-90px", size: "40px" },
  { left: "76%", bottom: "-140px", size: "55px" },
  { left: "82%", bottom: "-70px", size: "30px" },
  { left: "88%", bottom: "-200px", size: "80px" },
  { left: "94%", bottom: "-120px", size: "45px" },
];

  return (
    <footer className="relative overflow-hidden pt-32 pb-14 px-6 md:px-20 bg-[#ffd6e7]">

      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-pink-400/30 blur-[120px]"
      />

      <motion.div
        animate={{
  y: [0, -150],
  x: [0, 30, -30, 0],
  opacity: [0, 0.7, 0],
  scale: [0.8, 1.2, 1],
}}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-pink-500/30 blur-[140px]"
      />

      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-pink-300/20 rounded-full"
      />

      <motion.div
        animate={{
          rotate: [360, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-pink-200/10 rounded-full"
      />

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-300 blur-[140px] opacity-40 rounded-full" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-400 blur-[140px] opacity-40 rounded-full" />

      <div className="absolute inset-0 overflow-hidden">

        {particles.map((particle, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            className="absolute rounded-full bg-white/20 border border-white/40 backdrop-blur-3xl shadow-[0_0_60px_rgba(255,255,255,0.8)] z-0"
            style={{
              left: particle.left,
              bottom: particle.bottom,
              width: particle.size,
              height: particle.size,
            }}
          />
        ))}

      </div>
      <div className="relative z-10 grid md:grid-cols-3 gap-14">

        <div>

          <img
            src={logo}
            alt="Logo"
            className="w-36 object-contain"
          />

          <p className="mt-6 text-[#5f3d3d] leading-relaxed max-w-sm">
            Premium parfait experiences layered with
            creamy sweetness, fresh fruits and luxury vibes.
          </p>

        </div>

        <div>

          <h2 className="text-2xl font-black text-pink-700">
            Quick Links
          </h2>

          <div className="flex flex-col gap-4 mt-6 text-[#381010] font-semibold">

            <a href="#home" className="hover:text-pink-500 transition">
              Home
            </a>

            <a href="#menu" className="hover:text-pink-500 transition">
              Menu
            </a>

            <a href="#gallery" className="hover:text-pink-500 transition">
              Gallery
            </a>

            <a href="#reviews" className="hover:text-pink-500 transition">
              Reviews
            </a>

            <a href="#contact" className="hover:text-pink-500 transition">
              Contact
            </a>

          </div>

        </div>

        <div>

          <h2 className="text-2xl font-black text-pink-700">
            Social Media
          </h2>

          <div className="flex gap-5 mt-8">

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-pink-600 text-white flex items-center justify-center text-2xl hover:scale-110 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.tiktok.com/@dammy_lolar?"
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-pink-600 text-white flex items-center justify-center text-2xl hover:scale-110 transition"
            >
              <FaTiktok />
            </a>

            <a
              href="https://wa.me/2349012609079?text=Hello%20👋"
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-16 rounded-full bg-pink-600 text-white flex items-center justify-center text-2xl hover:scale-110 transition"
            >
              <FaWhatsapp />
            </a>

          </div>

          <p className="mt-8 text-[#5f3d3d] leading-relaxed">
            Follow the brand for viral dessert drops,
            creamy content and premium sweet moments ✨
          </p>

        </div>

      </div>

      <div className="relative z-10 border-t border-pink-300 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-5">

        <p className="text-[#5f3d3d]">
          © 2026 DAMMY CONFECTIONERY. All rights reserved.
        </p>

        <p className="text-pink-600 font-semibold">
          Perfect in Every Bite 💖
        </p>

      </div>

    </footer>
  );
}