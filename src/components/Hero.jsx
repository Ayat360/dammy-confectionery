import { motion } from "framer-motion";
import parfait from "../assets/parfait.png";
import FloatingFruits from "./FloatingFruits";

export default function Hero() {
  return (
    <section
  id="home"
  className="relative min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-pink-50 to-white flex items-center px-6 md:px-20 pt-40">
      <FloatingFruits />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300 blur-[140px] rounded-full"></div>

        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-400 blur-[160px] rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-20 items-center relative z-10 w-full">

        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <p className="text-pink-500 font-bold text-2xl mb-3">
            Layered with Love ♡
          </p>

          <h1 className="text-6xl md:text-8xl font-black leading-none text-pink-600">
            Perfect
          </h1>

          <h2 className="text-5xl md:text-7xl font-black text-[#381010] leading-none mt-2">
            in Every Bite
          </h2>

          <div className="mt-8 inline-block bg-pink-600 text-white px-8 py-4 rounded-full text-xl font-bold shadow-2xl shadow-pink-300">
            DAMMY PARFAIT
          </div>

          <p className="mt-6 text-xl text-[#4a2b2b] max-w-xl leading-relaxed">
            Creamy. Crunchy. Irresistible. Premium parfait experience made for sweet moments.
          </p>

          <div className="mt-10 backdrop-blur-xl bg-white/20 border border-white/30 p-6 rounded-[30px] max-w-md shadow-2xl">
  <div className="flex items-center justify-between">

    <div>
      <h3 className="text-pink-700 font-black text-2xl">
        Healthy Snack Attack
      </h3>

      <p className="text-[#5f3d3d] mt-2">
        Fresh parfaits layered with fruits,
        cream and crunchy toppings.
      </p>
    </div>

    <div className="text-5xl">
      🍓
    </div>

  </div>
</div>

          <div className="flex flex-wrap gap-5 mt-10">
            <button className="px-8 py-4 rounded-full bg-pink-600 text-white font-bold hover:scale-105 transition shadow-xl shadow-pink-300">
              Order Now
            </button>

            <button className="px-8 py-4 rounded-full border-2 border-pink-600 text-pink-600 font-bold hover:bg-pink-600 hover:text-white transition">
              Explore Menu
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute w-[550px] h-[550px] bg-gradient-to-r from-pink-300 to-pink-500 blur-[140px] rounded-full opacity-50 animate-pulse"></div>

          <motion.img
            animate={{
              y: [0, -20, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
            }}
            src={parfait}
            alt="Parfait"
            className="relative z-10 w-full max-w-[650px] drop-shadow-[0_30px_60px_rgba(255,0,128,0.4)]"
          />
        </motion.div>
      </div>
    </section>
  );
}