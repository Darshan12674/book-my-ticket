import {  z } from "zod"

export const registerPayloadModel = z.object({
    firstName: z.string().min(2),
    lastName: z.string().nullable().optional(),
    email: z.email(),
    password: z.string().min(6)
})

export const loginPayloadModel = z.object({
    email: z.email(),
    password: z.string().min(6)
})