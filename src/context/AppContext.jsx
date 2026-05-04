import React, { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

const defaultData = {
  theme: 'dark',
  user: {
    name: 'M Hassan',
    professionalTitle: 'User',
    avatar: null,
    username: 'hassan123',
    email: 'hassan@email.com',
    language: 'English',
    birthday: 'Jan 1, 2000'
  },
  folders: [
    {
      id: 'f1',
      name: 'Personal',
      color: '#FF6B6B',
      icon: 'User',
      lastAccessed: Date.now(),
      isFavorite: false,
      tasks: [
        { id: 't1', text: 'Update planner', completed: false, isFavorite: false, time: '09:00', priority: 'High' }
      ]
    }
  ]
};

export const AppProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('quick-task-v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return defaultData;
      }
    }
    return defaultData;
  });

  const [currentScreen, setCurrentScreen] = useState('home');
  const [activeFolderId, setActiveFolderId] = useState(null);

  useEffect(() => {
    localStorage.setItem('quick-task-v1', JSON.stringify(data));
    if (data.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [data]);

  const toggleTheme = () => {
    setData(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const updateUser = (userData) => {
    setData(prev => ({ ...prev, user: { ...prev.user, ...userData } }));
  };

  const generateId = () => {
    try {
      return crypto.randomUUID();
    } catch (e) {
      return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    }
  };

  // Folder Actions
  const addFolder = (name) => {
    const newFolder = {
      id: generateId(),
      name,
      color: '#'+Math.floor(Math.random()*16777215).toString(16),
      icon: 'Folder',
      lastAccessed: Date.now(),
      isFavorite: false,
      tasks: []
    };
    setData(prev => ({ ...prev, folders: [newFolder, ...prev.folders] }));
  };

  const editFolder = (folderId, newName) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => f.id === folderId ? { ...f, name: newName } : f)
    }));
  };

  const deleteFolder = (folderId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.filter(f => f.id !== folderId)
    }));
  };

  const toggleFavoriteFolder = (folderId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => f.id === folderId ? { ...f, isFavorite: !f.isFavorite } : f)
    }));
  };

  // Task Actions
  const addTask = (folderId, text, time) => {
    if (!text.trim()) return false;
    const newTask = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      isFavorite: false,
      time: time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      priority: 'Normal'
    };
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => {
        if (f.id === folderId) {
          return { ...f, lastAccessed: Date.now(), tasks: [...f.tasks, newTask] };
        }
        return f;
      })
    }));
    return true;
  };

  const toggleTask = (folderId, taskId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => {
        if (f.id === folderId) {
          return {
            ...f,
            tasks: f.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
          };
        }
        return f;
      })
    }));
  };

  const editTask = (folderId, taskId, newText, newTime) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => {
        if (f.id === folderId) {
          return {
            ...f,
            tasks: f.tasks.map(t => t.id === taskId ? { ...t, text: newText, time: newTime || t.time } : t)
          };
        }
        return f;
      })
    }));
  };

  const deleteTask = (folderId, taskId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => {
        if (f.id === folderId) {
          return {
            ...f,
            tasks: f.tasks.filter(t => t.id !== taskId)
          };
        }
        return f;
      })
    }));
  };

  const toggleFavoriteTask = (folderId, taskId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => {
        if (f.id === folderId) {
          return {
            ...f,
            tasks: f.tasks.map(t => t.id === taskId ? { ...t, isFavorite: !t.isFavorite } : t)
          };
        }
        return f;
      })
    }));
  };

  const updateAccessed = (folderId) => {
    setData(prev => ({
      ...prev,
      folders: prev.folders.map(f => f.id === folderId ? { ...f, lastAccessed: Date.now() } : f)
    }));
  };

  const deleteAccount = () => {
    setData(defaultData);
    setCurrentScreen('home');
    setActiveFolderId(null);
  }

  const navigate = (screen, params = {}) => {
    setCurrentScreen(screen);
    if (params.folderId !== undefined) {
      setActiveFolderId(params.folderId);
      updateAccessed(params.folderId);
    }
  };

  const contextValue = {
    data,
    currentScreen,
    activeFolderId,
    navigate,
    toggleTheme,
    updateUser,
    addFolder,
    editFolder,
    deleteFolder,
    toggleFavoriteFolder,
    addTask,
    toggleTask,
    editTask,
    deleteTask,
    toggleFavoriteTask,
    deleteAccount
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
