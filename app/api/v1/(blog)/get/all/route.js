import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic';
// for /blogs/
export async function GET(request) {
    try {
        const posts = await prisma.post.findMany({
            where: {
                status: 'PUBLISHED', 
            },
            select: {
                id: true,
                title: true,
                slug: true,
                content: true,
                thumbnail: true,
                desc: true,
                excerpt: true,
                keywords: true,
                catSlug: true,
                createdAt: true,
                updatedAt: true,
                authorId: true,
                status: true,
                authername:true,
                posteddate:true,
                readtime:true
            }
        });
        return NextResponse.json(posts,
             { status: 200});
    } catch (error) {
        console.error(error.message)
        return NextResponse.json({message: "Couldn't featch posts, issue on api/v1/get/all/route.js"}, { status: 500});
    }
}