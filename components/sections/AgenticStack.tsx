"use client"

import { useRef } from 'react'
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import {
  ArrowRight, Database, Cpu, Workflow,
  LineChart, Layers, Settings, Lock,
  Zap, BarChart3, CircuitBoard,
  BookOpen,
  FileBarChart2,
  FileSearch,
  ListFilter,
  UserCog
} from 'lucide-react'

const agents = [
  { name: "Analysis Agent", icon: FileSearch },
  { name: "Research Agent", icon: BookOpen },
  { name: "Categorization Agent", icon: ListFilter },
  { name: "Persona Agent", icon: UserCog },
  { name: "Reporting Agent", icon: FileBarChart2 }
];

export default function AgenticStack() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section className="section-padding bg-card text-card-foreground dark:bg-[#0A0A0A]" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="w-full flex justify-center px-4">
          <div className="w-full max-w-screen-xl">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-10">
              <div className={cn(
                "transition-all duration-700 delay-100",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}>
                <div className="text-center mb-12">
                  {/* <Badge variant="outline" className="mb-4 text-lg px-4 py-2">Technology</Badge> */}
                  <Badge
                    variant="outline"
                    className="mb-4 text-base sm:text-lg px-4 bg-transparent dark:bg-gray-900 dark:border-gray-700"
                  >Technology</Badge>
                </div>

                <h2 className="mb-4">Acmeai Agentic Stack</h2>
                <p className="text-lg text-muted-foreground">
                  Our comprehensive AI platform orchestrates specialized agents to solve
                  complex business challenges with transparency and security.
                </p>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Left Panel: Agent List */}
              <div className={cn(
                "transition-all duration-700 delay-200",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}>
                <div className="rounded-xl bg-background/50 backdrop-blur-sm p-6 md:p-8 border border-border">
                  <h3 className="text-xl font-medium mb-6 flex items-center">
                    <CircuitBoard className="mr-2 h-5 w-5 text-primary" />
                    Specialized AI Agents
                  </h3>

                  <div className="space-y-4">
                    {agents.map((agent, index) => (
                      <div
                        key={index}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-lg border border-border bg-background hover:bg-primary/5 transition-colors",
                          "transition-all duration-500",
                          isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8",
                          // Staggered animation
                          isInView && `delay-[${300 + (index * 100)}ms]`
                        )}
                      >
                        <div className="shrink-0 h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <agent.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{agent.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            Specialized for {agent.name.split(' ')[0].toLowerCase()} tasks
                          </p>
                        </div>
                        {/* <ArrowRight className="h-4 w-4 text-muted-foreground" /> */}
                      </div>
                    ))}
                  </div>

                  <div className={cn(
                    "mt-6 text-center transition-all duration-700 delay-[800ms]",
                    isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  )}>
                    {/* <button className="text-primary hover:text-primary/80 text-sm font-medium inline-flex items-center">
                  View all available agents <ArrowRight className="ml-1 h-3 w-3" />
                </button> */}
                  </div>
                </div>
              </div>

              {/* Right Panel: Data Flow */}
              <div className={cn(
                "transition-all duration-700 delay-400",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}>
                <div className="rounded-xl bg-background/50 backdrop-blur-sm p-6 md:p-8 border border-border h-full">
                  <h3 className="text-xl font-medium mb-8 flex items-center">
                    <Layers className="mr-2 h-5 w-5 text-primary" />
                    Intelligent Data Flow
                  </h3>

                  <div className="relative">
                    {/* Data layer */}
                    <div className={cn(
                      "relative z-10 transition-all duration-700 delay-500",
                      isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    )}>
                      <div className="rounded-lg border border-border p-2 bg-background">
                        <div className="flex items-center mb-2">
                          <Database className="h-5 w-5 text-primary mr-2" />
                          <h4 className="font-medium">Enterprise Data</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Securely connect to your existing enterprise systems and data sources
                        </p>
                        <div className="grid grid-cols-3 gap-2 mt-4">
                          <Badge variant="outline" className="justify-center">ERP</Badge>
                          <Badge variant="outline" className="justify-center">CRM</Badge>
                          <Badge variant="outline" className="justify-center">Cloud Storage</Badge>
                        </div>
                      </div>

                      <div className="w-px h-10 bg-border mx-auto"></div>
                    </div>

                    {/* Agent layer */}
                    <div className={cn(
                      "relative z-20 transition-all duration-700 delay-600",
                      isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    )}>
                      <div className="rounded-lg border border-primary/30 p-4 bg-primary/5">
                        <div className="flex items-center mb-2">
                          <Cpu className="h-5 w-5 text-primary mr-2" />
                          <h4 className="font-medium">Agent Processing Layer</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Multi-agent orchestration with transparent reasoning and security controls
                        </p>
                        <div className="mt-4 flex gap-2 flex-wrap">
                          <Badge className="bg-primary/20 text-primary border-primary/10 hover:bg-primary/30">
                            Orchestration
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border-primary/10 hover:bg-primary/30">
                            Transparency
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border-primary/10 hover:bg-primary/30">
                            Observability
                          </Badge>
                          <Badge className="bg-primary/20 text-primary border-primary/10 hover:bg-primary/30">
                            Learning & Adaptation
                          </Badge>
                        </div>
                      </div>

                      <div className="w-px h-10 bg-border mx-auto"></div>
                    </div>

                    {/* Outcomes layer */}
                    <div className={cn(
                      "relative z-10 transition-all duration-700 delay-700",
                      isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    )}>
                      <div className="rounded-lg border border-border p-4 bg-background">
                        <div className="flex items-center mb-2">
                          <LineChart className="h-5 w-5 text-primary mr-2" />
                          <h4 className="font-medium">Enterprise Outcomes</h4>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Drive measurable business results with AI-powered intelligence
                        </p>
                        <div className="grid grid-cols-2 gap-2 mt-4">
                          <div className="rounded bg-muted p-2 text-center text-sm">
                            <span className="text-green-500">+40%</span> Efficiency
                          </div>
                          <div className="rounded bg-muted p-2 text-center text-sm">
                            <span className="text-green-500">-25%</span> Costs
                          </div>
                        </div>
                      </div>
                    </div>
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