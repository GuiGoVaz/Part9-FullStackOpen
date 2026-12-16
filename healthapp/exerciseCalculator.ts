export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}
function isNumberArray(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.every((item) => typeof item === "number" && !Number.isNaN(item))
  );
}
const parseArguments2 = (args: string[]): number[] => {
  if (args.length < 4) throw new Error("Not enough arguments");
  const days = args.slice(2).map(Number);

  if (isNumberArray(days)) {
    return days;
  } else {
    throw new Error("Provided values were not numbers!");
  }
};

export const calculateExercises = (input: number[]) => {
  const periodLength: number = input.length - 1;
  let trainingDays: number = 0;
  let hours: number = 0;
  const target: number = input[0];

  for (let i = 1; i < input.length; i++) {
    if (input[i] !== 0) {
      trainingDays += 1;
      hours += input[i];
    }
  }
  const average: number = hours / periodLength;
  const success: boolean = average >= target ? true : false;
  let rating: number = 1;
  let ratingDescription: string = "You need to train more hours";

  if (success) {
    rating = 3;
    ratingDescription = "Very good!";
  } else if (average > target / 2) {
    rating = 2;
    ratingDescription = "Almost there";
  }
  const result: Result = {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
  return result;
};

if (import.meta.main) {
try {
  const input = parseArguments2(process.argv);
  console.log(calculateExercises(input));
} catch (error: unknown) {
  let errorMessage = "Something bad happened.";
  if (error instanceof Error) {
    errorMessage += " Error: " + error.message;
  }
  console.log(errorMessage);
}}
