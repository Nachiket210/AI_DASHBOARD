import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import ProjectDashboard from './components/ProjectDashboard';
import MainDashboard from './components/MainDashboard';


export default function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login' | 'projects' | 'dashboard'
  const [selectedProject, setSelectedProject] = useState(null);
  const [user, setUser] = useState(null);

  function handleLogin(userData) {
    setUser(userData);
    setCurrentView('projects');
  }

  const handleProjectSelect = (projectId) => {
    setSelectedProject(projectId);
    setCurrentView('dashboard');
  };

  const handleBackToProjects = () => {
    setCurrentView('projects');
    setSelectedProject(null);
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedProject(null);
    setCurrentView('login');
  };

  if (currentView === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentView === 'projects') {
    return (
      <ProjectDashboard 
        user={user} 
        onProjectSelect={handleProjectSelect}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <MainDashboard 
      user={user}
      selectedProject={selectedProject}
      onBackToProjects={handleBackToProjects}
      onLogout={handleLogout}
    />
  );
}
