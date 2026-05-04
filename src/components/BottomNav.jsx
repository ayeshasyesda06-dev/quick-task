import React from 'react';
import { Home, Folder, CheckSquare, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const BottomNav = () => {
  const { currentScreen, navigate } = useAppContext();

  return (
    <div className="bottom-nav">
      <button 
        className={`nav-item ${currentScreen === 'home' ? 'active' : ''}`}
        onClick={() => navigate('home')}
      >
        <Home size={24} />
      </button>
      
      <button 
        className={`nav-item ${currentScreen === 'folders' ? 'active' : ''}`}
        onClick={() => navigate('folders')}
      >
        <Folder size={24} />
      </button>

      <button 
        className={`nav-item ${currentScreen === 'all-tasks' || currentScreen === 'tasks' ? 'active' : ''}`}
        onClick={() => navigate('all-tasks')}
      >
        <CheckSquare size={24} />
      </button>

      <button 
        className={`nav-item ${currentScreen === 'profile' ? 'active' : ''}`}
        onClick={() => navigate('profile')}
      >
        <User size={24} />
      </button>
    </div>
  );
};

export default BottomNav;
