"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"
import { Play } from "lucide-react"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
} from "@/components/ui/dialog"
import Image from 'next/image'

export default function Introduction() {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const videoInView = useInView(videoRef, {
    once: false,
    amount: 0.5,
    margin: "-100px 0px -100px 0px"
  })

  return (
    // <section id="platform" className="section-padding bg-background" ref={ref}>
    //   <div className="container mx-auto px-4 w-full max-w-screen-xl md:px-6">
    //     <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
    //       <h2 className={cn(
    //         "mb-4 transition-all duration-700 delay-100",
    //         isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //       )}>
    //         Powerful AI that works <span className="gradient-text">for your enterprise</span>
    //       </h2>
    //       <p className={cn(
    //         "text-lg text-muted-foreground transition-all duration-700 delay-200",
    //         isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //       )}>
    //         Connecting diverse data and workflows into real-time, actionable intelligence—driving impact from the front lines to the C-suite.
    //       </p>
    //     </div>

    //     <div
    //       ref={videoRef}
    //       className={cn(
    //         "relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl",
    //         "transition-all duration-1000 ease-in-out transform",
    //         videoInView ? "scale-110" : "scale-100"
    //       )}
    //     >
    //       <div className="aspect-video relative bg-gradient-to-br from-primary/10 to-secondary/10">
    //         {/* GIF as background */}
    //         <Image
    //           src="https://api.example.com/sessions/thumbnails/66b6dcc9efe3432fa9fdd78e2b7def11-eebb89db4edfc2ba-full-play.gif"
    //           alt="Video preview"
    //           fill
    //           className="object-cover"
    //           priority
    //         />

    //         {/* Play Button + Dialog */}
    //         <div className="absolute inset-0 flex items-center justify-center z-10">
    //           <Dialog>
    //             <DialogTrigger asChild>
    //               <button className="relative group cursor-pointer">
    //                 <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center animate-pulse z-10 relative">
    //                   <Play className="h-10 w-10 text-white" />
    //                 </div>
    //                 <div className="absolute inset-0 rounded-full bg-primary/50 animate-ping group-hover:animate-none"></div>
    //               </button>
    //             </DialogTrigger>
    //             <DialogContent className="max-w-4xl w-full aspect-video p-0 overflow-hidden">
    //               <iframe
    //                 src="https://api.example.com/embed/66b6dcc9efe3432fa9fdd78e2b7def11?sid=1b9e4aa6-70f0-451f-ae6e-d14c2dc4dafb"
    //                 frameBorder="0"
    //                 allowFullScreen
    //                 className="w-full h-full"
    //               ></iframe>
    //             </DialogContent>
    //           </Dialog>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section id="platform" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto w-full max-w-screen-xl px-4 sm:px-6 md:px-8">
        <div className="text-center max-w-xl sm:max-w-2xl md:max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <h2 className={cn(
            "text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 transition-all duration-700 delay-100",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            Powerful AI that works <span className="gradient-text">for your enterprise</span>
          </h2>
          <p className={cn(
            "text-base sm:text-lg text-muted-foreground transition-all duration-700 delay-200",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            Connecting diverse data and workflows into real-time, actionable intelligence—
            driving impact from the front lines to the C-suite.
          </p>
        </div>

        <div
          ref={videoRef}
          className={cn(
            "relative mx-auto rounded-2xl overflow-hidden shadow-2xl max-w-full sm:max-w-3xl md:max-w-4xl lg:max-w-5xl",
            "transition-all duration-1000 ease-in-out transform",
            videoInView ? "scale-110" : "scale-100"
          )}
        >
          {/* <div className="aspect-video relative bg-gradient-to-br from-primary/10 to-secondary/10">
             GIF as background 
            <Image
              src="https://api.example.com/sessions/thumbnails/66b6dcc9efe3432fa9fdd78e2b7def11-eebb89db4edfc2ba-full-play.gif"
              alt="Video preview"
              fill
              className="object-cover"
              priority
              unoptimized
            />

             Play Button + Dialog 
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <Dialog>
                <DialogTrigger asChild>
                  <button className="relative group cursor-pointer">
                    <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-primary/90 flex items-center justify-center animate-pulse z-10 relative">
                      <Play className="h-8 sm:h-10 w-8 sm:w-10 text-white" />
                    </div>
                    <div className="absolute inset-0 rounded-full bg-primary/50 animate-ping group-hover:animate-none"></div>
                  </button>
                </DialogTrigger>
                <DialogContent className="w-full max-w-[90vw] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl aspect-video p-0 overflow-hidden">
                  <iframe
                    src="https://api.example.com/embed/66b6dcc9efe3432fa9fdd78e2b7def11?sid=1b9e4aa6-70f0-451f-ae6e-d14c2dc4dafb"
                    frameBorder="0"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </DialogContent>
              </Dialog>
            </div>
          </div> */}
          <div className="aspect-video relative bg-gradient-to-br from-primary/10 to-secondary/10">
  {/* YouTube thumbnail as background */}
  <Image
    src="https://img.youtube.com/vi/WpG8b2HAu8s/maxresdefault.jpg"
    alt="YouTube preview"
    fill
    className="object-cover"
    priority
    unoptimized
  />

  {/* Play Button + Dialog */}
  <div className="absolute inset-0 flex items-center justify-center z-10">
    <Dialog>
      <DialogTrigger asChild>
        <button className="relative group cursor-pointer">
          <div className="w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-primary/90 flex items-center justify-center animate-pulse z-10 relative">
            <Play className="h-8 sm:h-10 w-8 sm:w-10 text-white" />
          </div>
          <div className="absolute inset-0 rounded-full bg-primary/50 animate-ping group-hover:animate-none"></div>
        </button>
      </DialogTrigger>
      <DialogContent className="w-full max-w-[90vw] sm:max-w-2xl md:max-w-3xl lg:max-w-4xl aspect-video p-0 overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/WpG8b2HAu8s"
          frameBorder="0"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </DialogContent>
    </Dialog>
  </div>
</div>

        </div>
      </div>
    </section>

  )
}
