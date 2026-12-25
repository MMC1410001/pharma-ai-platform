'use client'

import { motion } from 'framer-motion'
import {
  Card,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Bot,
  Workflow,
  Timer,
  Mic,
} from 'lucide-react'
import AnimatedCounter from '../AnimatedCounter'

// Stats with numbers and icons
const stats = [
  { icon: Bot, label: 'Agents Built & Deployed', value: 20, prefix: '', suffix: '' },
  { icon: Workflow, label: 'Workflows Powered by AI Agents', value: 12, prefix: '', suffix: '' },
  { icon: Timer, label: 'Avg Time Saved per Workflow', value: 60 , prefix: '', suffix: '%' },
  { icon: Mic, label: 'Audio Recordings Processed', value: 2500, prefix: '~', suffix: '' },
//   { icon: MessageSquare, label: 'FAQs Extracted from MR Conversations', value: 100, prefix: '', suffix: '' },
//   { icon: Lightbulb, label: 'Actionable Insights for Business Teams', value: 200, prefix: '', suffix: '' },
//   { icon: Clock, label: 'User Engagement Minutes (Acmevoice)', value: 10000, prefix: '~', suffix: '' },
]

export default function StatsSection() {
  return (
    <section className="relative w-full px-4 py-16 md:py-20 lg:py-24 bg-white dark:bg-zinc-950 overflow-hidden">
      {/* Background pattern */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 dark:opacity-5"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M40 0H0V40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-zinc-300 dark:text-zinc-700"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto z-10">
        <motion.div
          className="text-center mb-12 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        > 
           <Badge
                  variant="outline"
                  className="mb-4 text-base sm:text-lg px-4 py-2 bg-transparent dark:bg-gray-900 dark:border-gray-700"
          >Our AI Impact</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100">
            Empowering Businesses with AI Automation
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            A quick overview of our AI-driven operational excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <Card className="flex flex-col justify-center items-center h-full p-6 text-center shadow-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                <stat.icon className="w-8 h-8 mb-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
  <AnimatedCounter
    end={stat.value}
    prefix={stat.prefix}
    suffix={stat.suffix}
  />
</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{stat.label}</p>
              </Card>
               {/* <AnimatedCounterWrapper {...stat} /> */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
