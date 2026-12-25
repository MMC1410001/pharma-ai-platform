"use client"

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

// These are placeholder data - in a real application, these would be actual client logos
const clientLogos = [
  { src: "/icons/Cipla_logo.png", alt: "Pharmaceuticals" },
  // { src: "/icons/cropped_F.png", alt: "Consulting" },
  { src: "/icons/Loreal_Logo.png", alt: "Financial Services" },
  // { src: "/icons/Marico_Logo.png", alt: "Manufacturing" },
  { src: "/icons/ACMEPHARMA.NS_BIG.png", alt: "Technology" },
  { src: "/icons/zydus_life_logo.jpg", alt: "Technology" },
]

export default function ClientLogos() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div 
      className={cn(
        "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 items-center",
        "transition-opacity duration-1000",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      {clientLogos.map((client, index) => (
        // <div 
        //   key={index} 
        //   className={cn(
        //     "flex justify-center items-center h-16 rounded-md px-6 bg-transparent backdrop-blur-sm shadow-sm",
        //     "border border-border hover:border-primary/20 transition-colors",
        //     "transition-all duration-500",
        //     isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
        //     // Add staggered delays to each logo appearance
        //     isVisible && `delay-[${index * 100}ms]`
        //   )}
        // >
        //   {/* <span className="font-semibold text-muted-foreground">{client.name}</span> */}
        //    <Image
        //   key={index}
        //   src={client.src}
        //   alt={client.alt}
        //   width={50}
        //   height={50}
        //   />
        // </div>
        <div
  key={index}
  className={cn(
    "flex justify-center items-center h-16 rounded-md px-6",
    "bg-white/60 dark:bg-gray-200 backdrop-blur-sm shadow-sm",
    "border border-border hover:border-primary/20 transition-colors",
    "transition-all duration-500",
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
    isVisible && `delay-[${index * 100}ms]`
  )}
>
  <Image
    src={client.src}
    alt={client.alt}
    width={50}
    height={50}
  />
</div>

      ))}
    </div>
  )
}