"use client"

import { motion } from "framer-motion"
import { useState } from "react"

export default function LetterPage({ setCurrentPage }) {
  const handleContinue = () => {
    setCurrentPage("hug")
  }

  // Nội dung thư
  const text = `G là một người bạn rất tốt –người bạn mà Chi còn từng nghĩ mình sẽ không thể có được nữa. Ở bên G, Chi luôn cảm thấy bình yên và thoải mái. G có thể lắng nghe và thấu hiểu những câu chuyện mà Chi kể; mỗi lần nói chuyện với G, Chi đều cảm thấy an toàn và được sẻ chia. Làm bạn với G, Chi còn có được cảm giác được đồng hành, cùng nhau hỗ trợ và cố gắng. G luôn chăm chỉ tiến về phía trước, và điều đó trở thành một nguồn cảm hứng,nguồn năng lượng tích cực giúp Chi cũng muốn nỗ lực hơn. Nên nếu có lúc nào đó G thấy buồn hay nghi ngờ bản thân, hãy nhớ rằng: với Chi, được làm bạn của G là một điều may mắn. 
 🍀`

  // Khi 3 ảnh load xong
  const [loadedCount, setLoadedCount] = useState(0)
  const allImagesLoaded = loadedCount >= 3

  const handleImageLoad = () => setLoadedCount((prev) => prev + 1)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: allImagesLoaded ? 1 : 0.4, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-2xl text-center space-y-8"
      >
        {/* Tiêu đề */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl text-pink-300 mb-8 mt-10 md:mt-0"
        >
          Thank you for being with me🫶
        </motion.h2>

        {/* Ảnh trang trí */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotate: -8 + Math.random() * 16, y: 30 }}
              animate={{ opacity: 1, rotate: -3 + Math.random() * 6, y: 0 }}
              transition={{
                duration: 0.8,
                delay: i * 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="relative group cursor-pointer mx-auto"
              whileHover={{
                y: -2,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Khung ảnh polaroid */}
              <div className="bg-white p-3 rounded-2xl shadow-lg transform transition-all duration-300 group-hover:shadow-pink-200/40 max-w-[200px]">
                <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                  <img
                    src={`/images/${i}.jpg`}
                    alt={`Beautiful memory ${i}`}
                    onLoad={handleImageLoad}
                    className="w-full h-36 object-cover"
                  />
                  <div className="absolute top-1 right-1">
                    <span className="text-xs">
                      {i === 1 ? "💕" : i === 2 ? "✨" : "🌸"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 px-2 py-2 bg-white">
                  <div className="flex justify-center space-x-1">
                    <div className="w-8 h-0.5 bg-pink-200 rounded-full"></div>
                    <div className="w-6 h-0.5 bg-purple-200 rounded-full"></div>
                    <div className="w-10 h-0.5 bg-pink-200 rounded-full"></div>
                  </div>
                  <div className="flex justify-center space-x-1 mt-1">
                    <div className="w-12 h-0.5 bg-purple-200 rounded-full"></div>
                    <div className="w-4 h-0.5 bg-pink-200 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Băng dính dễ thương */}
              <div
                className={`absolute -top-2 left-1/2 transform -translate-x-1/2 w-12 h-6 rounded-md shadow-sm opacity-90 ${
                  i === 1
                    ? "bg-gradient-to-r from-yellow-200 to-yellow-300 border border-yellow-400/30"
                    : i === 2
                    ? "bg-gradient-to-r from-green-200 to-green-300 border border-green-400/30"
                    : "bg-gradient-to-r from-blue-200 to-blue-300 border border-blue-400/30"
                }`}
              ></div>

              {/* Hiệu ứng bay bay */}
              <motion.div
                className="absolute -top-1 -right-2 text-sm"
                animate={{
                  y: [0, -3, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.5,
                }}
              >
                {i === 1 ? "🎀" : i === 2 ? "💫" : "🦋"}
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-2 text-sm"
                animate={{
                  y: [0, -2, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.3,
                }}
              >
                {i === 1 ? "🌺" : i === 2 ? "🍃" : "💖"}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Khung thư (bỏ gõ chữ, hiển thị luôn) */}
        <motion.div
          initial={{ rotateY: -90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 backdrop-blur-sm border border-pink-300/30 rounded-xl p-8 max-w-xl mx-auto shadow-2xl shadow-pink-500/10"
          style={{ perspective: "1000px" }}
        >
          <motion.p className="text-lg text-pink-100 leading-relaxed whitespace-pre-line text-center">
            {text}
          </motion.p>
        </motion.div>

        {/* Nút chuyển trang */}
        <motion.button
          onClick={handleContinue}
          className="mt-10 mb-10 md:mb-0 px-10 py-4 bg-gradient-to-r from-pink-500/25 to-purple-500/25 backdrop-blur-sm border border-pink-300/40 rounded-full text-pink-200 text-lg hover:from-pink-500/35 hover:to-purple-500/35 transition-all duration-300 shadow-lg shadow-pink-500/20"
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 25px rgba(236, 72, 153, 0.3)",
            y: -1,
          }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          So, listen!!💫...
        </motion.button>
      </motion.div>
    </div>
  )
}
