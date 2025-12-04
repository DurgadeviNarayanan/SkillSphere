import React from 'react';
import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player';
import { Container, Typography } from '@mui/material';

function VideoPlayerPage() {
  const { id } = useParams();
  const videoUrl = `https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4`;

  return (
    <Container>
      <Typography variant="h5" gutterBottom>Course Video #{id}</Typography>
      <ReactPlayer url={videoUrl} controls width="100%" height="360px" />
    </Container>
  );
}

export default VideoPlayerPage;
