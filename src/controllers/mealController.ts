import { Request, Response } from "express";

export const getMeal = (req: Request, res: Response) => {
  res.json([{ id: 1, name: "Pizza" }, { id: 2, name: "Burger" }]);
};

export const createMeal = (req: Request, res: Response) => {
  const { name } = req.body;
  res.status(201).json({ id: Date.now(), name });
};
