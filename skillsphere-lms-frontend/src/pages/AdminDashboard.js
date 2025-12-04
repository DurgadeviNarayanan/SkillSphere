import React from 'react';
import { Container, Typography } from '@mui/material';

function AdminDashboard() {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>Admin Dashboard</Typography>
      <Typography>Welcome, Admin! View analytics and manage users/courses here.</Typography>
    </Container>
  );
}

export default AdminDashboard;
