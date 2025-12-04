import React from 'react';
import { Container, Typography } from '@mui/material';

function StudentDashboard() {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>Student Dashboard</Typography>
      <Typography>Welcome, Student! View your courses, progress, and certificates here.</Typography>
    </Container>
  );
}

export default StudentDashboard;
