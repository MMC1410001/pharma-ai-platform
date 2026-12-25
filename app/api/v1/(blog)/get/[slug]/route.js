import { prisma } from "@/lib/prisma";

// for /blog/slug
export const dynamic = 'force-dynamic';
export async function GET(request, { params }) {
  const { slug } = params;
  const post = await prisma.post.findUnique({
    where: { 
      slug: slug,
      status: 'PUBLISHED'
     },
    include: {
      author: {
        select: {
          name: true,
          image: true
        }
      }
    }
  });
  
  if (!post) {
    return new Response('Post not found', { status: 404 });
  }

  const postData = {
    ...post,
    author: {
      name: post.author.name,
      image: post.author.image,
    },
  }
  return new Response(JSON.stringify(post), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}