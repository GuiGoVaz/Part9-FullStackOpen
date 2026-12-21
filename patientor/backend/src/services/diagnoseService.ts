import diagnoses from '../../data/diagnoses.ts';
import type { Diagnose } from '../types.ts'; 

const getDiagnoses = ():Diagnose[] => {
  return diagnoses;
};



const addDiagnoses = () => {
  return null;
};

export default {
  getDiagnoses,
  addDiagnoses
};