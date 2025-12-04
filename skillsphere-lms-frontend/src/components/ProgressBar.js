import React from 'react';
import { LinearProgress, Typography } from '@mui/material';

function ProgressBar({ value }) {
  return (
    <div>
      <LinearProgress variant="determinate" value={value} sx={{ height: 10, borderRadius: 5 }} />
      <Typography sx={{ mt: 1 }}>{value}% Complete</Typography>
    </div>
  );
}

export default ProgressBar;
