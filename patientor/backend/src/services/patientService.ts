import patients from "../../data/patients.ts";
import type { Patient, noSsnPatient, NewPatient } from "../types.ts";
import { v1 as uuid } from "uuid";

const getNoSsnPatients = (): noSsnPatient[] => {
  return patients.map(
    ({ id, name, dateOfBirth, gender, occupation, entries }) => ({
      id,
      name,
      dateOfBirth,
      gender,
      occupation,
      entries,
    }),
  );
};

const getPatients = (): Patient[] => {
  return patients;
};
const getPatientById = (id: string): Patient | undefined => {
  const p = patients.find((p) => p.id === id);
  return p;
};

const addPatient = (entry: NewPatient): Patient => {
  const id: string = uuid();
  const newPatient = {
    id,
    ...entry,
  };

  patients.push(newPatient);
  return newPatient;
};

export default {
  getNoSsnPatients,
  getPatients,
  getPatientById,
  addPatient,
};
