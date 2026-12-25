"use client"

import { useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, Heart, Stethoscope, Play,Pause } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Disclosure } from "@headlessui/react"
import { ChevronDown } from "lucide-react"
import { useInView } from "framer-motion"

const tabs = [
  // {
  //   id: 'jarvis',
  //   icon: Brain,
  //   label: 'Jarvis for Reps & MSLs',
  //   title: 'Make your teams 10x productive',
  //   description: 'Your always-on partner that helps plan the day, prep for visits, and capture insights in real time.',
  //   features: [
  //     {
  //       title: 'Pre-call prep',
  //       description: 'Surfaces prior call history, key talking points, formulary changes, and RWD insights — tailored to each HCP.'
  //     },
  //     {
  //       title: 'CRM Notes Automation',
  //       description: 'With HCP consent, Nexa listens to conversations, summarizes key insights, and updates CRM instantly.'
  //     }
  //   ]
  // },
  {
    id: 'medinfo',
    icon: FileText,
    label: 'Brand Management',
    title: 'Gain Competitive Edge with Brand Intelligence',
    description: 'Transform diverse unstructured data into real-time insights that fuel smarter brand strategies, faster decisions, and sharper market positioning.',
    features: [
      {
        title: 'Dynamic Product Insights at Scale',
        description: 'Instantly surface trends, top themes, sentiment, and market signals.'
      },
      {
        title: 'Conversational Data Experience',
        description: 'Interact with brand data to get insights through chat and voice.'
      },
       {
        title: 'Effortless Multi-Channel Data Capture',
        description: 'Seamlessly collect voice, text, and media from ERP, CRM, and cloud storage platforms.'
      },
    ]
  },
  {
    id: 'patient',
    icon: Heart,
    label: 'Patient Support',
    title: 'Acmevoice – Your 24x7 Voice Assistant for Patient Support',
    description: 'Acmevoice is an intelligent voice bot that helps patients in English and Hindi, offering instant support for hospital services, FAQs, and appointment bookings. From scheduling or modifying doctor visits to sending confirmations via WhatsApp, SMS, or email — Acmevoice makes healthcare support effortless and accessible.',
    features: [
      {
        title: 'Bilingual Support',
        description: 'Speaks English & Hindi for wider accessibility'
      },
      {
        title: 'Appointment Management',
        description: 'Book, modify, or cancel with ease.'
      },
      {
        title: 'Multi-Channel Alerts',
        description: 'Get confirmations via WhatsApp, SMS & Email.'
      }
    ]
  },
  {
    id: 'hcp',
    icon: Stethoscope,
    label: 'Field Force Assistance',
    title: 'AI Co-Pilot for Field Teams',
    description: 'Empower your medical reps with instant answers and smarter support—helping them resolve queries on the go and build stronger, data-backed engagements with healthcare professionals (HCPs).',
    features: [
      {
        title: 'Instant FAQ Resolution',
        description: 'Field reps get quick, reliable answers to product, process, and compliance queries—anytime, anywhere.'
      },
      {
        title: 'Smarter HCP Engagement',
        description: 'Deliver insights and talking points to help reps drive more informed and impactful conversations with doctors.'
      },
       {
        title: 'On-Demand Training & Coaching',
        description: 'Provide bite-sized, role-specific learning modules or product refreshers to upskill reps in the field.'
      },
    ]
  }
]

