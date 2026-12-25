// lib/fetchAllBlogs.ts

// Define the Blog type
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

export const fetchAllBlogs = async (): Promise<Blog[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/get/all`, {
    cache: 'no-store', // ⬅️ always fresh; or use: next: { revalidate: 30 }
  });

  if (!res.ok) throw new Error('Failed to fetch blogs');
  return res.json();
};