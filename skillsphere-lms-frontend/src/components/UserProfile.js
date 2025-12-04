import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

function UserProfile({ user }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{user?.username || 'User'}</Typography>
        <Typography>Role: {user?.role || 'Student'}</Typography>
      </CardContent>
    </Card>
  );
}

export default UserProfile;
