"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export default function OpeningPage({ setCurrentPage, setMusicPlaying, setShowMusicPlayer }) {
  const [started, setStarted] = useState(false)
  const [typingText, setTypingText] = useState("")
  const fullText = "Hi Giun\nThis is for you"

  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (!started && index < fullText.length) {
      const timeout = setTimeout(() => {
        setTypingText(prev => prev + fullText[index])
        setIndex(index + 1)
      }, 60)
      return () => clearTimeout(timeout)
    }
  }, [index, started])

  const handleStart = () => {
    setStarted(true)
    setMusicPlaying(true)
    setShowMusicPlayer(true)
  }

  const handleLetMeTalk = () => {
    setTimeout(() => {
      setCurrentPage("diary")
    }, 500)
  }

  const [showText1, setShowText1] = useState(false)
  const [showText2, setShowText2] = useState(false)
  const [showTeddy, setShowTeddy] = useState(false)
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (started) {
      const t1 = setTimeout(() => setShowText1(true), 300)
      const t2 = setTimeout(() => setShowText2(true), 2000)
      const t3 = setTimeout(() => setShowTeddy(true), 5000)
      const t4 = setTimeout(() => setShowButton(true), 9000)

      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        clearTimeout(t3)
        clearTimeout(t4)
      }
    }
  }, [started])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center relative">
      {/* 🌙 Floating cute elements */}
      <motion.div
        className="absolute top-20 left-10 text-2xl"
        animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      >
        🌙
      </motion.div>

      <motion.div
        className="absolute top-10 md:top-32 right-8 md:right-16 text-xl"
        animate={{ y: [0, -8, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
      >
        ✨
      </motion.div>

      {/* Nếu chưa nhấn Start */}
      {!started && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-6 text-pink-200 text-xl whitespace-pre-line leading-relaxed"
          >
            {typingText}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            onClick={handleStart}
            className="px-10 py-4 bg-gradient-to-r from-pink-500/30 to-purple-500/30 backdrop-blur-sm border border-pink-300/40 rounded-full text-pink-100 text-xl hover:from-pink-500/40 hover:to-purple-500/40 transition-all duration-500 shadow-xl shadow-pink-500/30"
          >
            Ready?🌷
          </motion.button>
        </>
      )}

      {/* Nếu đã nhấn Start */}
      {started && (
        <>
          <div className="space-y-6 max-w-md mb-6">
            {showText1 && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-pink-200 text-xl leading-relaxed"
              >
                Đứng yênn, hãy nhận lấyy
              </motion.p>
            )}
            {showText2 && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-purple-200 text-xl leading-relaxed"
              >
                Cú bắn nàyy
              </motion.p>
            )}
          </div>

          {/* 🧸 Teddy */}
          {showTeddy && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="mb-8 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-full blur-xl scale-110"></div>
              <img
                src="/gifs/teddy-walking.gif"
                className="w-64 h-64 mx-auto rounded-2xl relative z-10"
                alt="Teddy walking"
              />
              <motion.div
                className="absolute -top-2 -right-2 text-lg"
                animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                💕
              </motion.div>
            </motion.div>
          )}

          {/* 💗 Nút Let me talk trong suốt */}
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={handleLetMeTalk}
              className="mt-12 px-10 py-4 bg-transparent border-none text-pink-200 text-7xl hover:scale-110 transition-all duration-500 font-semibold"
            >
              ❤️
            </motion.button>
          )}
        </>
      )}
    </div>
  )
}
