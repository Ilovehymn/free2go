import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { NavBar } from './components/NavBar';
import { EncounterOverlay } from './components/EncounterOverlay';
import { AppState } from './types';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';

// Lazy load pages
const Dashboard = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
const Onboarding = lazy(() => import('./pages/Onboarding').then(module => ({ default: module.Onboarding })));
const Heatmap = lazy(() => import('./pages/Heatmap').then(module => ({ default: module.Heatmap })));
const LegalLibrary = lazy(() => import('./pages/LegalLibrary').then(module => ({ default: module.LegalLibrary })));
const Community = lazy(() => import('./pages/Community').then(module => ({ default: module.Community })));
const Profile = lazy(() => import('./pages/Profile').then(module => ({ default: module.Profile })));

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.DASHBOARD);
  const [encounterOpen, setEncounterOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
    }
  }, [isDarkMode]);

  const handleOnboardingComplete = () => {
    setCurrentState(AppState.DASHBOARD);
  };

  const renderContent = () => {
    switch (currentState) {
      case AppState.DASHBOARD:
        return (
          <Dashboard
            onStartEncounter={() => setEncounterOpen(true)}
            onNavigateToMap={() => setCurrentState(AppState.MAP)}
            onNavigateToProfile={() => setCurrentState(AppState.PROFILE)}
          />
        );
      case AppState.MAP:
        return <Heatmap />;
      case AppState.LIBRARY:
        return <LegalLibrary />;
      case AppState.COMMUNITY:
        return <Community />;
      case AppState.PROFILE:
        return (
          <Profile
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          />
        );
      default:
        return (
          <Dashboard
            onStartEncounter={() => setEncounterOpen(true)}
            onNavigateToMap={() => setCurrentState(AppState.MAP)}
            onNavigateToProfile={() => setCurrentState(AppState.PROFILE)}
          />
        );
    }
  };

  if (currentState === AppState.ONBOARDING) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <AuthProvider>
      <div className="min-h-screen text-slate-100 font-sans selection:bg-blue-500/30">

        {/* Main Content Render */}
        <main className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-black/10 backdrop-blur-[2px]">
          <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-slate-400">Loading...</div>}>
            {renderContent()}
          </Suspense>
        </main>

        {/* Global Encounter Overlay */}
        <EncounterOverlay
          isOpen={encounterOpen}
          onClose={() => setEncounterOpen(false)}
        />

        {/* Bottom Navigation */}
        <NavBar
          currentTab={currentState}
          onTabChange={setCurrentState}
          onTriggerEncounter={() => setEncounterOpen(true)}
        />

      </div>
    </AuthProvider>
  );
};

export default App;