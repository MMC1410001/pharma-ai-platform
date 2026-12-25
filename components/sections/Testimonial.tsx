"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Quote } from 'lucide-react'

export default function Testimonial() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <Card className={cn(
            "overflow-hidden border-0 shadow-xl transition-all duration-1000",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          )}>
            <CardContent className="p-0">
              <div className="relative">
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/30 to-tertiary/30" />
                
                <div className="relative p-8 md:p-12">
                  <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
                    <div className="shrink-0 md:w-1/3 flex flex-col items-center text-center">
                      <Avatar className="h-24 w-24 border-4 border-background">
                        <AvatarImage src="https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg" alt="Sarah Chen" />
                        <AvatarFallback>SC</AvatarFallback>
                      </Avatar>
                      
                      <div className="mt-4">
                        <h4 className="font-medium text-lg">Sarah Chen</h4>
                        <p className="text-muted-foreground">CTO, Global Pharmaceuticals</p>
                      </div>
                      
                      <div className="mt-4">
                        <Badge className="bg-background/80 backdrop-blur-sm">
                          Enterprise Customer
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="md:w-2/3">
                      <Quote className="h-8 w-8 text-primary mb-4 opacity-70" />
                      
                      <blockquote className="text-xl md:text-2xl font-medium italic mb-6">
                        "Acmeai has fundamentally transformed how our research teams process data. 
                        What used to take weeks now happens in minutes, with greater accuracy and complete 
                        transparency for our compliance team."
                      </blockquote>
                      
                      <p className="text-muted-foreground">
                        Implementing Acmeai across our organization has resulted in a 40% 
                        reduction in research cycle time and significantly improved our regulatory 
                        compliance posture. The platform's ability to provide explainable AI outputs 
                        has been invaluable for our industry.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}