export default function UseCases() {
  const [activeTab, setActiveTab] = useState('medinfo')
    const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);

      // Optionally handle when audio ends
      audioRef.current.onended = () => {
        setIsPlaying(false);
      };
    }
  };
  
  return (
//     <section className="section-padding bg-[#fafafa] dark:bg-neutral-900">
//       <div className="container mx-auto px-4 md:px-6">
//         <div className="text-center mb-12">
//           <Badge variant="outline" className="mb-4 text-lg px-4 py-2">Use cases</Badge>
//           <h2 className="text-3xl md:text-4xl font-bold mb-4">
//             AI That Scales Medical, Commercial, and Patient Impact
//           </h2>
//         </div>
// <div className="w-full flex justify-center">
//   <div className="w-full max-w-screen-xl">
//         {/* Tabs */}
//         <div className="flex flex-nowrap overflow-x-auto pb-4 mb-8 gap-2 md:gap-4 justify-center">
//           {tabs.map((tab) => {
//             const isActive = activeTab === tab.id
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={cn(
//                   "flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all",
//                   "border-2 hover:border-primary/50",
//                   isActive 
//                     ? "border-primary bg-primary/5 text-primary" 
//                     : "border-transparent bg-white/50 dark:bg-white/5"
//                 )}
//               >
//                 <tab.icon className="w-4 h-4" />
//                 <span className="font-medium">{tab.label}</span>
//               </button>
//             )
//           })}
//         </div>

//         {/* Active Tab Content */}
//         {tabs.map((tab, index) => {
//           if (activeTab !== tab.id) return null
          
//           return (
//             <Card key={tab.id} className="overflow-hidden border-none shadow-lg">
//               <CardContent className="p-0">
//                 <div className="grid md:grid-cols-1">
//                   {/* Left Content */}
//                   <div className="p-8 md:p-12">
//                     <h3 className="text-2xl md:text-3xl font-bold mb-4">
//                       {tab.title}
//                     </h3>
//                     <p className="text-muted-foreground mb-8">
//                       {tab.description}
//                     </p>
                    
//                     {/* <Button 
//                       className="mb-8 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
//                     >
//                     <Play className="w-4 h-4 mr-2" />
//                       Listen to Demo
//                     </Button> */}
//                      {/* <div>
//       <Button
//         onClick={handlePlay}
//         className={cn("mb-8 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600", index !== 1 && " hidden")}
//       >
//         <Play className="w-4 h-4 mr-2" />
//         Listen to Demo
//       </Button>

//       <audio ref={audioRef} src="/patiant.mpeg" preload="auto" />
//     </div> */}

//                   <div>
//       <Button
//         onClick={handlePlayPause}
//         className={cn(
//           "mb-8 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600",
//           index !== 1 && "hidden"
//         )}
//       >
//         {isPlaying ? (
//           <Pause className="w-4 h-4 mr-2" />
//         ) : (
//           <Play className="w-4 h-4 mr-2" />
//         )}
//         {isPlaying ? "Pause Demo" : "Listen to Demo"}
//       </Button>

//       <audio ref={audioRef} src="/patiant.mpeg" preload="auto" />
//     </div>  

//                     <div className="space-y-6">
//                       {tab.features.map((feature, index) => (
//                         <div key={index}>
//                           <h4 className="font-semibold mb-2">{feature.title}</h4>
//                           <p className="text-muted-foreground">{feature.description}</p>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
                  
//                   {/* Right Content */}
//                   {/* <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 md:p-12 flex items-center">
//                     <div className="w-full aspect-[4/3] rounded-lg bg-white/50 dark:bg-white/5 shadow-lg p-6">
//                       <div className="h-full border-2 border-dashed border-primary/20 rounded-lg flex items-center justify-center">
//                         <p className="text-muted-foreground text-center">
//                           Interactive demo visualization
//                         </p>
//                       </div>
//                     </div>
//                   </div> */}
//                 </div>
//               </CardContent>
//             </Card>
//           )
//         })}
//         </div>
// </div>

//       </div>
//     </section>
  
  <section id="solutions" className="section-padding bg-[#fafafa] dark:bg-neutral-900">
  <div className="container mx-auto px-4 md:px-6">
    {/* Section Header */}
    <div className="text-center mb-10 sm:mb-12">
      {/* <Badge variant="outline" className="mb-4 text-base sm:text-lg px-4 py-2">
        Use cases
      </Badge> */}
        <Badge
        variant="outline"
        className="mb-4 text-base sm:text-lg px-4 py-2 bg-transparent dark:bg-gray-900 dark:border-gray-700"
      >Use cases</Badge>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
        AI That Scales Medical, Commercial, and Patient Impact
      </h2>
    </div>

    {/* Mobile & Tablet: Accordion */}
    <div className="lg:hidden space-y-4">
      {tabs.map((tab, index) => (
        <Disclosure key={tab.id}>
          {({ open }) => (
            <>
              <Disclosure.Button className="w-full flex justify-between items-center px-4 py-3 bg-white dark:bg-neutral-800 rounded-lg border border-gray-200 dark:border-neutral-700">
                <div className="flex items-center gap-2">
                  <tab.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </div>
                <ChevronDown className={`w-4 h-4 transform transition-transform ${open ? 'rotate-180' : ''}`} />
              </Disclosure.Button>

              <Disclosure.Panel className="p-4 bg-white dark:bg-neutral-800 rounded-lg border border-t-0 border-gray-200 dark:border-neutral-700">
                <h3 className="text-xl font-bold mb-3">{tab.title}</h3>
                <p className="text-muted-foreground mb-4">{tab.description}</p>

                {index === 1 && (
                  <div>
                    <Button
                      onClick={handlePlayPause}
                      className="mb-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4 mr-2" />
                      ) : (
                        <Play className="w-4 h-4 mr-2" />
                      )}
                      {isPlaying ? "Pause Demo" : "Listen to Demo"}
                    </Button>
                    <audio ref={audioRef} src="/patiant.mpeg" preload="auto" />
                  </div>
                )}

                <div className="space-y-4">
                  {tab.features.map((feature, i) => (
                    <div key={i}>
                      <h4 className="font-semibold mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      ))}
    </div>

    {/* Desktop: Horizontal Tabs */}
    <div className="hidden lg:block">
      {/* Tab List */}
      <div className="flex justify-center gap-4 mb-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full transition-all",
                "border-2 hover:border-primary/50",
                isActive
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-transparent bg-white/50 dark:bg-white/5"
              )}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Active Tab Content */}
      {tabs.map((tab, index) => {
        if (activeTab !== tab.id) return null;

        return (
          <Card key={tab.id} className="overflow-hidden border-none shadow-lg">
            <CardContent className="p-6 lg:p-12">
              <h3 className="text-2xl font-bold mb-4">{tab.title}</h3>
              <p className="text-muted-foreground mb-6">{tab.description}</p>

              {index === 1 && (
                <div>
                  <Button
                    onClick={handlePlayPause}
                    className="mb-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 mr-2" />
                    ) : (
                      <Play className="w-4 h-4 mr-2" />
                    )}
                    {isPlaying ? "Pause Demo" : "Listen to Demo"}
                  </Button>
                  <audio ref={audioRef} src="/patiant.mpeg" preload="auto" />
                </div>
              )}

              <div className="space-y-6">
                {tab.features.map((feature, i) => (
                  <div key={i}>
                    <h4 className="font-semibold mb-2">{feature.title}</h4>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  </div>
</section>

  )
}