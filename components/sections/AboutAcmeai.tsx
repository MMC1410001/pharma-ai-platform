"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const timelineItems = [
  {
    year: "2017",
    title: "Inception",
    description: "We began with a bold vision of digital transformation that solves real-world business challenges."
  },
  {
    year: "2022",
    title: "Data Science & Analytics",
    description: "Expanded our capabilities in data strategy and analytics to deliver actionable business insights."
  },
  {
    year: "2023",
    title: "AI Foundation & Data Governance",
    description: "Established the core infrastructure, tools, data governance principles and talent needed to operationalize AI."
  },
  {
    year: "2024",
    title: "Generative AI Use Cases",
    description: "Launched Gen AI solutions across use cases like conversational AI and document automation."
  },
  {
    year: "2025",
    title: "Agentic AI for Pharma",
    description: "Focused on pharma-specific Agentic AI solutions to automate workflows, unlock insights, and transform decision-making."
  }
]

export default function AboutAcmeai() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
   <section id="about" className="section-padding bg-background" ref={ref}>
  <div className="container mx-auto px-4 sm:px-6">
    <div className="text-center mb-8 sm:mb-12">
<Badge
  variant="outline"
  className="mb-4 text-base sm:text-lg px-4 py-2 bg-transparent dark:bg-gray-900 dark:border-gray-700"
>
  Our Story
</Badge>

    </div>

    <div className="w-full flex justify-center">
      <div className="w-full max-w-screen-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 items-start">
          {/* Left: About content */}
          <div>
            <div className={cn(
              "mb-8 transition-all duration-700 delay-100",
              isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
                Building the Next Standard for Enterprise AI
              </h2>
              <div className="space-y-4 text-base sm:text-lg text-muted-foreground">
                <p className="indent-6 sm:indent-8">
                  At <strong>Acmeai</strong>, we are reimagining the future of pharmaceutical engagement with domain-specific AI solutions for the Life Sciences sector.
                </p>
                <p className="indent-6 sm:indent-8">
                  Our Agentic AI platform empowers pharma GTM teams with intelligent, voice-enabled agents that streamline HCP interactions, enhance medical rep productivity, and drive data-backed decision-making — all while ensuring compliance and scientific accuracy.
                </p>
                <p className="indent-6 sm:indent-8">
                  With deep roots in AI innovation and proven success across FMCG and FinTech, we’ve now turned our focus to solving high-impact challenges in pharma.
                </p>
                <p className="indent-6 sm:indent-8">
                  Our vision is to transform how pharma companies engage HCPs, patients, and internal teams — making every interaction smarter, faster, and more impactful.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Timeline */}
          <div className={cn(
            "transition-all duration-1000 delay-400",
            isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          )}>
            <div className="relative pl-4 sm:pl-6 border-l border-border">
              {timelineItems.map((item, index) => (
                <div
                  key={index}
                  className={cn(
                    "mb-8 last:mb-0 relative transition-all duration-700",
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12",
                    isInView && `delay-[${500 + (index * 150)}ms]`
                  )}
                >
                  <div className="absolute -left-[28px] sm:-left-[32px] h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-background" />
                  </div>

                  <div>
                    <Badge variant="secondary" className="mb-2">{item.year}</Badge>
                    <h4 className="text-base sm:text-lg font-medium mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm sm:text-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>

  )
}