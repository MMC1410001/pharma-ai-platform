"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle } from 'lucide-react'

const brokenModel = [
  "Not built for pharma—needs extensive customization.",
  "Require setup for specialized use cases.",
  "Supports integrations, but needs extra configuration.",
  "Enterprise-grade security; compliance setup needed.",
  "Interfaces are customizable, but not tailored out of the box."
]

const acmeaiModel = [
  "Purpose-built for life sciences with deep industry expertise.",
  "Specialized agents for pharma workflows.",
  "Seamless CRM, ERP, and cloud integration.",
  "Built-in compliance and strong data security.",
  "Contextual chat and voice interfaces tailored for pharma roles."
]

export default function Comparison() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="section-padding bg-muted" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="w-full flex justify-center">
          <div className="w-full max-w-screen-xl">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
              <div className={cn(
                "transition-all duration-700 delay-100",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}>
                {/* <Badge variant="outline" className="mb-4 text-lg px-4 py-2">Transformation</Badge> */}
                <Badge
                  variant="outline"
                  className="mb-4 text-base sm:text-lg px-4 py-2 bg-transparent dark:bg-gray-900 dark:border-gray-700"
                >Transformation</Badge>

                <h2 className="mb-4">The Acmeai Difference</h2>
                <p className="text-lg text-muted-foreground">
                  See how Acmeai transforms traditional enterprise processes into
                  streamlined, intelligent workflows.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-16">
              {/* Left: Broken Model */}


              <div className={cn(
                "transition-all duration-700 delay-200",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}>
                <div className="bg-background rounded-xl p-6 md:p-8 border border-destructive/30 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="shrink-0 h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                      <AlertCircle className="h-6 w-6 text-destructive" />
                    </div>
                    <h3 className="text-xl font-medium">Traditional Model</h3>
                  </div>

                  <ul className="space-y-4">
                    {brokenModel.map((item, index) => (
                      <li
                        key={index}
                        className={cn(
                          "flex items-start gap-3 transition-all duration-500",
                          isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8",
                          // Staggered animation
                          isInView && `delay-[${300 + (index * 100)}ms]`
                        )}
                      >
                        <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={cn(
                    "mt-8 p-4 bg-destructive/5 rounded-lg border border-destructive/20 transition-all duration-700 delay-[800ms]",
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  )}>
                    <p className="text-sm text-muted-foreground">
                      <strong className="font-medium text-destructive">Problem:</strong> Traditional
                      enterprise systems struggle with processing unstructured data and scaling
                      to meet growing demands, leading to inefficiency and delays.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Acmeai Model */}


              <div className={cn(
                "transition-all duration-700 delay-400",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}>
                <div className="bg-background rounded-xl p-6 md:p-8 border border-primary/30 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-medium">Acmeai Model</h3>
                  </div>

                  <ul className="space-y-4">
                    {acmeaiModel.map((item, index) => (
                      <li
                        key={index}
                        className={cn(
                          "flex items-start gap-3 transition-all duration-500",
                          isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8",
                          // Staggered animation
                          isInView && `delay-[${500 + (index * 100)}ms]`
                        )}
                      >
                        <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={cn(
                    "mt-8 p-4 bg-primary/5 rounded-lg border border-primary/20 transition-all duration-700 delay-[800ms]",
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  )}>
                    <p className="text-sm text-muted-foreground">
                      <strong className="font-medium text-primary">Solution:</strong> Acmeai's
                      agentic intelligence platform orchestrates AI agents to handle complex
                      workflows while maintaining security and compliance for regulated industries.
                    </p>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  )
}