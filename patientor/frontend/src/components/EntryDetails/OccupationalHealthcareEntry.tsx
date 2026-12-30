import { Healing } from "@mui/icons-material";
import { Diagnosis, type OccupationalHealthcareEntry } from "../../types";
import { Box, Paper, Typography } from "@mui/material";

type EntryDetailsProps = {
  entry: OccupationalHealthcareEntry;
  diagnoses: Diagnosis[];
};

const OccupationalHealthcareEntry = ({
  entry,
  diagnoses,
}: EntryDetailsProps) => {
  console.log("hello");
  return (
    <>
      <Paper
        key={entry.id}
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
            {entry.date} <Healing /> {entry.employerName}
          </Typography>
          <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
            <em>{entry.description}</em>
          </Typography>

          <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
            diagnose by {entry.specialist}
          </Typography>
          {entry.sickLeave && (
            <>
              <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                sick leave:
              </Typography>
              <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                - start: {entry.sickLeave.startDate}
              </Typography>
              <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                - end: {entry.sickLeave.endDate}
              </Typography>
            </>
          )}
          <ul>
            {entry.diagnosisCodes &&
              entry.diagnosisCodes.map((diagnosis) => (
                <li key={diagnosis}>
                  <Box>
                    <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
                      {diagnosis}{" "}
                      {diagnoses.find((d) => d.code === diagnosis).name}
                    </Typography>
                  </Box>
                </li>
              ))}
          </ul>
        </Box>
      </Paper>
    </>
  );
};
export default OccupationalHealthcareEntry;
