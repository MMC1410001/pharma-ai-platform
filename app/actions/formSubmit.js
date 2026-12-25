"use server"

import { prisma } from "@/lib/prisma";

export default async function formSubmit(data){
    try {
        const submitRes = await prisma.query.create({
            data: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                phone: data.phone,
                query: data.query,
                team: data.team
            }
        })
        return true
    } catch (error) {
        return error.message
    }
}