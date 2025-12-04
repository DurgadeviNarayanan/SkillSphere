import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CourseCatalog from './pages/CourseCatalog';
import VideoPlayerPage from './pages/VideoPlayerPage';
import QuizPage from './pages/QuizPage';
import EnrollmentPage from './pages/EnrollmentPage';
import CertificatePage from './pages/CertificatePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/courses" element={<CourseCatalog />} />
        <Route path="/video/:id" element={<VideoPlayerPage />} />
        <Route path="/quiz/:id" element={<QuizPage />} />
        <Route path="/enroll" element={<EnrollmentPage />} />
        <Route path="/certificate/:id" element={<CertificatePage />} />
      </Routes>
    </Router>
  );
}

export default App;
