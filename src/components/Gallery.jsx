import { motion } from "framer-motion";

const videos = [
  {
    views: "12.6K",
    title: "Healthy snack attack 🍓",
    src: "/videos/snack.mp4",
  },

  {
    views: "20K",
    title: "Sweet & Making of yogurt 😭",
    src: "/videos/yougurt1.mp4",
  },

  {
    views: "171",
    title: "Fresh parfait packaging ✨",
    src: "/videos/parfait.mp4",
  },

  {
    views: "182",
    title: "Second part of making of yogurt 💅",
    src: "/videos/yougurt2.mp4",
  },

  {
    views: "204",
    title: "Perfect in Every Bite 💖",
    src: "/videos/bite.mp4",
  },

  {
    views: "2.1K",
    title: "Dammy Confectionery calling ☎️",
    src: "/videos/dammy.mp4",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative py-32 px-6 md:px-20 overflow-hidden"
    >

      <div className="text-center">
        <p className="text-pink-500 font-bold text-xl">
          Viral Sweet Moments
        </p>

        <h1 className="text-5xl md:text-7xl font-black text-[#381010] mt-4">
          TikTok Gallery
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-20">

        {videos.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 80,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -15,
              scale: 1.03,
            }}
            className="relative rounded-[35px] overflow-hidden h-[500px] bg-gradient-to-b from-pink-200 to-pink-400 shadow-2xl"
          >

            {/* Video */}
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src={item.src}
              autoPlay
              loop
              muted
              playsInline
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* Badge */}
            <div className="absolute top-5 left-5 bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-bold z-10">
              Pinned
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent z-10">

              <p className="text-white text-xl font-bold">
                {item.title}
              </p>

              <div className="flex justify-between items-center mt-4">

                <span className="text-pink-200 font-semibold">
                  ▶ {item.views}
                </span>

                <button className="bg-white text-pink-600 px-4 py-2 rounded-full font-bold hover:scale-105 transition">
                  Watch
                </button>

              </div>

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}