import Link from 'next/link'
import { Facebook, Twitter, Linkedin, Github, Youtube } from 'lucide-react'
import Image from "next/image"

const footerLinks = [
  {
    title: 'Platform',
    links: [
      { label: 'Agentic Intelligence', href: '#' },
      { label: 'Enterprise AI', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Integrations', href: '#' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Healthcare', href: '#' },
      { label: 'Finance', href: '#' },
      { label: 'Manufacturing', href: '#' },
      { label: 'Retail', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#' },
      { label: 'Documentation', href: '#' },
      { label: 'Whitepapers', href: '#' },
      { label: 'Case Studies', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
]

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/showcase/acmeai-io/posts/?feedView=all', label: 'LinkedIn' },
  // { icon: Github, href: '#', label: 'GitHub' },
  // { icon: Twitter, href: '#', label: 'Twitter' },
  // { icon: Facebook, href: '#', label: 'Facebook' },
   { icon: Youtube, href: 'https://www.youtube.com/@Acmeai25', label: 'Youtube' },
]

export default function Footer() {
  return (
    // <footer className="bg-muted">
    //   <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
    //     {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12"> */}
    //      <div className="flex gap-8 md:gap-12">
    //       <div className="lg:col-span-2">
    //         <Link href="/" className="inline-block mb-4">
    //           <span className="font-bold text-2xl">
    //             <span className="text-primary">Val</span>
    //             <span>ence</span>
    //           </span>
    //         </Link>
    //         <p className="text-muted-foreground mb-4 max-w-md">
    //           The intelligence layer for regulated enterprises — powering secure, explainable, 
    //           AI decision-making at scale.
    //         </p>
    //         <div className="flex space-x-4">
    //           {socialLinks.map((social) => (
    //             <Link 
    //               key={social.label}
    //               href={social.href} 
    //               className="text-muted-foreground hover:text-primary transition-colors"
    //               aria-label={social.label}
    //             >
    //               <social.icon size={20} />
    //             </Link>
    //           ))}
    //         </div>
    //       </div>

    //       {/* {footerLinks.map((section) => (
    //         <div key={section.title}>
    //           <h4 className="font-medium text-base mb-4">{section.title}</h4>
    //           <ul className="space-y-3">
    //             {section.links.map((link) => (
    //               <li key={link.label}>
    //                 <Link 
    //                   href={link.href} 
    //                   className="text-muted-foreground hover:text-primary transition-colors"
    //                 >
    //                   {link.label}
    //                 </Link>
    //               </li>
    //             ))}
    //           </ul>
    //         </div>
    //       ))} */}
    //     </div>
        
    //     <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
    //       <p className="text-sm text-muted-foreground mb-4 md:mb-0">
    //         © 2025 Acmeai. All rights reserved.
    //       </p>
    //       <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
    //         <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
    //         <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
    //         {/* <Link href="#" className="hover:text-primary transition-colors">Cookie Settings</Link> */}
    //       </div>
    //     </div>
    //   </div>
    // </footer>

    <footer className="bg-muted">
  <div className="container mx-auto px-4 md:px-6 py-5 md:py-5">
    <div className="flex flex-col items-center text-center gap-8 md:gap-12">
      <div className="max-w-2xl">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
  <Image src="/Acmeai.svg" width={40} height={40} alt="acmeai logo" className="dark:invert"/>
  <span className="font-bold text-2xl flex items-center">
    <span>Acmeai<span className="text-primary">AI</span></span>
  </span>
</Link>
        <p className="text-muted-foreground mb-4">
          The intelligence layer for regulated enterprises — powering secure, explainable,
          AI decision-making at scale.
        </p>
        <div className="flex justify-center space-x-4">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label={social.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <social.icon size={20} />
            </Link>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-border mt-5 pt-2 flex flex-col md:flex-row justify-between items-center text-center">
      <p className="text-sm text-muted-foreground mb-4 md:mb-0">
        © 2025 Acmeai. All rights reserved.
      </p>
      <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
        <Link href="/privacy" className="hover:text-primary transition-colors">
          Privacy Policy
        </Link>
        <Link href="/terms" className="hover:text-primary transition-colors">
          Terms of Service
        </Link>
      </div>
    </div>
  </div>
</footer>

  )
}