import React from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import ScreenContainer from './components/ScreenContainer';
import FoldersScreen from './screens/FoldersScreen';
import TasksScreen from './screens/TasksScreen';
import ProfileScreen from './screens/ProfileScreen';
import HomeScreen from './screens/HomeScreen';
import AllTasksScreen from './screens/AllTasksScreen';

const AppContent = () => {
  const { currentScreen } = useAppContext();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'folders':
        return <FoldersScreen />;
      case 'tasks':
        return <TasksScreen />;
      case 'all-tasks':
        return <AllTasksScreen />;
      case 'profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <ScreenContainer>
      {renderScreen()}
    </ScreenContainer>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
