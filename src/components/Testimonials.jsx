import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sophia",
    text: "The parfait was so creamy and beautiful 😭 literally addicted.",
  },

  {
    name: "Amanda",
    text: "Packaging? 10/10. Taste? Dangerous 😮‍💨",
  },

  {
    name: "Jessica",
    text: "This feels like luxury dessert content from TikTok.",
  },

  {
    name: "Mimi",
    text: "Best healthy snack brand I've tried this year 💖",
  },
];

export default function Testimonials() {
  return (
    <section
  id="reviews"
  className="relative py-32 overflow-hidden">

      <div className="text-center px-6">
        <p className="text-pink-500 font-bold text-xl">
          Sweet Reviews
        </p>

        <h1 className="text-5xl md:text-7xl font-black text-[#381010] mt-4">
          What Customers Say
        </h1>
      </div>

      <div className="mt-20 flex gap-8 w-max animate-scroll px-6">

        {[...testimonials, ...testimonials].map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
            }}
            className="w-[350px] md:w-[450px] backdrop-blur-xl bg-white/30 border border-white/40 rounded-[35px] p-10 shadow-2xl"
          >

            <div className="text-5xl mb-6">
              💖
            </div>

            <p className="text-xl text-[#5f3d3d] leading-relaxed">
              “{item.text}”
            </p>

            <h3 className="mt-8 text-2xl font-black text-pink-700">
              {item.name}
            </h3>

          </motion.div>
        ))}

      </div>
    </section>
  );
}