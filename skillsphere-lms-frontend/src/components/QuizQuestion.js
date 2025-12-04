import React from 'react';
import { Paper, Typography } from '@mui/material';

function QuizQuestion({ question }) {
  return (
    <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
      <Typography>{question}</Typography>
    </Paper>
  );
}

export default QuizQuestion;
