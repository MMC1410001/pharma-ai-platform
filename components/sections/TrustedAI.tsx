"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import {
  Shield, Lock, Eye, Users, Server, CheckCircle,
  BrainCircuit,
  Link,
  LockKeyhole,
  ShieldCheck
} from 'lucide-react'

const securityFeatures = [
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance",
    description: "Acmeai automates compliance workflows and keeps processes audit-ready across regulatory standards."
  },
  {
    icon: LockKeyhole,
    title: "System Guardrails",
    description: "Ensures safe, reliable AI through logging, expert reviews, and strict quality checks."
  },
  {
    icon: Link,
    title: "Seamless Integration",
    description: "Easily connects with SAP, Salesforce, and clinical tools to streamline workflows."
  },
  {
    icon: BrainCircuit,
    title: "Life Sciences Domain Understanding",
    description: "Tailored for life sciences with deep domain knowledge and support for regional languages."
  },
  {
    icon: Shield,
    title: "Data Security & Governance",
    description: "Acmeai provides end-to-end data security, privacy, and traceability across all systems."
  }
];

export default function TrustedAI() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    //     <section className="section-padding bg-muted py-15 sm:py-10 md:py-15" ref={ref}>
    //       <div className="container mx-auto px-4 md:px-6">
    //         <div className="text-center mb-12">
    //                  <Badge variant="outline" className="mb-4 text-center text-lg px-4 py-2">Enterprise Foundation</Badge>
    //                </div>
    //                <div className="w-full flex justify-center px-4">
    //         <div className="w-full max-w-screen-xl grid md:grid-cols-2 gap-12 md:gap-16 items-center">
    //           {/* Left side: Security features */}
    //           <div>
    //             <div className={cn(
    //               "mb-6 transition-all duration-700 delay-100",
    //               isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //             )}>
    //               <h2 className="mb-4">Secure, Responsible & Compliant AI</h2>
    //               <p className="text-lg text-muted-foreground">
    //                 Acmeai brings secure, compliant, and integrated AI solutions to the pharmaceutical industry built for life sciences, aligned with regulations, and designed for real-world workflows.
    //               </p>
    //             </div>

    //             <div className="space-y-6">
    //               {securityFeatures.map((feature, index) => (
    //                 <div 
    //                   key={index}
    //                   className={cn(
    //                     "flex gap-4 transition-all duration-700",
    //                     isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
    //                     // Staggered animation delay
    //                     isInView && `delay-[${200 + (index * 100)}ms]`
    //                   )}
    //                 >
    //                   <div className="shrink-0 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
    //                     <feature.icon className="h-6 w-6 text-primary" />
    //                   </div>
    //                   <div>
    //                     <h3 className="text-lg font-medium mb-1">{feature.title}</h3>
    //                     <p className="text-muted-foreground">{feature.description}</p>
    //                   </div>
    //                 </div>
    //               ))}
    //             </div>

    //             {/* <div className={cn(
    //               "mt-8 flex items-center gap-2 transition-all duration-700 delay-[600ms]",
    //               isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    //             )}>
    //               <CheckCircle className="h-5 w-5 text-primary" />
    //               <span className="text-sm font-medium">ISO 27001 Certified</span>
    //               <span className="mx-2 text-muted-foreground">•</span>
    //               <CheckCircle className="h-5 w-5 text-primary" />
    //               <span className="text-sm font-medium">GDPR Compliant</span>
    //             </div> */}
    //           </div>

    //           {/* Right side: Illustration */}
    //           <div className={cn(
    //             "transition-all duration-1000 delay-300",
    //             isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
    //           )}>
    //             <div className="relative rounded-xl overflow-hidden aspect-square md:aspect-[4/3]">
    //               <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-tertiary opacity-10" />

    //               <div className="absolute inset-0 flex items-center justify-center p-8">
    //                 <div className="w-full h-full relative">
    //                   {/* Stylized secure AI pipeline visualization */}
    //                   <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full border-4 border-primary/30 animate-pulse" />

    //                   <div className="absolute inset-0 flex items-center justify-center">
    //                     <div className="w-3/4 h-3/4 rounded-xl bg-background/80 backdrop-blur-sm shadow-xl p-6 flex flex-col">
    //                       <div className="flex items-center justify-between mb-4">
    //                         <div className="flex items-center gap-2">
    //                           <Lock className="h-5 w-5 text-primary" />
    //                           <span className="font-medium">Enterprise Foundation</span>
    //                         </div>
    //                         <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
    //                           Protected
    //                         </Badge>
    //                       </div>

    //                       {/* <div className="flex-1 grid grid-cols-3 gap-2">
    //                         {Array.from({ length: 9 }).map((_, i) => (
    //                           <div 
    //                             key={i} 
    //                             className={`rounded bg-primary/5 border border-primary/10 ${
    //                               i % 3 === 1 ? 'col-span-2' : 'col-span-1'
    //                             }`}
    //                           />
    //                         ))}
    //                       </div> */}

    //                       <div className="flex-1 grid grid-cols-1 gap-2">
    //   {[
    //     "Ensures safe, reliable & compliant AI",
    //     "End-to-end data privacy & security",
    //     "Life Sciences domain expertise",
    //   ].map((text, i) => (
    //     <div
    //       key={i}
    //       className={`rounded bg-primary/5 border border-primary/10 text-sm text-muted-foreground p-4 ${
    //         i % 3 === 1 ? 'col-span-2' : 'col-span-1'
    //       }`}
    //     >
    //       {text}
    //     </div>
    //   ))}
    // </div>


    //                       <div className="mt-4 grid grid-cols-5 gap-2">
    //                         {Array.from({ length: 5 }).map((_, i) => (
    //                           <div 
    //                             key={i}
    //                             className="h-1 rounded-full bg-gradient-to-r from-primary to-secondary opacity-70"
    //                           />
    //                         ))}
    //                       </div>
    //                     </div>
    //                   </div>
    //                 </div>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    // </div>
    //       </div>
    //     </section>
    <section id="enterprise" className="section-padding bg-muted" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6">
        {/* Badge Heading */}
        <div className="text-center mb-10 sm:mb-12">
          {/* <Badge variant="outline" className="mb-4 text-center text-lg px-4 py-2">
        Enterprise Foundation
      </Badge> */}
          <Badge
            variant="outline"
            className="mt-5 text-base sm:text-lg px-4 py-2 bg-transparent dark:bg-gray-900 dark:border-gray-700"
          >Enterprise Foundation</Badge>
        </div>

        {/* Main Grid */}
        <div className="w-full flex justify-center px-4">
          <div className="w-full max-w-screen-xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* Left: Text Features */}
            <div>
              <div className={cn(
                "mb-6 transition-all duration-700 delay-100",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-4">
                  Secure, Responsible & Compliant AI
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">
                  Acmeai brings secure, compliant, and integrated AI solutions to the pharmaceutical industry built for life sciences, aligned with regulations, and designed for real-world workflows.
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-6">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-4 transition-all duration-700 ease-out",
                      isInView ? `opacity-100 translate-y-0 delay-[${200 + index * 100}ms]` : "opacity-0 translate-y-8"
                    )}
                  >
                    <div className="shrink-0 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Illustration */}
            <div className={cn(
              "transition-all duration-1000 delay-300",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            )}>
              <div className="relative rounded-xl overflow-hidden aspect-square md:aspect-[4/3]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-tertiary opacity-10" />

                <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-6 md:p-8">
                  <div className="w-full h-full relative">
                    {/* Animated pulse circle */}
                    <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full border-4 border-primary/30 animate-pulse" />

                    {/* Main content box */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full sm:w-11/12 h-auto rounded-xl bg-background/80 backdrop-blur-sm shadow-xl p-4 sm:p-6 md:p-8 flex flex-col">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <Lock className="h-5 w-5 text-primary" />
                            <span className="font-medium text-sm sm:text-base">
                              Enterprise Foundation
                            </span>
                          </div>
                          <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                            Protected
                          </Badge>
                        </div>

                        {/* Feature points */}
                        <div className="flex-1 grid grid-cols-1 gap-2">
                          {[
                            "Ensures safe, reliable & compliant AI",
                            "End-to-end data privacy & security",
                            "Life Sciences domain expertise",
                          ].map((text, i) => (
                            <div
                              key={i}
                              className="rounded bg-primary/5 border border-primary/10 text-sm text-muted-foreground p-3"
                            >
                              {text}
                            </div>
                          ))}
                        </div>

                        {/* Bottom bars */}
                        <div className="mt-4 grid grid-cols-5 gap-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <div
                              key={i}
                              className="h-1 rounded-full bg-gradient-to-r from-primary to-secondary opacity-70"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div> {/* End Right */}
          </div>
        </div>
      </div>
    </section>

  )
}