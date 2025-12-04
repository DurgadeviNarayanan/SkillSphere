import React from 'react';
import { Card, CardContent, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{course.title}</Typography>
        <Typography>{course.description}</Typography>
        <Button component={Link} to={`/video/${course.id}`} variant="outlined" sx={{ mt: 2 }}>Watch Video</Button>
        <Button component={Link} to={`/quiz/${course.id}`} variant="contained" sx={{ mt: 2, ml: 1 }}>Take Quiz</Button>
      </CardContent>
    </Card>
  );
}

export default CourseCard;
