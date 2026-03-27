import type { worker } from "node:cluster";
import * as z from "zod";

export const workerSignupSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address").optional(),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    aadharId: z.string().min(12, "Aadhar ID must be 12 digits").max(12, "Aadhar ID must be 12 digits"),
    age: z.number().int().min(18, "Age must be at least 18").max(65, "Age must be less than or equal to 65"),
    phoneNumber: z.string().min(10, "Phone number must be at least 10 digits").max(15, "Phone number must be less than or equal to 15 digits"),
    skills: z.array(z.string()).min(1),
    gender: z.enum(["MALE", "FEMALE", "OTHER"]),
    emergencyContact: z.string().min(10, "Emergency contact must be at least 10 digits").max(15, "Emergency contact must be less than or equal to 15 digits"),
    accountNumber: z.string().min(9, "Account number must be at least 9 digits").max(18, "Account number must be less than or equal to 18 digits"),
    upiId: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string()
})

export type WorkerSignupInput = z.infer<typeof workerSignupSchema>;