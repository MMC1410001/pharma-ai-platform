"use client"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import ClientLogos from '@/components/ui/client-logos'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    //    <section className="relative min-h-screen flex items-center justify-center hero-gradient">
    //   {/* Background image with blend and low opacity */}
    //   <div 
    //     className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
    //     style={{ 
    //       backgroundImage: "url('https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg')",
    //       backgroundBlendMode: 'overlay' 
    //     }} 
    //   />

    //   {/* Main container */}
    //   <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 relative z-10">
    //     <div className="max-w-5xl mx-auto text-center">

    //       {/* Animated intro block */}
    //       <div 
    //         className={cn(
    //           "transition-all duration-1000 transform", 
    //           isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //         )}
    //       >
    //         <h1 className="mb-6 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
    //           <span className="hidden sm:inline">AI-Powered Field Insights for Pharma GTM Teams</span>
    //         </h1>

    //         <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto">
    //           Empower your GTM team to build stronger relationships with the HCP, provide enhanced support to your field force, and accelerate brand growth.
    //         </p>

    //         {/* CTA buttons */}
    //         <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 sm:mb-16">
    //           <Button size="lg" className="group">
    //             <Link 
    //               href="https://api.example.com/"
    //               target="_blank"
    //               rel="noopener noreferrer"
    //               className="flex items-center"
    //             >
    //               Learn More 
    //               <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
    //             </Link>
    //           </Button>

    //           <Button size="lg" variant="outline" asChild>
    //             <Link href="/contact">Book A Demo</Link>
    //           </Button>
    //         </div>
    //       </div>

    //       {/* Logos section */}
    //       <div 
    //         className={cn(
    //           "transition-all duration-1000 delay-300 transform",
    //           isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //         )}
    //       >
    //         <div className="text-center mb-6">
    //           <p className="text-muted-foreground text-sm sm:text-base uppercase font-medium tracking-wider">
    //             Trusted by leading enterprises
    //           </p>
    //         </div>

    //         <ClientLogos />
    //       </div>
    //     </div>
    //   </div>

    //   {/* Bottom fade overlay */}
    //   <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    // </section>

    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg')",
          backgroundBlendMode: 'overlay'
        }}
      /> */}

    {/* <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat dark:invert"
        style={{
          backgroundImage: "url('/hero1.svg')",
          backgroundBlendMode: 'overlay'
        }}
      /> */}

      <div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat dark:hidden"
  style={{ backgroundImage: `url("/hero1.svg")` }}
/>
<div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden dark:block"
  style={{ backgroundImage: `url("/heroDark1.svg")` }}
/>


      {/* Main content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 relative z-10">
        <div className="max-w-5xl mx-auto text-center">

          {/* Animated heading + description */}
          <div
            className={cn(
              "transition-all duration-1000 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <h1 className="mb-6 mt-12 sm:mt-16 md:mt-20 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              AI-Powered Field Insights for Pharma GTM Teams
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto">
              Empower your GTM team to build stronger relationships with the HCP, provide enhanced support to your field force, and accelerate brand growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center mb-12 sm:mb-16">
  <Button size="lg" asChild className="group w-full sm:w-auto">
    <Link
      href="https://api.example.com/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Learn More
      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
    </Link>
  </Button>

  <Button
    size="lg"
    variant="outline"
    asChild
    className="bg-white text-black hover:bg-white/90 dark:bg-gray-200 dark:text-black dark:hover:bg-white/90 w-full sm:w-auto"
  >
    <Link href="/contact">Book A Demo</Link>
  </Button>
</div>

          </div>

          {/* Logos block */}
          <div
            className={cn(
              "transition-all duration-1000 delay-300 transform",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <div className="text-center mb-6">
              <p className="text-muted-foreground text-sm sm:text-base uppercase font-medium tracking-wider">
                Trusted by leading enterprises
              </p>
            </div>
            <ClientLogos />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
    </section>

  )
}