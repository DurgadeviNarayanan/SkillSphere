import React from 'react';
import { Container, Typography, Button } from '@mui/material';

function EnrollmentPage() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Enroll in a Course</Typography>
      <Button variant="contained" color="primary">Enroll</Button>
    </Container>
  );
}

export default EnrollmentPage;
