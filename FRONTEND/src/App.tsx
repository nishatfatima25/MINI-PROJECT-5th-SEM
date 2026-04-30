import React, { useState } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { AssessmentModal } from './components/AssessmentModal';
import { Dashboard } from './components/Dashboard';
import { CareerLibrary } from './components/CareerLibrary';
import { CounsellingBooking } from './components/CounsellingBooking';
import { SkillDevelopment } from './components/SkillDevelopment';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { ChatBot } from './components/ChatBot'; 
import api from './api/api';

type User = {
  id: string;
  name: string;
  email: string;
  assessmentCompleted: boolean;
  careerRecommendations: string[];
  skillsCompleted: number;
  badges: string[];
};

function App() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [showAssessment, setShowAssessment] = useState(false);

  const handleGetStarted = () => {
    user ? navigate('/dashboard') : setShowAuth(true);
  };

  const handleAuthSuccess = async () => {
    const res = await api.get('/api/dashboard/me', { withCredentials: true });
    setUser(res.data);
    setShowAuth(false);
    navigate('/dashboard');
  };

  const refreshDashboard = async () => {
    const res = await api.get('/api/dashboard/me', { withCredentials: true });
    setUser(res.data);
    setShowAssessment(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header user={user} onLogin={() => setShowAuth(true)} onNavigate={navigate} />

      <main>
        <Routes>
          <Route path="/" element={<><Hero onGetStarted={handleGetStarted} /><Features /></>} />

          <Route
            path="/dashboard"
            element={user ? (
              <Dashboard
                user={user}
                onStartAssessment={() => setShowAssessment(true)}
                onNavigate={(v) => navigate(`/${v}`)}
              />
            ) : <Navigate to="/" />}
          />

          <Route path="/careers" element={user ? <CareerLibrary onNavigate={navigate} /> : <Navigate to="/" />} />
          <Route path="/counselling" element={user ? <CounsellingBooking onNavigate={navigate} /> : <Navigate to="/" />} />
          <Route path="/skills" element={user ? <SkillDevelopment user={user} onNavigate={navigate} /> : <Navigate to="/" />} />

          <Route
            path="/chatbot"
            element={
              user ? (
                <div className="max-w-4xl mx-auto px-4 py-8">
                  <ChatBot />
                </div>
              ) : (
                <Navigate to="/" />
              )
            }
          />
        </Routes>
      </main>

      <Footer />

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLoginSuccess={handleAuthSuccess} />}
      {showAssessment && <AssessmentModal onComplete={refreshDashboard} onClose={() => setShowAssessment(false)} />}
    </div>
  );
}

export default App;
