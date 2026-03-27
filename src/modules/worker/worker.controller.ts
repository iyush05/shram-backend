import type { Request, Response } from "express";
import { workerSignupSchema } from "../../zod/workerSignupSchema";
import { workerService } from "./worker.service";

export const signup = async (req: Request, res: Response) => {
    try {
        const parsed = workerSignupSchema.safeParse(req.body);

        if (!parsed.success) {
            res.status(400).json({ error: parsed.error });
            return;
        }

        const worker = await workerService.create(parsed.data);

        res.status(201).json({
            success: true,
            data: worker
        });
    } catch (err) {
        res.status(400).json({ error: err})
    }
}

    