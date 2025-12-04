import React from 'react';
import { Button } from '@mui/material';

function CertificateDownloadButton({ courseId }) {
  const handleDownload = () => {
    // Placeholder for download logic
    alert(`Downloading certificate for course ${courseId}`);
  };

  return (
    <Button variant="contained" color="success" onClick={handleDownload}>
      Download Certificate
    </Button>
  );
}

export default CertificateDownloadButton;
