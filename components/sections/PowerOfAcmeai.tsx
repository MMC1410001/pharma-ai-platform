"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const powerFeatures = [
  "Deep Domain Expertise",
  "24x7 AI Copilot Support",
  "Infinite Scale",
  "Actionable Decision Intelligence"
]

export default function PowerOfAcmeai() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  
  return (
    // <section className="py-24 md:py-32 gradient-bg text-white" ref={ref}>
    //   <div className="container mx-auto px-4 md:px-6 relative">
    //     <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        
    //     <div className="max-w-4xl mx-auto text-center relative z-10">
    //       <div className={cn(
    //         "transition-all duration-700 delay-100",
    //         isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //       )}>
    //         <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 md:mb-16">
    //           Unlock the power of Acmeai
    //         </h2>
    //       </div>
          
    //       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
    //         {powerFeatures.map((feature, index) => (
    //           <div 
    //             key={index}
    //             className={cn(
    //               "transition-all duration-700",
    //               isInView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95",
    //               // Staggered delay
    //               isInView && `delay-[${200 + (index * 150)}ms]`
    //             )}
    //           >
    //             <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 md:p-8 h-full transform transition-transform hover:scale-105">
    //               <h3 className="text-2xl md:text-3xl font-semibold">{feature}</h3>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
          
    //       <div className={cn(
    //         "mt-12 transition-all duration-700 delay-[800ms]",
    //         isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //       )}>
    //         <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 group">
    //           Get Started 
    //           <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
    //         </Button>
    //       </div>
    //     </div>
    //   </div>
    // </section>
    <section className="py-15 sm:py-10 md:py-15 gradient-bg text-white" ref={ref}>
  <div className="container mx-auto px-4 sm:px-6 relative">
    <div className="absolute inset-0 bg-grid-pattern opacity-10" />

    <div className="max-w-4xl mx-auto text-center relative z-10">
      {/* Heading */}
      <div className={cn(
        "transition-all duration-700 delay-100",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-10 sm:mb-12 md:mb-16">
          Unlock the power of Acmeai
        </h2>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
        {powerFeatures.map((feature, index) => (
          <div
            key={index}
            className={cn(
              "transition-all duration-700 ease-out",
              isInView ? `opacity-100 translate-y-0 scale-100 delay-[${index * 150 + 200}ms]` : "opacity-0 translate-y-12 scale-95"
            )}
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 sm:p-6 md:p-8 h-full transform transition-transform hover:scale-[1.03]">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold">{feature}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action Button */}
      <div className={cn(
        "mt-10 sm:mt-12 transition-all duration-700 delay-[800ms]",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}>
        <Button
          size="lg"
          variant="outline"
          className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 group"
        >
          Get Started
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  </div>
</section>

  )
}