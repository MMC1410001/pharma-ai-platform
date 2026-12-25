// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";

// export default function FAQ() {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-white via-[#f3f5ff] to-[#d7f0ff] relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
//       {/* Noise overlay (optional if using bg-noise) */}
//       <div className="absolute inset-0 bg-noise bg-cover opacity-10 pointer-events-none" />

//       {/* Background dots */}
//       <div className="absolute top-10 left-10 w-4 h-4 bg-red-200 rounded-full"></div>
//       <div className="absolute bottom-16 left-12 w-3 h-3 bg-purple-300 rounded-full"></div>
//       <div className="absolute top-8 right-12 w-5 h-5 bg-blue-200 rounded-full"></div>

//       {/* Container */}
//       <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
//         {/* Left Category Panel */}
//         <div className="space-y-4">
//           <button className="w-full text-left px-6 py-4 rounded-lg shadow-sm bg-white text-lg font-medium text-gray-800 hover:bg-gray-50 transition">General Questions</button>
//           <button className="w-full text-left px-6 py-4 rounded-lg shadow-sm bg-white/50 text-lg font-medium text-gray-700 hover:bg-white/80 transition">Support team</button>
//           <button className="w-full text-left px-6 py-4 rounded-lg shadow-sm bg-white/50 text-lg font-medium text-gray-700 hover:bg-white/80 transition">Miscellaneous</button>
//           <button className="w-full text-left px-6 py-4 rounded-lg shadow-sm bg-white/50 text-lg font-medium text-gray-700 hover:bg-white/80 transition">Donsectetur</button>
//           <button className="w-full text-left px-6 py-4 rounded-lg shadow-sm bg-white/50 text-lg font-medium text-gray-700 hover:bg-white/80 transition">Gabitasse</button>
//         </div>

//         {/* Right Content Panel */}
//         <div className="space-y-4">
//           <div className="bg-white rounded-lg shadow-md p-6">
//             <div className="flex justify-between items-start">
//               <h3 className="text-lg font-semibold text-gray-800 max-w-md">
//                 Presented own highly to in offers surprise of ear chair?
//               </h3>
//               <button className="text-gray-500 hover:text-gray-700">✕</button>
//             </div>
//             <p className="mt-2 text-sm text-gray-600">
//               Create text automations and flows based on custom prebuild audiences. Capture abandon carts. You cannot spend 2 months.
//             </p>
//           </div>

//           <Accordion type="multiple" className="space-y-2">
//             <AccordionItem value="item-1">
//               <AccordionTrigger className="text-left text-gray-800 bg-white/80 rounded-lg px-4 py-3 shadow-sm">
//                 The even a the man, used to and surprised that at incentive?
//               </AccordionTrigger>
//               <AccordionContent className="text-sm text-gray-600 px-4 pb-4">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit.
//               </AccordionContent>
//             </AccordionItem>

//             <AccordionItem value="item-2">
//               <AccordionTrigger className="text-left text-gray-800 bg-white/80 rounded-lg px-4 py-3 shadow-sm">
//                 Dishonourable mellower and we their visuals theoretically produce?
//               </AccordionTrigger>
//               <AccordionContent className="text-sm text-gray-600 px-4 pb-4">
//                 Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
//               </AccordionContent>
//             </AccordionItem>

//             <AccordionItem value="item-3">
//               <AccordionTrigger className="text-left text-gray-800 bg-white/80 rounded-lg px-4 py-3 shadow-sm">
//                 For structure seeing to a room as his right in?
//               </AccordionTrigger>
//               <AccordionContent className="text-sm text-gray-600 px-4 pb-4">
//                 Ut enim ad minim veniam, quis nostrud exercitation ullamco.
//               </AccordionContent>
//             </AccordionItem>

