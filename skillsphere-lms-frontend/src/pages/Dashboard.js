import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>SkillSphere LMS Dashboard</Typography>
      <Button component={Link} to="/courses" variant="contained" color="primary" sx={{ m: 1 }}>Course Catalog</Button>
      <Button component={Link} to="/enroll" variant="contained" color="secondary" sx={{ m: 1 }}>Enroll</Button>
      <Button component={Link} to="/certificate/1" variant="contained" color="success" sx={{ m: 1 }}>Certificate</Button>
    </Container>
  );
}

export default Dashboard;
