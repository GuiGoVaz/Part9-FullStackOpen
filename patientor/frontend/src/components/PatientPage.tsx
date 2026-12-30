import { Box, Paper, Stack, Typography } from "@mui/material";
import { Patient, Diagnosis } from "../types";
import { Male, Female } from "@mui/icons-material";
import patientService from "../services/patients";
import EntryDetails from "./EntryDetails";

import { useState, useEffect } from "react";

type PatientPageProps = {
  patientId: string;
  diagnoses: Diagnosis[];
};

const PatientPage = ({ patientId, diagnoses }: PatientPageProps) => {
  const [patient, setPatient] = useState<Patient>(null);

  useEffect(() => {
    const fetchPatient = async () => {
      const patient = await patientService.getById(patientId);
      setPatient(patient);
    };
    void fetchPatient();
  }, [patientId]);

  if (!patient || !diagnoses) {
    return <div>loading data...</div>;
  }
  return (
    <div>
      <h2>
        {patient.name} {patient.gender === "male" && <Male />}{" "}
        {patient.gender === "female" && <Female />}
      </h2>

      <Stack spacing={1} sx={{ mt: 2, maxWidth: 650 }}>
        <Paper
          key={patient.id}
          variant="outlined"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 1.5,
            borderRadius: 2,
            borderColor: "#e2e5e8",
            textDecoration: "none",
            color: "inherit",
            "&:hover": {
              backgroundColor: "#f7f8fa",
              borderColor: "#cfd5db",
            },
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
              ssn: {patient.ssn}
            </Typography>
            <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
              occupation: {patient.occupation}
            </Typography>
            <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
              date of birth: {patient.dateOfBirth}
            </Typography>
          </Box>
        </Paper>
        {patient.entries.length !== 0 && (
          <>
            <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
              entries
            </Typography>
            {patient.entries.map((entry) => (
              <EntryDetails
                entry={entry}
                diagnoses={diagnoses}
                key={entry.id}
              />
            ))}
          </>
        )}
      </Stack>
    </div>
  );
};

export default PatientPage;
