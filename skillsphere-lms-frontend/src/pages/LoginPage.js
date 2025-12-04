import React from 'react';
import { Container, Typography, TextField, Button } from '@mui/material';

function LoginPage() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Login</Typography>
      <TextField label="Username" fullWidth sx={{ mb: 2 }} />
      <TextField label="Password" type="password" fullWidth sx={{ mb: 2 }} />
      <Button variant="contained" color="primary">Login</Button>
    </Container>
  );
}

export default LoginPage;
