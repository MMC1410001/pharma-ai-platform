"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion"
import { cn } from '@/lib/utils'
import { useRef } from 'react'
import { ChevronDown, ChevronRight, Minus, Plus } from "lucide-react";
import { Badge } from '@/components/ui/badge'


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
    const [openCategoryIndex, setOpenCategoryIndex] = useState<number | null>(null);
  const [openQuestions, setOpenQuestions] = useState<{ [key: number]: number | null }>({});
  const [openItems, setOpenItems] = useState<string[]>(['item-0'])


  const toggleCategory = (index: number) => {
    setOpenCategoryIndex(openCategoryIndex === index ? null : index);
    setOpenQuestions({}); // reset inner questions when switching category
  };

  const toggleQuestion = (catIndex: number, qIndex: number) => {
    setOpenQuestions((prev) => ({
      ...prev,
      [catIndex]: prev[catIndex] === qIndex ? null : qIndex,
    }));
  };

  useEffect(() => {
  // Always open the first question (item-0) on category change
  setOpenItems(['item-0'])
}, [activeCategoryIndex])




  return (
    // <div className="min-h-screen bg-gradient-to-br from-white via-[#f3f5ff] to-[#d7f0ff] relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
    //   <div className="absolute inset-0 bg-noise bg-cover opacity-10 pointer-events-none" />
    //   <div className="absolute top-10 left-10 w-4 h-4 bg-red-200 rounded-full"></div>
    //   <div className="absolute bottom-16 left-12 w-3 h-3 bg-purple-300 rounded-full"></div>
    //   <div className="absolute top-8 right-12 w-5 h-5 bg-blue-200 rounded-full"></div>

<section id="solutions" className="section-padding bg-[#fafafa] dark:bg-neutral-900 mt-5" ref={ref}>
  <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-2xl mx-auto">
                    <Badge variant="outline" 
     className="mb-4 text-base sm:text-lg px-4 bg-transparent dark:bg-gray-900 dark:border-gray-700">
      FAQ</Badge>
                 <h2 className="gradient-text">How can we help?</h2>
                <p className="mt-2 text-lg text-muted-foreground">
                  Empowering users with instant, accurate information — your intelligent assistant for streamlined support and smarter decision-making.
                </p>   
                </div>
                

      <div className="mt-5 relative z-10 max-w-7xl mx-auto hidden md:grid grid-cols-2 gap-12">
        {/* Left Category Panel */}
 <div className={cn(
                "transition-all duration-700 delay-200",
                isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}>
               
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <button
              key={item.category}
              onClick={() => {setActiveCategoryIndex(index); }}
              className={`w-full flex text-left px-6 py-4 rounded-lg shadow-sm text-lg font-medium transition ${
                activeCategoryIndex === index
                  ? "bg-white text-gray-800 dark:bg-background dark:text-white"
                  : "bg-white/50 text-gray-700 hover:bg-white/80 dark:bg-background dark:hover:bg-gray-500 dark:text-white"
              }`}
            >
                <span className="flex-1">{item.category}</span>
      {/* <ChevronRight className="w-5 h-5 text-gray-500" /> */}
      {/* <ChevronRight
  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
    activeCategoryIndex === index ? "rotate-90" : ""
  }`}
/> */}
  {activeCategoryIndex === index ? (
            <Minus className="w-5 h-5 text-gray-700 transition duration-300 dark:text-white" />
          ) : (
            <Plus className="w-5 h-5 text-gray-700 transition duration-300 dark:text-white" />
          )}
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
         {/*  {faqData[activeCategoryIndex].questions.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 dark:bg-background">
              <div className="flex justify-between items-start cursor-pointer" onClick={() => setIsFirstBoxOpen(!isFirstBoxOpen)} >
                <h3 className="text-lg font-semibold text-gray-800 max-w-md dark:text-white">
                  {faqData[activeCategoryIndex].questions[0].question}
                </h3>
                <button className="text-gray-500 hover:text-gray-700 dark:bg-background dark:hover:bg-gray-500 dark:text-white">✕</button>
               <button  onClick={() => toggleQuestion(activeCategoryIndex, 0)}>
               <motion.span
                          initial={false}
                          animate={{ rotate: activeCategoryIndex === 0 ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4 text-gray-600 dark:text-white" />
                        </motion.span>
              </button>
              </div>
              {/* <p className="mt-2 text-md text-gray-600 dark:text-white">
                {faqData[activeCategoryIndex].questions[0].answer}
              </p> 
               {faqData[activeCategoryIndex].questions.length > 0&&(
      <p className="mt-2 text-md text-gray-600 dark:text-white">
        {faqData[activeCategoryIndex].questions[0].answer}
      </p>
    )}
            </div>
          )}*/}

          <Accordion type="multiple"   value={openItems}
  onValueChange={setOpenItems} className="space-y-2">
  {faqData[activeCategoryIndex].questions.map((q, i) => (
    <AccordionItem value={`item-${i}`} key={i}>
      <AccordionTrigger className="text-lg font-semibold text-left text-gray-800 bg-white rounded-lg px-4 py-3 shadow-sm dark:text-white dark:bg-background">
        {q.question}
      </AccordionTrigger>
      <AccordionContent className="mt-2 text-base rounded-lg text-gray-800 px-4 py-2 dark:bg-background dark:text-white bg-white">
        {q.answer}
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>


          {/* Accordion */}
          {/* <Accordion type="multiple" className="space-y-2">
            {faqData[activeCategoryIndex].questions.slice(1).map((q, i) => (
              <AccordionItem value={`item-${i}`} key={i}>
                <AccordionTrigger className="text-lg font-semibold text-left text-gray-800 bg-white rounded-lg px-4 py-3 shadow-sm dark:text-white dark:bg-background">
                  {q.question}
                </AccordionTrigger>
                <AccordionContent className="mt-2 text-base rounded-lg text-gray-800 px-4 py-2 dark: bg-white dark:text-white dark:bg-background">
                  {q.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion> */}
        </div>
</div>
      </div>
</div>

{/* Mobile & Tablet View */}
<div className="md:hidden px-2 mt-6 space-y-6">
      {faqData.map((category, catIndex) => (
        <div key={catIndex} className="bg-white text-black rounded-lg shadow-md overflow-hidden dark:bg-background border border-gray-200 dark:border-neutral-700 dark:text-white">
          {/* Category Header */}
          <button
            onClick={() => toggleCategory(catIndex)}
            className="w-full px-4 py-3 flex justify-between items-center text-left text-gray-800 font-semibold text-lg dark:text-white"
          >
            <span>{category.category}</span>
            <motion.span
              initial={false}
              animate={{ rotate: openCategoryIndex === catIndex ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {openCategoryIndex === catIndex ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </motion.span>
          </button>

          {/* Category Content */}
          <AnimatePresence initial={false}>
            {openCategoryIndex === catIndex && (
              <motion.div
                key={`cat-${catIndex}`}
                initial="collapsed"
                animate="open"
                exit="collapsed"
                variants={{
                  open: { height: 'auto', opacity: 1 },
                  collapsed: { height: 0, opacity: 0 },
                }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="p-4 space-y-3">
                  {category.questions.map((q, qIndex) => (
                    <div key={qIndex} className="border border-gray-100 rounded-md">
                      <button
                        className="w-full flex justify-between items-center text-left px-3 py-2 text-gray-900 font-medium dark:text-white"
                        onClick={() => toggleQuestion(catIndex, qIndex)}
                      >
                        <span>{q.question}</span>
                        <motion.span
                          initial={false}
                          animate={{ rotate: openQuestions[catIndex] === qIndex ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4 text-gray-600 dark:text-white" />
                        </motion.span>
                      </button>
                       
                      <AnimatePresence initial={false}>
                        {openQuestions[catIndex] === qIndex && (
                          <motion.div
                            key={`q-${catIndex}-${qIndex}`}
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={{
                              open: { height: 'auto', opacity: 1 },
                              collapsed: { height: 0, opacity: 0 },
                            }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="overflow-hidden px-3 pb-3 text-sm text-gray-700 dark:text-white"
                          >
                        <hr className="my-2 border-t border-gray-600 dark:border-white"/>
                            {q.answer}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>

</section>
    // </div>
  );
}

