import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Button } from '@mui/material';

function CertificatePage() {
  const { id } = useParams();
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Certificate for Course #{id}</Typography>
      <Button variant="contained" color="success">Download Certificate</Button>
    </Container>
  );
}

export default CertificatePage;
