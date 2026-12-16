import express from "express";
import type { Request, Response } from "express";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

const app = express();
app.use(express.json());

app.get("/hello", (_req: Request, res: Response) => {
  res.send("Hello Full Stack!");
});

app.get("/bmi", (req: Request, res: Response) => {
  const height = Number(req.query.height);
  const weight = Number(req.query.weight);
  if (!height || !weight || isNaN(height) || isNaN(weight)) {
    return res.status(400).json({
      error: "malformatted parameters",
    });
  }
  const result = {
    weight,
    height,
    bmi: calculateBmi(height, weight),
  };

  return res.json(result);
});

app.post('/exercises', (req, res) => {
   // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment 
  const { daily_exercises, target } = req.body;
  if (!daily_exercises || target === undefined) {
    return res.status(400).json({ error: 'parameters missing' });
  }
  if (!Array.isArray(daily_exercises) || daily_exercises.some((d) => Number.isNaN(Number(d)))|| isNaN(Number(target))) {
  return res.status(400).json({ error: 'malformatted parameters' });
}
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment 
  const input=[target,...daily_exercises];
// eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const result = calculateExercises(input);
  return res.json( result );
});

const PORT = 3000;


app.listen(PORT, () => { 
  console.log(`Server running on port ${PORT}`);
});

