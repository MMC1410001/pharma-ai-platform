'use client'
import BlogCard from '@/components/BlogCard';
import { cn } from '@/lib/utils';
import { useInView } from 'framer-motion';
import { Link, Clock } from 'lucide-react';
import { Key, useRef } from 'react';
import Image from "next/image"
import { useRouter } from 'next/navigation';

export const dynamic = "force-dynamic"

interface Blog {
  title: string;
  excerpt: string;
  slug: string;
  thumbnail: string;
  //createdAt: string;
  className: string;
  keywords: string;
  authername: string;
  posteddate:string;
  readtime: string;
}
interface AllBlogsProps {
  allBlogs: Blog[];
}
// export default function BlogPage() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.3 });

//   return (

//   );
// }
const AllBlogs: React.FC<AllBlogsProps> = ({ allBlogs }) => {
  const ref = useRef(null);
   const router = useRouter();
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const featuredBlog = allBlogs[0];
   const handleClick = () => {
    router.push(`/blog/${featuredBlog.slug}`);
  };
  return (
    <>
    {/* <section className='p-8 bg-gray-100'> */}
      {/* {JSON.stringify(allBlogs)} */}
      {/* <div className="container mx-auto px-4 py-12 sm:py-16">
        <h1 className='text-center py-12 text-black'>Blogs</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          {allBlogs.map((blog,index) => (
            <BlogCard 
                  className={"text-black"}
                  key={index}
                  title={blog.title}
                  image={blog.thumbnail}
                  excerpt={blog.excerpt}
                  slug={blog.slug}
                  posteddate={blog.posteddate}
                  keywords={blog.keywords}
                  readtime={blog.readtime}/>
          ))}
        </div>
          </div> */}
    {/* </section> */}
    <section>
  <div className="container mt-10 w-10/12 mx-auto px-4 py-12 sm:py-16">

    {/* Featured Blog */}
    {/* <div className="flex justify-center mb-10"> */}
      {/* <div className="w-full sm:w-11/12 md:w-3/4 lg:w-2/3"> */}
      {/* <div className="w-full sm:w-11/12 md:w-3/4 lg:w-3/4 shadow-md border rounded-xl p-4 bg-white"> */}
{/* 
        <BlogCard 
          className="text-black"
          key={0}
          title={featuredBlog.title}
          image={featuredBlog.thumbnail}
          excerpt={featuredBlog.excerpt}
          slug={featuredBlog.slug}
          posteddate={featuredBlog.posteddate}
          keywords={featuredBlog.keywords}
          readtime={featuredBlog.readtime}
        /> */}
      {/* </div>
    </div> */}
<div className="flex justify-center mb-10 px-2">
      <button
        onClick={handleClick}
        className="w-full sm:w-11/12 md:w-5/6 lg:w-2/3 text-left shadow-md border rounded-xl bg-white hover:shadow-lg transition"
      >
        <div className="rounded-lg border border-zinc-600/10 bg-white text-black space-y-4 p-3 dark:bg-neutral-800  border-gray-200 dark:border-neutral-700 dark:text-white sm:p-4 md:p-6">
          {/* Image */}
          <div className="relative w-full h-[200px] sm:h-[280px] md:h-[320px] lg:h-[380px]">
            {featuredBlog.thumbnail && (
              <Image
                src={featuredBlog.thumbnail}
                alt={featuredBlog.title}
                fill
                className="rounded-md object-fill"
                priority
              />
            )}
          </div>

          {/* Title */}
          <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-center px-2 sm:px-4">
            {featuredBlog.title}
          </h4>

          {/* Excerpt */}
          <p className="text-sm sm:text-base text-gray-700 px-2 sm:px-4">
            {featuredBlog.excerpt}
          </p>

          {/* Footer */}
  {/* <div className="flex justify-between items-start sm:items-center text-xs sm:text-sm text-gray-600 px-2 sm:px-4 pb-2">
  <span className="text-left">
    <p className="font-medium">Published on:</p>
    <p>
      {new Date(featuredBlog.posteddate).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })}
    </p>
  </span>

  <span className="flex items-center gap-1 text-right">
    <Clock className="w-4 h-4" />
    <p>Max Read Time: {featuredBlog.readtime}</p>
  </span>
</div> */}
<div className="flex flex-col sm:flex-row justify-between sm:items-center text-xs sm:text-sm text-gray-600 dark:text-white px-2 sm:px-4 gap-2 sm:gap-0 border-t pt-4 mt-6">
  {/* Published on */}
  <div className="text-center md:text-left">
    <p className="font-medium">Published on:</p>
    <p>
      {new Date(featuredBlog.posteddate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}
    </p>
  </div>

  {/* Divider for small screens (optional) */}
  <div className="sm:hidden h-px bg-gray-300 w-full my-1" />

  {/* Read Time */}
  <div className="flex items-center gap-2 text-center dark:text-white sm:text-right self-center">
    <Clock className="w-4 h-4" />
    <p>Max Read Time: {featuredBlog.readtime}</p>
  </div>
</div>


        </div>
      </button>
    </div>
    {/* Blog Grid */}
    <div ref={ref}>
      <h2 className="text-2xl font-bold py-5 text-center">Latest Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {allBlogs.slice(1).map((blog, index) => (
          <BlogCard 
            className="text-black"
            key={index}
            title={blog.title}
            image={blog.thumbnail}
            excerpt={blog.excerpt}
            slug={blog.slug}
            posteddate={blog.posteddate}
            keywords={blog.keywords}
            readtime={blog.readtime}
          />
        ))}
      </div>
    </div>

  </div>
</section>

    </>
  );
};

export default AllBlogs;