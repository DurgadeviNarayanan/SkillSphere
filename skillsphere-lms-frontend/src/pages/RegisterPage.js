import React from 'react';
import { Container, Typography, TextField, Button } from '@mui/material';

function RegisterPage() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Register</Typography>
      <TextField label="Username" fullWidth sx={{ mb: 2 }} />
      <TextField label="Password" type="password" fullWidth sx={{ mb: 2 }} />
      <TextField label="Role" fullWidth sx={{ mb: 2 }} />
      <Button variant="contained" color="primary">Register</Button>
    </Container>
  );
}

export default RegisterPage;
