
'use client'
import Image from "next/image";
import { Key, useState } from "react";
import * as cheerio from 'cheerio';
import { ArrowUp } from "lucide-react";
import ScrollToTopButton from "./ScrollToTopButton";
import Link from "next/link";
import { Button } from "./ui/button";

export default function BlogContent(params:any) {
    const [showMobileTOC, setShowMobileTOC] = useState(false)
//   useEffect(() => {
//     // You can do additional things here if needed, like scroll tracking
//   }, []);
//  const parser = new DOMParser();
//   const doc = parser.parseFromString(params.content, 'text/html');
//   const h1Elements = doc.querySelectorAll('h1');

//   const headingsArray = Array.from(h1Elements).map((h1, index) => {
//     const slug = h1.textContent?.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') ?? `heading-${index}`;
//     h1.id = slug;
//     return slug;
//   });

// const $ = cheerio.load(params.content.content);
//   const headingsArray: string[] = [];

//   $('h2').each((index, element) => {
//     const text = $(element).text();
//     const slug = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') || `heading-${index}`;
//     $(element).attr('id', slug);
//     headingsArray.push(slug);
//   });

// const $ = cheerio.load(params.content.content);
// const headingsArray: string[] = [];

// $('h2').each((index, element) => {
//   let text = $(element).text();
//   let slug = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') || `heading-${index}`;

//   // Remove 'h2' at the beginning of the slug, if it exists
//   slug = slug.replace(/^h2-?/, '');

//   $(element).attr('id', slug);
//   headingsArray.push(slug);
// });

const $ = cheerio.load(params.content.content);
const headingsArray: { id: string; text: string }[] = [];

$('h2').each((_, element) => {
  const id = $(element).attr('id') || '';
  const text = $(element).text().trim();

  if (id && text) {
    headingsArray.push({ id, text });
  }
});

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const yOffset = -80; // adjust to your header height
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setShowMobileTOC(false) 
  }
};


  // const scrollToIdTOC = (id: string) => {
  //   const el = document.getElementById(id)
  //   if (el) {
  //      const yOffset = -80; // adjust to your header height
  //   const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  //     //el.scrollIntoView({behavior: 'smooth' })
  //      window.scrollTo({ top: y, behavior: 'smooth' })
  //     setShowMobileTOC(false) // close on mobile after click
  //   }
  // }

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }


