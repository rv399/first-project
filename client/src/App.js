import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MockDate from './components/MockDate';
import ConversationStarter from './components/ConversationStarter';
import PersonalityAssessment from './components/PersonalityAssessment';
import RejectionHandling from './components/RejectionHandling';
import CulturalGuidance from './components/CulturalGuidance';
import ConfidenceBuilder from './components/ConfidenceBuilder';
import ProgressTracker from './components/ProgressTracker';
import Navigation from './components/Navigation';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (token) {
      // Verify token and get user data
      fetchUserProfile(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async (token) => {
    try {
      const response = await fetch('/api/auth/profile', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        localStorage.removeItem('token');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
      localStorage.removeItem('token');
    }
    setLoading(false);
  };

  const handleLogin = (userData, token) => {
    setUser(userData);
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-purple-600 text-lg">Loading your dating coach...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100">
        {user && <Navigation user={user} onLogout={handleLogout} />}
        
        <div className="container mx-auto px-4 py-8">
          <Routes>
            {!user ? (
              <>
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register onLogin={handleLogin} />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
              </>
            ) : (
              <>
                <Route path="/" element={<Navigate to="/mock-date" replace />} />
                <Route path="/mock-date" element={<MockDate user={user} />} />
                <Route path="/conversation-starters" element={<ConversationStarter user={user} />} />
                <Route path="/personality-assessment" element={<PersonalityAssessment user={user} />} />
                <Route path="/rejection-handling" element={<RejectionHandling user={user} />} />
                <Route path="/cultural-guidance" element={<CulturalGuidance user={user} />} />
                <Route path="/confidence-builder" element={<ConfidenceBuilder user={user} />} />
                <Route path="/progress-tracker" element={<ProgressTracker user={user} />} />
              </>
            )}
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
