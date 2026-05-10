import { motion } from "framer-motion";
import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 px-6 md:px-20 overflow-hidden"
    >

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-300 blur-[150px] opacity-30 rounded-full"></div>

      <div className="text-center relative z-10">

        <p className="text-pink-500 font-bold text-xl">
          Let’s Connect
        </p>

        <h1 className="text-5xl md:text-7xl font-black text-[#381010] mt-4">
          Order Your Sweet Fix
        </h1>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="grid md:grid-cols-2 gap-10 mt-20 relative z-10"
      >

        <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-[40px] p-10 shadow-2xl">

          <h2 className="text-4xl font-black text-pink-700">
            Contact Us 💖
          </h2>

          <p className="mt-5 text-[#5f3d3d] text-lg leading-relaxed">
            We create premium parfait experiences with
            creamy layers, fresh fruits and luxury packaging.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-pink-600 text-white flex items-center justify-center text-xl">
                <FaPhoneAlt />
              </div>

              <div>
                <p className="font-bold text-[#381010]">
                  Call Us
                </p>

                <p className="text-pink-600">
                  +234 000 000 0000
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-pink-600 text-white flex items-center justify-center text-xl">
                <FaWhatsapp />
              </div>

              <div>
                <p className="font-bold text-[#381010]">
                  WhatsApp
                </p>

                <p className="text-pink-600">
                  @dammyconfectionery
                </p>
              </div>
            </div>

          </div>

        </div>

        <div className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-[40px] p-10 shadow-2xl">

          <h2 className="text-4xl font-black text-pink-700">
            Follow The Brand ✨
          </h2>

          <p className="mt-5 text-[#5f3d3d] text-lg leading-relaxed">
            Stay updated with viral dessert content,
            new parfait drops and luxury sweet vibes.
          </p>

<div className="flex gap-6 mt-10">

  <motion.a
    href="https://instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    className="w-20 h-20 rounded-full bg-pink-600 text-white flex items-center justify-center text-3xl cursor-pointer"
  >
    <FaInstagram />
  </motion.a>

  <motion.a
    href="https://tiktok.com/"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    className="w-20 h-20 rounded-full bg-pink-600 text-white flex items-center justify-center text-3xl cursor-pointer"
  >
    <FaTiktok />
  </motion.a>

  <motion.a
    href="https://wa.me/2340000000000"
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1 }}
    className="w-20 h-20 rounded-full bg-pink-600 text-white flex items-center justify-center text-3xl cursor-pointer"
  >
    <FaWhatsapp />
  </motion.a>

</div>

        </div>

      </motion.div>
    </section>
  );
}