// console.log("content",params.content);
// console.log("content",params);
// console.log("headingsArray-new",headingsArray);

  return (
    // <div className="flex">
    //   <aside className="w-1/4 sticky top-0">
    //     <ul>
    //       {headings.map((h) => (
    //         <li key={h}>
    //           <a href={`#${h}`}>{h}</a>
    //         </li>
    //       ))}
    //     </ul>
    //   </aside>
    //   <div className="blogContent prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
    // </div>
     <section className="px-4 py-8">
      <div className="container mx-auto px-4 py-16 md:py-24">
         <Link
                        href="/blog"
                        className="w-20 h-10"
                      >
                        <button type="button" className="w-20 h-10 px-4 py-2 rounded-lg border border-zinc-600/10 bg-white text-black dark:bg-neutral-800  border-gray-200 dark:border-neutral-700 dark:text-white">
                          <span>Back</span>
                        </button>
                      </Link>
   <div className="mt-2 max-w-7xl mx-auto">
     {/* Title & Meta */}
     <div className="text-center mb-8 dark:invert">
       <h1 className="text-black text-3xl md:text-3xl font-bold">{params.content?.title}</h1>
       <h4 className="text-gray-700 mt-5">{params.content?.desc}</h4>
       <p className="text-start text-sm text-gray-500 mt-3">
         {params.content.authername} | {new Date(params.content.posteddate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} | Max Read Time: {params.content?.readtime}
       </p>
     </div>

     {/* Image */}
     {params.content.thumbnail && (
      <div className="mb-10">
        <Image
          className="rounded-lg mx-auto w-full max-h-[600px] object-fill"
          src={params.content.thumbnail}
          width={1200}
          height={600}
          alt="Blog Thumbnail"
        />
      </div>
    )}

    {/* Content & Sidebar */}
    <div className="flex flex-col lg:flex-row gap-10 dark:invert">
      {/* Main Content */}
      <div className="w-full lg:w-9/12">
        {/* Introduction */}
        {/* <h2 className="text-2xl font-semibold mb-2">Introduction</h2>
        <p className="mb-6">Content goes here. If content is too long, include visual content.</p> */}

        {/* FAQ Section */}
        {/* <h2 className="text-xl font-semibold mb-2">FAQ Section (optional for SEO/GEO)</h2>
        <p className="mb-6">FAQ content...</p> */}

        {/* Blog Content from DB */}
        <div className="text-black prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: params.content.content }} />
        </div>

        {/* Tags */}
        {params.content.keywords && (
          <div className="flex gap-2 flex-wrap mt-8">
            <span className="font-medium">Tags:</span>
            {params.content.keywords.split(',').map((keyword: any) => (
              <div key={keyword} className="bg-gray-200 text-sm rounded-lg px-3 py-1">
                {keyword.trim()}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sidebar Table of Contents */}
{/* <aside className="w-full lg:w-3/12">
  <div className="sticky top-24 bg-white rounded-lg shadow p-4 border">
    <h3 className="font-semibold text-lg mb-2">Table of Contents</h3>
    <ul className="space-y-1 text-sm text-gray-700">
      <li><a href="#introduction" className="hover:underline">Introduction</a></li>
      <li><a href="#faq" className="hover:underline">FAQ</a></li>
      <li><a href="#conclusion" className="hover:underline">Conclusion</a></li>
      <li><a href="#cta" className="hover:underline">CTA</a></li>
    </ul>
  </div>
</aside> */}
{/* <aside className="hidden w-full lg:w-3/12 lg:block">
  <div className="sticky top-24 rounded-lg shadow p-4 border">
    <h3 className="text-black font-semibold text-lg mb-2">Table of Contents</h3>
    <ul className="space-y-1 text-sm text-gray-700">
      {headingsArray.map((heading) => (
    <li key={heading.id}>
      <button
        onClick={() => {
          scrollToId(heading.id)
        }}
        className="hover:underline capitalize text-left w-full"
      >
        {heading.text}
      </button>
    </li>
  ))}
    </ul>
  </div>
</aside> */}

{/* Desktop TOC */}
      <aside className="hidden lg:block lg:w-3/12">
        <div className="sticky top-24 rounded-lg shadow p-4 border bg-white">
          <h3 className="text-black font-semibold text-lg mb-2">Table of Contents</h3>
          <ul className="space-y-1 text-sm text-gray-700">
            {headingsArray.map((heading) => (
              <li key={heading.id}>
                <button
                  onClick={() => scrollToId(heading.id)}
                  className="hover:underline capitalize text-left w-full"
                >
                  {heading.text}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Floating Button for Mobile */}
          {/* <button
        onClick={() => setShowMobileTOC(true)}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 lg:hidden bg-black text-white p-3 rounded-full shadow-lg z-50 dark:invert"
      >
        Table of Contents
      </button> */}



      {/* Mobile TOC Drawer */}
      {showMobileTOC && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden">
          <div className="fixed bottom-0 left-0 right-0 max-h-[70vh] bg-white rounded-t-lg p-4 shadow-lg overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Table of Contents</h3>
              <button onClick={() => setShowMobileTOC(false)} className="text-sm text-gray-500">Close ✕</button>
            </div>
            <ul className="space-y-2 text-sm text-gray-800">
              {headingsArray.map((heading) => (
                <li key={heading.id}>
                  <button
                    onClick={() => scrollToId(heading.id)}
                    className="w-full text-left hover:underline capitalize"
                  >
                    {heading.text}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}


    </div>
       {/* Floating scroll to top  Button for Mobile */}
     {/* <button
      onClick={scrollToTop}
      className="fixed bottom-5 right-5 lg:hidden bg-gray-800 text-white p-3 rounded-full shadow-lg z-50 dark:invert"
      aria-label="Scroll to Top"
    >
      <ArrowUp className="w-5 h-5" />
    </button> */}
    {/* <ScrollToTopButton /> */}
  </div>
</div>
</section>
  );
}