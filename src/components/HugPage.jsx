"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { Heart } from "lucide-react"

export default function HugPage({ setCurrentPage }) {
  const [hearts, setHearts] = useState([])
  const [showHearts, setShowHearts] = useState(false)

  // 🕐 Thời gian hiển thị từng phần
  const text1Delay = 0.5
  const text2Delay = 2.5
  const gifDelay = 4.5
  const imagesDelay = 6.0   // ảnh hiện sau gif
  const buttonDelay = 8.0   // nút hiện sau ảnh

  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [showGif, setShowGif] = useState(false)
  const [showImages, setShowImages] = useState(false)
  const [showButton, setShowButton] = useState(false)

  // 🎬 Điều khiển thứ tự hiển thị
  useEffect(() => {
    const timers = [
      setTimeout(() => setShowText1(true), text1Delay * 1000),
      setTimeout(() => setShowText2(true), text2Delay * 1000),
      setTimeout(() => setShowGif(true), gifDelay * 1000),
      setTimeout(() => setShowImages(true), imagesDelay * 1000),
      setTimeout(() => setShowButton(true), buttonDelay * 1000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  // ❤️ Hàm gửi hiệu ứng tim bay
  const sendHug = () => {
    setShowHearts(true)
    const newHearts = []
    const screenWidth = typeof window !== "undefined" ? window.innerWidth : 800
    const screenHeight = typeof window !== "undefined" ? window.innerHeight : 600

    for (let i = 0; i < 25; i++) {
      const x = Math.random() * screenWidth
      newHearts.push({
        id: i,
        x,
        y: screenHeight - (Math.random() * 30),
        delay: Math.random() * 2.5,
        size: 10 + Math.random() * 16,
        color: ["text-pink-400", "text-red-400", "text-purple-400", "text-rose-400", "text-fuchsia-400"][
          Math.floor(Math.random() * 5)
        ],
        rotation: Math.random() * 360,
      })
    }
    setHearts(newHearts)

    setTimeout(() => {
      setCurrentPage("gift")
    }, 4500)
  }

  // 📸 Đếm số ảnh load xong
  const [loadedCount, setLoadedCount] = useState(0)
  const allImagesLoaded = loadedCount >= 6
  const handleImageLoad = () => setLoadedCount((prev) => prev + 1)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">

      {/* Floating emoji */}
      <motion.div
        className="absolute top-16 right-12 text-2xl"
        animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      >
        🤗
      </motion.div>

      {/* 🩷 Text 1 */}
      {showText1 && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl text-pink-200 leading-relaxed"
        >
          Today is your dayy!!!
        </motion.p>
      )}

      {/* 💜 Text 2 */}
      {showText2 && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xl text-purple-200 leading-relaxed mt-4"
        >
          Make sure it’s filled with smiles.💕
        </motion.p>
      )}

      {/* 🧸 GIF */}
      {showGif && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mt-8 mb-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400/25 to-red-400/25 rounded-full blur-2xl scale-110"></div>
          <img
            src="/gifs/teddy-hug.gif"
            alt="Teddy with open arms"
            className="mx-auto rounded-2xl relative z-10"
          />
          <motion.div
            className="absolute -top-10 -left-10 text-xl"
            animate={{ scale: [1, 1.3, 1], rotate: [0, 20, 0] }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          >
            💖
          </motion.div>
        </motion.div>
      )}

      {/* 🌸 Bộ ảnh Polaroid — hiện sau GIF */}
      {showImages && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: allImagesLoaded ? 1 : 0.5, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-8 mt-2"
        >
          {[1, 2, 3, 4, 5, 6].map((i) => (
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
                    src={`/images/i/${i}.jpg`}
                    alt={`Memory ${i}`}
                    onLoad={handleImageLoad}
                    className="w-full h-36 object-cover"
                  />
                  <div className="absolute top-1 right-1">
                    <span className="text-xs">
                      {["💕", "✨", "🌸", "🩷", "🌷", "💫"][i - 1]}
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
                  i % 3 === 1
                    ? "bg-gradient-to-r from-yellow-200 to-yellow-300 border border-yellow-400/30"
                    : i % 3 === 2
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
                {["🎀", "💫", "🦋", "🌼", "🌙", "🌈"][i - 1]}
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
                {["🌺", "🍃", "💖", "🌻", "🍀", "💐"][i - 1]}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 🌟 Nút chuyển — hiện sau khi ảnh xong */}
      {showButton && (
        <motion.button
          onClick={sendHug}
          className="mt-6 px-10 py-4 bg-gradient-to-r from-pink-500/30 to-red-500/30 backdrop-blur-sm border border-pink-300/40 rounded-full text-pink-200 text-xl hover:from-pink-500/40 hover:to-red-500/40 transition-all duration-500 shadow-xl shadow-pink-500/30 flex gap-4 relative overflow-hidden"
          whileHover={{
            scale: 1.02,
            boxShadow: "0 0 35px rgba(236, 72, 153, 0.4)",
            y: -2,
          }}
          whileTap={{ scale: 0.98 }}
          disabled={showHearts}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatDelay: 4 }}
          />
          <Heart size={24} className="text-pink-200 relative z-10" />
          <span className="relative z-10">the last one...🌸</span>
        </motion.button>
      )}

      {/* ❤️ Tim bay */}
      <AnimatePresence>
        <div className="fixed inset-0 z-40 pointer-events-none w-full h-full">
          {showHearts &&
            hearts.map((heart) => (
              <motion.div
                key={heart.id}
                initial={{ x: heart.x, y: heart.y, opacity: 0, scale: 0, rotate: heart.rotation }}
                animate={{
                  y: -200,
                  x: heart.x,
                  opacity: [0, 1, 1, 0.8, 0],
                  scale: [0, 1.4, 1.2, 0.9, 0.4],
                  rotate: heart.rotation + 720,
                }}
                transition={{ duration: 4, delay: heart.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute pointer-events-none"
              >
                <Heart
                  className={`${heart.color} fill-current drop-shadow-lg`}
                  size={heart.size}
                  style={{ filter: "drop-shadow(0 0 8px rgba(236, 72, 153, 0.6))" }}
                />
              </motion.div>
            ))}
        </div>
      </AnimatePresence>
    </div>
  )
}
