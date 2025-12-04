import React from 'react';
import { Container, Typography, LinearProgress } from '@mui/material';

function ProgressPage() {
  // Example progress data
  const progress = 75;
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Course Progress</Typography>
      <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
      <Typography sx={{ mt: 2 }}>{progress}% Complete</Typography>
    </Container>
  );
}

export default ProgressPage;
