// import { notFound} from 'next/navigation';
// import { blogsNewContent } from '@/static/blogs'; 

// const blogs = {
//   'future-of-enterprise-ai': {
//     title: 'The Future of Enterprise AI',
//     content: `
//       Enterprise AI is evolving rapidly, transforming how businesses operate and make decisions. 
//       This article explores the latest trends and future predictions for AI in enterprise environments.
      
//       Key areas we'll explore:
//       - Automated decision-making
//       - Natural language processing
//       - Computer vision applications
//       - Predictive analytics
//     `,
//     date: 'March 15, 2025'
//   },
//   'secure-ai-implementation': {
//     title: 'Implementing Secure AI in Regulated Industries',
//     content: `
//       Security and compliance are paramount when implementing AI in regulated industries. 
//       Learn about best practices and frameworks for secure AI deployment.
      
//       Topics covered:
//       - Data encryption
//       - Access control
//       - Audit trails
//       - Compliance frameworks
//     `,
//     date: 'March 10, 2025'
//   },
//   'multi-agent-systems': {
//     title: 'Understanding Multi-Agent AI Systems',
//     content: `
//       Multi-agent systems represent the next evolution in AI technology. 
//       Discover how multiple AI agents can work together to solve complex enterprise challenges.
      
//       Key concepts:
//       - Agent communication
//       - Task distribution
//       - Conflict resolution
//       - System optimization
//     `,
//     date: 'March 5, 2025'
//   }
// };

// // export default function BlogPost({ params }: { params: { slug: string } }) {
// //   const post = blogs[params.slug as keyof typeof blogs];
  
// //   if (!post) {
// //     notFound();
// //   }

// //   return (
// //     <article className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
// //       <h1 className="mb-4">{post.title}</h1>
// //       <p className="text-muted-foreground mb-8">{post.date}</p>
// //       <div className="prose dark:prose-invert max-w-none">
// //         {post.content.split('\n').map((paragraph, index) => (
// //           <p key={index} className="mb-4">{paragraph}</p>
// //         ))}
// //       </div>
// //     </article>
// //   );
// // }

// export default function BlogPost({ params }: { params: { slug: string } }) {
//   const post = blogsNewContent[params.slug as keyof typeof blogsNewContent];

//   if (!post || !post.component) {
//     notFound();
//   }

//   return (
//     <article className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">
//       {/* <h1 className="mb-4 capitalize">{params.slug.replace(/-/g, ' ')}</h1> */}
//       {/* <p className="text-muted-foreground mb-8">{post.date}</p> */}
//       <div className="prose dark:prose-invert max-w-none">
//         {post.component}
//       </div>
//     </article>
//   );
// }

import BlogContent from '@/components/BlogContent';
import { notFound } from 'next/navigation';

type SingleBlogProps = {
  params: {
    slug: string;
  };
};

const fetchSingleBlog = async (slug: string) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/get/${slug}`, {
    next: { revalidate: 30 }, // REMOVE cache: 'no-store'
  });
  if (!res.ok) notFound();
  return res.json();
};


export default async function SingleBlog({ params }: SingleBlogProps) {
  const blogData = await fetchSingleBlog(params.slug);

//   const parser = new DOMParser();
//   const doc = parser.parseFromString(blogData.content, 'text/html');
//   const h1Elements = doc.querySelectorAll('h1');

//   const headingsArray = Array.from(h1Elements).map((h1, index) => {
//     const slug = h1.textContent?.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '') ?? `heading-${index}`;
//     h1.id = slug;
//     return slug;
//   });

  // Replace blog content with headings containing id
  //const updatedContent = doc.body.innerHTML;

  //return <BlogContent content={blogData} headings={headingsArray} />;
  return <BlogContent content={blogData}/>;
}

