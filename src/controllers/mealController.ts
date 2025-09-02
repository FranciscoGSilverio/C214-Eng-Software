import { Request, Response } from "express";

let meals = [
  { id: 1, name: "Pizza" },
  { id: 2, name: "Burger" },
];

export const getMeals = (req: Request, res: Response) => {
  res.json(meals);
};

export const createMeal = (req: Request, res: Response) => {
  const { name } = req.body;
  // retirei a condicional, ocasionando em um regressão no código
  // if (!name) return res.status(400).json({ error: "Name is required" });

  const newMeal = { id: Date.now(), name };
  meals.push(newMeal);
  res.status(201).json(newMeal);
};

export const getMealById = (req: Request, res: Response) => {
  const meal = meals.find((m) => m.id === Number(req.params.id));
  if (!meal) return res.status(404).json({ error: "Meal not found" });
  res.json(meal);
};

export const deleteMeal = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const index = meals.findIndex((m) => m.id === id);
  if (index === -1) return res.status(404).json({ error: "Meal not found" });
  meals.splice(index, 1);
  res.status(204).send();
};