//             <AccordionItem value="item-4">
//               <AccordionTrigger className="text-left text-gray-800 bg-white/80 rounded-lg px-4 py-3 shadow-sm">
//                 The clear my a of from the reey time how new times because that?
//               </AccordionTrigger>
//               <AccordionContent className="text-sm text-gray-600 px-4 pb-4">
//                 Duis aute irure dolor in reprehenderit in voluptate velit esse.
//               </AccordionContent>
//             </AccordionItem>
//           </Accordion>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useState } from "react";
import { useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { useRef } from 'react'
import { ChevronRight } from "lucide-react";


const faqData = [
  {
    category: "Product & Features",
    questions: [
      {
        question: "What is Acmeai and what problems does it solve?",
        answer:
          " Acmeai delivers domain-specific AI solutions tailored for pharmaceutical and financial workflows, transforming unstructured data (like voice notes and documents) into actionable business insights.",
      },
      {
        question: "Which industries does Acmeai serve?",
        answer: "Currently, we focus on Pharma, Healthcare, and Financial Services.",
      },
    ],
  },
  {
    category: "Pricing & Plans",
    questions: [
      {
        question: "How is Acmeai priced?",
        answer: "We offer flexible subscription plans based on usage and features. Contact our sales team for a custom quote.",
      },
      {
        question: "Is there a free trial available?",
        answer: "Yes, we provide a limited free trial to explore core features.",
      },
    ],
  },
   {
    category: "Data Security & Compliance",
    questions: [
      {
        question: "How does Acmeai handle sensitive data?",
        answer: "We follow strict data security protocols, including encryption at rest and in transit, and comply with relevant regulations like HIPAA and GDPR.",
      },
      {
        question: "Is my data shared with third parties?",
        answer: "No, your data remains confidential and is never shared without your explicit consent.",
      },
    ],
  },
   {
    category: "Integration & API",
    questions: [
      {
        question: "Can Acmeai integrate with my existing CRM or ERP?",
        answer: "Yes, we provide API endpoints and custom integration support to connect with popular enterprise systems.",
      },
      {
        question: "What formats of data does Acmeai support?",
        answer: "We support audio (voice notes), text documents, PDFs, and structured data formats.",
      },
    ],
  },
   {
    category: "Support & Troubleshooting",
    questions: [
      {
        question: "How do I get support?",
        answer: "Reach us via email user@example.com or through the live chat on our website.",
      },
      {
        question: "What is your typical response time?",
        answer: "We respond to support queries within 24 hours on business days.",
      },
    ],
  },
  {
    category: "General Company Info",
    questions: [
      {
        question: "Where is Acmeai headquartered?",
        answer: " Our headquarters are in Mumbai, India. We serve clients globally..",
      },
       {
        question: "How can I become a partner or reseller?",
        answer: " Please contact user@example.com for collaboration opportunities.",
      },
    ],
  },
];

export default function FAQ() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
   const ref = useRef(null)
    const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    // <div className="min-h-screen bg-gradient-to-br from-white via-[#f3f5ff] to-[#d7f0ff] relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
    //   <div className="absolute inset-0 bg-noise bg-cover opacity-10 pointer-events-none" />
    //   <div className="absolute top-10 left-10 w-4 h-4 bg-red-200 rounded-full"></div>
    //   <div className="absolute bottom-16 left-12 w-3 h-3 bg-purple-300 rounded-full"></div>
    //   <div className="absolute top-8 right-12 w-5 h-5 bg-blue-200 rounded-full"></div>

<section id="solutions" className="section-padding bg-[#fafafa] dark:bg-neutral-900 mt-5" ref={ref}>
  <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto">
                 <h2 className="gradient-text">FAQ</h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  Empowering users with instant, accurate information — your intelligent assistant for streamlined support and smarter decision-making.
                </p>   
                </div>
                

      <div className="mt-5 relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Left Category Panel */}
 <div className={cn(
                "transition-all duration-700 delay-200",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}>

             

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <button
              key={item.category}
              onClick={() => setActiveCategoryIndex(index)}
              className={`w-full flex text-left px-6 py-4 rounded-lg shadow-sm text-lg font-medium transition ${
                activeCategoryIndex === index
                  ? "bg-white text-gray-800"
                  : "bg-white/50 text-gray-700 hover:bg-white/80"
              }`}
            >
                <span className="flex-1">{item.category}</span>
      {/* <ChevronRight className="w-5 h-5 text-gray-500" /> */}
      <ChevronRight
  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
    activeCategoryIndex === index ? "rotate-90" : ""
  }`}
/>
            </button>
          ))}
        </div>
         </div>

        {/* Right Content Panel */}

           <div className={cn(
                "transition-all duration-700 delay-400",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}>

        <div className="space-y-4">
          {/* First Question Box */}
          {faqData[activeCategoryIndex].questions.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-gray-800 max-w-md">
                  {faqData[activeCategoryIndex].questions[0].question}
                </h3>
                <button className="text-gray-500 hover:text-gray-700">✕</button>
              </div>
              <p className="mt-2 text-md text-gray-600">
                {faqData[activeCategoryIndex].questions[0].answer}
              </p>
            </div>
          )}

          {/* Accordion */}
          <Accordion type="multiple" className="space-y-2">
            {faqData[activeCategoryIndex].questions.slice(1).map((q, i) => (
              <AccordionItem value={`item-${i}`} key={i}>
                <AccordionTrigger className="text-lg text-left text-gray-800 bg-white/80 rounded-lg px-4 py-3 shadow-sm">
                  {q.question}
                </AccordionTrigger>
                <AccordionContent className="text-md text-gray-600 px-4 pb-4">
                  {q.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
</div>
      </div>
</div>
</section>
    // </div>
  );
}

