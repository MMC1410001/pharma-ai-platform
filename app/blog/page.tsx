// "use client"

// import Link from 'next/link';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { blogsTitle } from '@/static/blogs';
// import { Badge } from '@/components/ui/badge';
// import { cn } from '@/lib/utils';
// import { useRef } from 'react';
// import { useInView } from 'framer-motion';

// // Duplicate blogs for demo
// const allBlogs = [...blogsTitle];
// const featuredBlog = blogsTitle[0];

// // Generate random gradient colors
// const getRandomGradient = () => {
//   const gradients = [
//     'from-blue-500/20 via-purple-500/20 to-pink-500/20',
//     'from-emerald-500/20 via-teal-500/20 to-sky-500/20',
//     'from-rose-500/20 via-orange-500/20 to-yellow-500/20',
//     'from-indigo-500/20 via-purple-500/20 to-pink-500/20',
//     'from-green-500/20 via-emerald-500/20 to-teal-500/20',
//     'from-pink-500/20 via-rose-500/20 to-red-500/20'
//   ];
//   return gradients[Math.floor(Math.random() * gradients.length)];
// };

// export default function BlogPage() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.3 });

//   return (
//     <div className="container mx-auto px-4 py-12 sm:py-16">
//       {/* Featured Blog */}
//       {/* <div className={cn(
//         "mb-16 transition-all duration-700 delay-200",
//         isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
//       )}> */}
//         {/* <Badge 
//           variant="outline" 
//           className="mb-4 justify-center text-base px-4 py-1 bg-transparent dark:bg-gray-900 dark:border-gray-700"
//         >
//           Featured Post
//         </Badge> */}
//         <Link href={`/blog/${featuredBlog.slug}`}>
//           <Card className="mt-7 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
//             <div className={cn(
//               "bg-gradient-to-r from-primary/30 via-secondary/30 to-primary/30 w-full h-64 rounded-t-xl",
//               "transform transition-transform duration-300 hover:scale-[1.02]"
//             )} />
//             <CardHeader className="p-6">
//               <CardTitle className="text-2xl sm:text-3xl leading-tight mb-2">
//                 {featuredBlog.title}
//               </CardTitle>
//               <CardDescription className="text-base">
//                 {featuredBlog.date}
//               </CardDescription>
//             </CardHeader>
//           </Card>
//         </Link>
//       {/* </div> */}

//       {/* Blog Grid */}
//       <div ref={ref}>
//         <h2 className="text-2xl font-bold py-5">Latest Articles</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {allBlogs.slice(1).map((blog, index) => (
//             <Link href={`/blog/${blog.slug}`} key={`${blog.slug}-${index}`}>
//               {/* <Card className={cn(
//                 "h-full hover:shadow-lg transition-all duration-500 hover:-translate-y-1",
//                 isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
//                 isInView && `delay-[${(index + 1) * 100}ms]`
//               )}> */}
//                <Card className=
//                 "h-full hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
//                 <div className={cn(
//                   "bg-gradient-to-r w-full h-48 rounded-t-xl",
//                   getRandomGradient(),
//                   "transform transition-transform duration-300 hover:scale-[1.02]"
//                 )} />
//                 <CardHeader className="p-5">
//                   <CardTitle className="line-clamp-2 text-xl mb-2">
//                     {blog.title}
//                   </CardTitle>
//                   <CardDescription className="text-sm">
//                     {blog.date}
//                   </CardDescription>
//                 </CardHeader>
//               </Card>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import AllBlogs from '@/components/AllBlogs';
import { fetchAllBlogs } from '@/lib/fetchAllBlogs';
export const dynamic='force-dynamic'

// interface Blog {
//   title: string;
//   excerpt: string;
//   slug: string;
//   thumbnail: string;
//   //createdAt: string;
//   className: string;
//   keywords: string;
//   authername: string;
//   posteddate:string;
//   readtime: string;
// }

// const fetchAllBlogs = async (): Promise<Blog[]> => {
//   const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/get/all`, {
//     cache: 'no-cache',
//     next: { revalidate: 30 },
//   });
//   if (!res.ok) throw new Error('Error fetching blogs');
//   return res.json();
// };

export default async function BlogPage() {
  const blogData = await fetchAllBlogs();
  return <AllBlogs allBlogs={blogData} />;
}