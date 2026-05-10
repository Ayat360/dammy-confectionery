import { motion } from "framer-motion";

const products = [
  {
    name: "Berry Blast",
    price: "₦4,500",
    emoji: "🍓",
    desc: "Creamy strawberry parfait with crunchy toppings.",
  },

  {
    name: "Chocolate Crunch",
    price: "₦5,000",
    emoji: "🍫",
    desc: "Rich chocolate layers with premium cream.",
  },

  {
    name: "Tropical Mix",
    price: "₦4,800",
    emoji: "🥝",
    desc: "Fresh kiwi, grapes and creamy yogurt delight.",
  },
];

export default function Menu() {
  return (
    <section
  id="menu"
  className="relative py-32 px-6 md:px-20 overflow-hidden">

      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-300 blur-[140px] opacity-30 rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-400 blur-[140px] opacity-30 rounded-full"></div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <p className="text-pink-500 font-bold text-xl">
          Our Premium Collection
        </p>

        <h1 className="text-5xl md:text-7xl font-black text-[#381010] mt-4">
          Dessert Menu
        </h1>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-10 mt-20 relative z-10">

        {products.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            whileHover={{
              y: -20,
              rotate: 2,
            }}
            className="backdrop-blur-xl bg-white/30 border border-white/40 rounded-[40px] p-8 shadow-2xl overflow-hidden relative"
          >

            <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-300 rounded-full blur-[80px] opacity-50"></div>

            <div className="text-7xl relative z-10">
              {item.emoji}
            </div>

            <h2 className="text-3xl font-black text-pink-700 mt-6 relative z-10">
              {item.name}
            </h2>

            <p className="text-[#5f3d3d] mt-4 leading-relaxed relative z-10">
              {item.desc}
            </p>

            <div className="flex justify-between items-center mt-8 relative z-10">

              <span className="text-2xl font-black text-[#381010]">
                {item.price}
              </span>

              <button className="px-6 py-3 rounded-full bg-pink-600 text-white font-bold hover:scale-110 transition">
                Order
              </button>

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}