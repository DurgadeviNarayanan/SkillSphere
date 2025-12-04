import React from 'react';
import { Container, Typography, Button, TextField } from '@mui/material';

function PaymentPage() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Payment</Typography>
      <TextField label="Amount" type="number" fullWidth sx={{ mb: 2 }} />
      <Button variant="contained" color="primary">Pay Now</Button>
    </Container>
  );
}

export default PaymentPage;
