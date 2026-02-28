import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import HomePage from './pages/HomePage';
import CameraPage from './pages/CameraPage';
import AdminPage from './pages/AdminPage';
import './App.css';

function App() {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" reverseOrder={false} />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/camera/:sessionId" element={<CameraPage apiUrl={API_URL} />} />
          <Route path="/admin" element={<AdminPage apiUrl={API_URL} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
