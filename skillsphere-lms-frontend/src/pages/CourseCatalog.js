import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCourses } from '../store/courseSlice';
import { Container, Grid, Card, CardContent, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const mockCourses = [
  { id: 1, title: 'Java Basics', description: 'Learn Java from scratch.' },
  { id: 2, title: 'Spring Boot', description: 'Build REST APIs with Spring Boot.' },
  { id: 3, title: 'ReactJS', description: 'Frontend development with React.' },
];

function CourseCatalog() {
  const dispatch = useDispatch();
  const courses = useSelector(state => state.course.courses);

  useEffect(() => {
    dispatch(setCourses(mockCourses));
  }, [dispatch]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>Course Catalog</Typography>
      <Grid container spacing={2}>
        {courses.map(course => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{course.title}</Typography>
                <Typography>{course.description}</Typography>
                <Button component={Link} to={`/video/${course.id}`} variant="outlined" sx={{ mt: 2 }}>Watch Video</Button>
                <Button component={Link} to={`/quiz/${course.id}`} variant="contained" sx={{ mt: 2, ml: 1 }}>Take Quiz</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default CourseCatalog;
