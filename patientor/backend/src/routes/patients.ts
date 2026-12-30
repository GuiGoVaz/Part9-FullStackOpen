import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import patientService from "../services/patientService.ts";
import { NewPatientSchema, type NewPatient, type Patient } from "../types.ts";
import { z } from "zod";

const router = express.Router();

const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

const errorMiddleware = (
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (error instanceof z.ZodError) {
    console.log({ error: error.issues });
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

router.get("/", (_req, res) => {
  const data = patientService.getNoSsnPatients();
  res.send(data);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const data = patientService.getPatientById(id);
  if (!data) {
    res.json(`Patient with id "${id}" not found`);
  }
  res.send(data);
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
  },
);

router.post(
  "/:id/entries",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
  },
);

router.use(errorMiddleware);
export default router;
