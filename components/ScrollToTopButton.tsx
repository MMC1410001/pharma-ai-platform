'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset
      const triggerHeight = window.innerHeight // 100vh
      setIsVisible(scrollY > triggerHeight)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!isVisible) return null

  return (
    <button
      onClick={scrollToTop} // lg:hidden
      className="fixed bottom-10 right-5  bg-gray-800 text-white p-3 rounded-full shadow-lg z-50 dark:invert"
      aria-label="Scroll to Top"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
