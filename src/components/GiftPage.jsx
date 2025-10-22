"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

export default function GiftPage() {
  const [giftOpened, setGiftOpened] = useState(false)
  const [showSurprise, setShowSurprise] = useState(false)

  const openGift = () => {
    setGiftOpened(true)
    setTimeout(() => setShowSurprise(true), 1200)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
      {/* 🎁 Floating cute icons */}
      <motion.div
        className="absolute top-40 md:top-20 left-8 text-2xl"
        animate={{ y: [0, -10, 0], rotate: [0, 20, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        🎁
      </motion.div>

      <motion.div
        className="absolute md:top-32 right-10 text-xl"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
      >
        ✨
      </motion.div>

      {/* 💝 Heading */}
      <div className="mb-16 text-center">
        {/* Dòng 1: Happy birthday!!! */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl text-pink-300"
        >
          Happy birthday!!! 🎂
        </motion.h2>

        {/* Dòng 2: My small gift for you */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-2xl text-pink-200 mt-4"
        >
          My small gift for you 💝
        </motion.p>
      </div>

      {/* 🎁 Gift box animation */}
      <AnimatePresence mode="wait">
        {!giftOpened ? (
          <motion.div
            key="gift-box"
            exit={{ scale: 0, opacity: 0, y: -50 }}
            transition={{ duration: 1 }}
            className="cursor-pointer group relative"
            onClick={openGift}
          >
            {/* Glow */}
            <div className="absolute inset-0 w-56 h-56 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-xl scale-110 group-hover:scale-125 transition-transform duration-300"></div>

            <motion.img
              src="/gifs/gift.gif"
              alt="Gift box"
              className="w-56 h-56 mx-auto relative z-10 drop-shadow-2xl"
              animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.p
              animate={{
                y: [0, -3, 0],
                textShadow: [
                  "0 0 10px rgba(236, 72, 153, 0.5)",
                  "0 0 20px rgba(236, 72, 153, 0.8)",
                  "0 0 10px rgba(236, 72, 153, 0.5)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="text-pink-200 mt-6 text-xl relative z-10"
            >
              Click to open! 🎁✨
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="opened-gift"
            initial={{ scale: 0, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="space-y-12"
          >
            {/* 🧸 Teddy + effects */}
            <div className="relative w-full h-full">
              <div className="absolute w-64 h-64 mx-auto inset-0 bg-gradient-to-r from-pink-400/30 to-purple-400/30 rounded-full blur-2xl scale-110"></div>

              <img
                src="/gifs/teddy-giving-flower.gif"
                alt="Teddy giving flower"
                className="w-52 mx-auto relative z-10 drop-shadow-2xl"
              />

              <motion.div
                className="absolute -top-3 -right-3 text-xl"
                animate={{ y: [0, -8, 0], rotate: [0, 15, 0] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              >
                🌸
              </motion.div>

              <motion.div
                className="absolute -bottom-2 -left-2 text-lg"
                animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                💕
              </motion.div>
            </div>

            {/* ✨ Surprise text */}
            <AnimatePresence>
              {showSurprise && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="space-y-8 max-w-lg"
                >
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-2xl text-pink-300 leading-relaxed"
                  >
                    🌹 5 Tấm Thẻ Triệu Hồi Chiii 🌹
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-lg text-purple-200 leading-relaxed"
                  >
                    Dù có bận đến đâu, chỉ cần Giun cần — Chi sẽ xuất hiện 💖
                  </motion.p>
                  {/* ✅ tách hai dòng có khoảng cách rõ ràng */}
                  <motion.div
                    className="flex flex-col items-center space-y-3"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                  >
                    <p className="text-xl text-pink-200 italic">
                      Hiệu lực: Cho đến sinh nhật tiếp theo của G 🎂
                    </p>
                    <p className="text-xl text-pink-200 italic">
                      Nhớ dùng nha 💕✨
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌸 Floating icons after open */}
      {giftOpened && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 800),
                y: (typeof window !== "undefined" ? window.innerHeight : 600) + 50,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                y: -150,
                opacity: [0, 0.8, 0.8, 0],
                scale: [0, 1.5, 1, 0.5],
                rotate: 360,
                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 800),
              }}
              transition={{
                duration: 5,
                delay: Math.random() * 3,
                repeat: Infinity,
                repeatDelay: Math.random() * 6,
              }}
              className="absolute text-2xl z-40"
              style={{ filter: "drop-shadow(0 0 10px rgba(236, 72, 153, 0.6))" }}
            >
              {["💖", "🌸", "💕", "🌺", "💝", "🌹", "✨"][Math.floor(Math.random() * 7)]}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
