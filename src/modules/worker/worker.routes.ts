import express from "express";
import { signup } from "./worker.controller";

const router = express.Router();

router.post("/signup", signup);

export default router;