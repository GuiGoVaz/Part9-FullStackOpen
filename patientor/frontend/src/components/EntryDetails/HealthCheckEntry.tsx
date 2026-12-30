import { Favorite, MonitorHeart } from "@mui/icons-material";
import { Diagnosis, type HealthCheckEntry } from "../../types";
import { Box, Paper, Typography } from "@mui/material";

type EntryDetailsProps = {
  entry: HealthCheckEntry;
  diagnoses: Diagnosis[];
};

const HealthCheckEntry = ({ entry, diagnoses }: EntryDetailsProps) => {
  console.log("hi");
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
            {entry.date} <MonitorHeart />
          </Typography>
          <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
            <em>{entry.description}</em>
          </Typography>
          <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
            {entry.healthCheckRating === 0 && <Favorite color="success" />}
            {entry.healthCheckRating === 1 && (
              <Favorite sx={{ color: "#eab308" }} />
            )}
            {entry.healthCheckRating === 2 && <Favorite color="warning" />}
            {entry.healthCheckRating === 3 && <Favorite color="error" />}
          </Typography>
          <Typography sx={{ fontWeight: 600, color: "#1a1a1a" }}>
            diagnose by {entry.specialist}
          </Typography>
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
export default HealthCheckEntry;
