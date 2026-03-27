import { prisma } from "../../db/prisma";
import bcrypt from "bcrypt";
import type { WorkerSignupInput } from "../../zod/workerSignupSchema";

export const create = async (data: WorkerSignupInput) => {
    try {
        if (!data.password) {
            throw new Error("Password is required");
        }

        if (!data.name || !data.phoneNumber || !data.aadharId) {
            throw new Error("Missing required fields");
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const skillsData =
            data.skills && data.skills.length > 0
                ? {
                      create: data.skills.map((skill) => ({
                          skill: {
                              connectOrCreate: {
                                  where: { name: skill },
                                  create: { name: skill },
                              },
                          },
                      })),
                  }
                : undefined;

        const worker = await prisma.worker.create({
            data: {
                name: data.name,
                ...data.email && { email: data.email },
                password: hashedPassword,
                aadharId: data.aadharId,
                age: data.age,
                phoneNumber: data.phoneNumber,
                emergencyContact: data.emergencyContact,
                accountNumber: data.accountNumber,
                upiId: data.upiId,
                gender: data.gender,

                location: {
                    create: {
                        city: data.city,
                        state: data.state,
                        country: data.country,
                    },
                },

                ...(skillsData && { skills: skillsData }),
            },
        });

        return worker;
    } catch (err: any) {
        console.error("Error creating worker:", err);

        throw new Error(err.message || "Failed to create worker");
    }
};

export const workerService = {
    create,
};