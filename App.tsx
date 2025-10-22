import React, { useState, useEffect } from 'react';
import Header from './components/Sidebar';
import CommandCenter from './screens/CommandCenter';
import CaseHistory from './screens/CaseHistory';
import ExecutiveDashboard from './screens/ExecutiveDashboard';
import DataServiceTest from './DataServiceTest';
import { Screen, Notification as NotificationType } from './types';
import Notification from './components/Notification';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.CommandCenter);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [notifications, setNotifications] = useState<NotificationType[]>([]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'light' ? 'dark' : 'light');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const addNotification = (notification: Omit<NotificationType, 'id'>) => {
    const newNotification = { ...notification, id: Date.now() };
    setNotifications(prev => [...prev, newNotification]);
  };

  const removeNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.CommandCenter:
        return <CommandCenter addNotification={addNotification} />;
      case Screen.CaseHistory:
        return <CaseHistory />;
      case Screen.ExecutiveDashboard:
        return <ExecutiveDashboard />;
      default:
        // Mostrar componente de prueba por defecto
        return <DataServiceTest />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-sans">
      <Header 
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="transition-colors duration-300">
        {renderScreen()}
      </main>
      <div className="fixed top-20 right-4 z-50 w-full max-w-sm space-y-3">
        {notifications.map(n => (
            <Notification key={n.id} notification={n} onDismiss={removeNotification} />
        ))}
      </div>
    </div>
  );
};

export default App;
