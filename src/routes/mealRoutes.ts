import { Router } from "express";
import { getMeal, createMeal } from "../controllers/mealController";

const router = Router();

router.get("/", getMeal);
router.post("/", createMeal);

export default router;
