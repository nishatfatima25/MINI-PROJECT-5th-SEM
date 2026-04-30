import React, { useState } from 'react';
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
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'careers' | 'counselling' | 'skills'>('home');
  const [showAssessment, setShowAssessment] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);


  // const handleLogin = () => {
  //   // Mock login - in real app this would connect to authentication
  //   const mockUser: User = {
  //     id: '1',
  //     name: 'Alex Johnson',
  //     email: 'alex@student.edu',
  //     assessmentCompleted: false,
  //     careerRecommendations: [],
  //     skillsCompleted: 3,
  //     badges: ['Quick Learner', 'Assessment Champion']
  //   };
  //   setUser(mockUser);
  //   setCurrentView('dashboard');
  // };

  const handleLogin = () => {
  setShowAuth(true);
  };

  const handleAuthSuccess = () => {
  const mockUser: User = {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@student.edu',
    assessmentCompleted: false,
    careerRecommendations: [],
    skillsCompleted: 3,
    badges: ['Quick Learner']
  };

  setUser(mockUser);
  setCurrentView('dashboard');
  setShowAuth(false);
};


  const handleAssessmentComplete = (results: string[]) => {
    if (user) {
      setUser({
        ...user,
        assessmentCompleted: true,
        careerRecommendations: results,
        badges: [...user.badges, 'Assessment Complete']
      });
    }
    setShowAssessment(false);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return user ? (
          <Dashboard 
            user={user} 
            onStartAssessment={() => setShowAssessment(true)}
            onNavigate={setCurrentView}
          />
        ) : null;
      case 'careers':
        return <CareerLibrary onNavigate={setCurrentView} />;
      case 'counselling':
        return <CounsellingBooking onNavigate={setCurrentView} />;
      case 'skills':
        return <SkillDevelopment onNavigate={setCurrentView} user={user} />;
      default:
        return (
          <>
            <Hero onGetStarted={handleLogin} />
            <Features />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header 
        currentView={currentView}
        onNavigate={setCurrentView}
        user={user}
        onLogin={handleLogin}
      />
      
      <main>
        {renderCurrentView()}
      </main>

      <Footer />

      {showAuth && (
    <AuthModal
    onClose={() => setShowAuth(false)}
    onLoginSuccess={handleAuthSuccess}
  />
)}


      {showAssessment && (
        <AssessmentModal
          onComplete={handleAssessmentComplete}
          onClose={() => setShowAssessment(false)}
        />
      )}
    </div>
  );
}

export default App;
