import express, { Application, Request, Response } from "express";
import userRoutes from "./routes/userRoutes";
import mealRoutes from "./routes/mealRoutes";

const app: Application = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/meals", mealRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Express + TypeScript API 🚀");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
