import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Typography, Paper } from '@mui/material';

function QuizPage() {
  const { id } = useParams();
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Quiz for Course #{id}</Typography>
      <Paper elevation={3} sx={{ p: 2 }}>
        <Typography>Q1: What is Java?</Typography>
        <Typography>Q2: What is Spring Boot?</Typography>
      </Paper>
    </Container>
  );
}

export default QuizPage;
