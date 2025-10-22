"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"

export default function ApologyPage({ setCurrentPage }) {
  const [currentText, setCurrentText] = useState(0)
  const [showButton, setShowButton] = useState(false) // 👈 trạng thái ẩn/hiện nút

  // 📝 Danh sách các câu hiển thị tuần tự
const texts = [
  "You’re kind, even when things get hard.",
  "You keep going, even when it doesn’t feel fair.",
  "And you listen — in a way that makes me feel safe."
]


  // ⏰ thời gian mỗi câu hiển thị
  const textInterval = 4000
  // ⏰ thời gian chờ sau khi hiện text cuối trước khi hiện nút
  const buttonDelayAfterLastText = 3000 // 👈 chỉnh tại đây

  useEffect(() => {
    // Nếu chưa tới câu cuối thì tiếp tục chạy interval
    if (currentText < texts.length - 1) {
      const interval = setInterval(() => {
        setCurrentText((prev) => prev + 1)
      }, textInterval)
      return () => clearInterval(interval)
    } else {
      // Nếu đã tới câu cuối thì đợi thêm rồi mới hiện nút
      const timeout = setTimeout(() => {
        setShowButton(true)
      }, buttonDelayAfterLastText)
      return () => clearTimeout(timeout)
    }
  }, [currentText])

  const handleContinue = () => {
    setCurrentPage("letter")
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      {/* 🧸 Ảnh teddy */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="mb-8"
      >
        <img
          src="/gifs/notice-me.gif"
          alt="Teddy trying to convincing"
          className="w-56 mx-auto rounded-lg"
        />
      </motion.div>

      {/* ✨ Text cảm xúc */}
      <motion.div
        className="space-y-6 max-w-lg min-h-[80px] flex items-center justify-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.p
          key={currentText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{
            delay: 0.3,
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="text-2xl text-pink-200 leading-relaxed"
        >
          {texts[currentText]}
        </motion.p>
      </motion.div>

      {/* 💜 Nút chuyển trang — chỉ hiện sau khi text cuối load xong và chờ thêm */}
      {showButton && (
        <motion.button
          onClick={handleContinue}
          className="mt-10 px-8 py-4 bg-purple-500/20 border border-purple-300/30 rounded-full text-purple-200 text-lg hover:bg-purple-500/30 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          my secret 💌...
        </motion.button>
      )}
    </div>
  )
}
