import { cn } from "@/lib/utils"
import { Clock } from "lucide-react";
import Image from "next/image"
import Link from "next/link"

type AllBlogProps = {
 title: string, 
 excerpt:string, slug:string, image:string, className:string, keywords:string,posteddate:string,readtime:string
};

const BlogCard = (params:AllBlogProps) => {
  return (
  //   <Link href={`/blog/${params.slug}`} className={cn("w-full rounded-lg p-2 border border-zinc-600/10 bg-white text-white space-y-2", params.className)}>
  //       <div className="image_wrapper relative">
  //         {params.image && <Image className="rounded-md mx-auto w-full object-cover" src={params.image} alt={params.title} width={300} height={180} />}
  //       </div>
  //       <h4 className="px-6 text-center text-xl font-extrabold ">{params.title}</h4>
  //       <p className="text-sm ">{params.excerpt}</p>
  //       {/* <span className="text-xs"><p>Published on:</p> {new Date(params.posteddate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
  //        <span className="text-xs"><Clock /><p>Max Read Time:</p> {params.authername}</span> */}
  // <div className="px-3 flex justify-between text-xs">
  //   <span>
  //     <p>Published on:</p>
  //     {new Date(params.posteddate).toLocaleDateString('en-IN', {
  //       day: 'numeric',
  //       month: 'short',
  //       year: 'numeric',
  //     })}
  //   </span>

  //   <span className="flex items-center gap-1">
  //     <Clock />
  //     <p>Max Read Time:</p> {params.readtime}
  //   </span>
  // </div>
  //   </Link>
  <Link
  href={`/blog/${params.slug}`}
  className={cn(
    "w-full rounded-lg border border-zinc-600/10 bg-white text-black space-y-3 p-3 sm:p-4 md:p-6 shadow-sm hover:shadow-md transition dark:bg-neutral-800  border-gray-200 dark:border-neutral-700 dark:text-white",
    params.className
  )}
>
  {/* Image */}
  <div className="image_wrapper relative w-full h-[180px] sm:h-[220px] md:h-[250px] lg:h-[280px]">
    {params.image && (
      <Image
        className="rounded-md object-fill w-full h-full"
        src={params.image}
        alt={params.title}
        width={300}
        height={180}
      />
    )}
  </div>

  {/* Title */}
  <h4 className="text-lg sm:text-xl md:text-2xl font-bold text-center">
    {params.title}
  </h4>

  {/* Excerpt */}
  <p className="text-sm sm:text-base text-gray-700 px-2 sm:px-4">{params.excerpt}</p>

  {/* Footer: Published Date & Read Time */}
<div className="flex flex-col sm:flex-row justify-between sm:items-center text-xs sm:text-sm text-gray-600 px-2 sm:px-4 gap-2 sm:gap-0 border-t pt-4 mt-6 dark:text-white">
  {/* Published on */}
  <div className="text-center md:text-left">
    <p className="font-medium">Published on:</p>
    <p>
      {new Date(params.posteddate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}
    </p>
  </div>

  {/* Divider for small screens (optional) */}
  <div className="sm:hidden h-px bg-gray-300 w-full my-1 dark:bg-white" />

  {/* Read Time */}
  <div className="flex items-center gap-2 text-center sm:text-right self-center dark:text-white">
    <Clock className="w-4 h-4" />
    <p>Max Read Time: {params.readtime}</p>
  </div>
</div>


</Link>

  )
}

export default BlogCard