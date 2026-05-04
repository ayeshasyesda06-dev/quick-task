import React from 'react';
import { 
  Folder, Book, Dumbbell, Briefcase, Code, Utensils, PenTool, 
  Music, Plane, Heart, Star, ChevronRight, Pin, Clock, CheckCircle2, Moon, Sun
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const HomeScreen = () => {
  const { data, navigate, toggleTheme } = useAppContext();

  // Favorites
  const favoriteFolders = data.folders.filter(f => f.isFavorite);
  
  // Extract all tasks and find favorites
  const allTasks = data.folders.reduce((acc, folder) => {
    return acc.concat(folder.tasks.map(task => ({ ...task, folderId: folder.id, folderColor: folder.color, folderName: folder.name })));
  }, []);
  
  const favoriteTasks = allTasks.filter(t => t.isFavorite);

  // Recent Folders (Top 2 by lastAccessed, excluding favorites if already shown?)
  // Let's just show top 2 regardless, or filter out if we want uniqueness.
  const recentFolders = [...data.folders]
    .sort((a, b) => b.lastAccessed - a.lastAccessed)
    .slice(0, 2);

  // Upcoming Tasks (Top 3)
  const upcomingTasks = allTasks.filter(t => !t.completed).slice(0, 3);

  const calculateProgress = (tasks) => {
    if (!tasks || tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  return (
    <>
      <header className="screen-header">
        <h1 className="screen-title" style={{ textAlign: 'left' }}>QuickTask</h1>
        <button 
          onClick={toggleTheme}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-primary)', 
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '12px',
            backgroundColor: 'var(--card-bg)',
            boxShadow: 'var(--card-shadow)'
          }}
        >
          {data.theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <div className="screen-content">
        <div style={{ padding: '1rem', background: 'var(--accent-blue)', borderRadius: '24px', color: 'white', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Hello, {data.user.name}!</h2>
          <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '4px' }}>You have {allTasks.filter(t => !t.completed).length} tasks pending today.</p>
        </div>

        {/* Favorites Section */}
        {(favoriteFolders.length > 0 || favoriteTasks.length > 0) && (
          <section style={{ marginBottom: '1.5rem' }}>
            <div className="section-title">FAVORITES</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {/* Favorite Folders Grid */}
              {favoriteFolders.length > 0 && (
                <div className="folder-grid" style={{ marginBottom: favoriteTasks.length > 0 ? '0.75rem' : 0 }}>
                  {favoriteFolders.map(folder => {
                    const progress = calculateProgress(folder.tasks);
                    return (
                      <div 
                        key={folder.id} 
                        className="card folder-card"
                        style={{ height: 'auto', padding: '1.25rem', border: '1px solid var(--accent-yellow)44' }}
                        onClick={() => navigate('tasks', { folderId: folder.id })}
                      >
                        <div style={{ position: 'absolute', top: '8px', right: '8px' }}>
                          <Star size={14} fill="var(--accent-yellow)" color="var(--accent-yellow)" />
                        </div>
                        <div className="folder-icon-wrapper" style={{ color: folder.color }}>
                          <Folder size={32} />
                        </div>
                        <div className="folder-name" style={{ color: folder.color }}>{folder.name}</div>
                        <div className="list-progress-container" style={{ width: '100%', marginTop: '0.5rem' }}>
                          <div className="progress-bar-bg" style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
                            <div className="progress-bar-fill" style={{ width: `${progress}%`, backgroundColor: folder.color }} />
                          </div>
                          <div className="progress-text">%{progress}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              
              {/* Favorite Tasks List */}
              {favoriteTasks.map(task => (
                <div 
                  key={task.id} 
                  className="card"
                  style={{ display: 'flex', padding: '1rem', alignItems: 'center', gap: '12px', borderLeft: `4px solid var(--accent-yellow)` }}
                  onClick={() => navigate('tasks', { folderId: task.folderId })}
                >
                  <div style={{ color: 'var(--accent-yellow)' }}>
                    <Star size={20} fill="var(--accent-yellow)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{task.text}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{task.folderName} • {task.time}</div>
                  </div>
                  <ChevronRight size={16} color="var(--nav-icon)" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Recent Folders */}
        <section>
          <div className="section-title">RECENT FOLDERS</div>
          <div className="folder-grid">
            {recentFolders.map(folder => {
              const progress = calculateProgress(folder.tasks);
              return (
                <div 
                  key={folder.id} 
                  className="card folder-card"
                  style={{ height: 'auto', padding: '1.25rem' }}
                  onClick={() => navigate('tasks', { folderId: folder.id })}
                >
                  <div className="folder-icon-wrapper" style={{ color: folder.color }}>
                    <Folder size={32} />
                  </div>
                  <div className="folder-name" style={{ color: folder.color }}>{folder.name}</div>
                  <div className="list-progress-container" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <div className="progress-bar-bg" style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
                      <div className="progress-bar-fill" style={{ width: `${progress}%`, backgroundColor: folder.color }} />
                    </div>
                    <div className="progress-text">%{progress}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Upcoming Tasks */}
        <section style={{ marginTop: '1.5rem' }}>
          <div className="section-title">UPCOMING TASKS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {upcomingTasks.length > 0 ? (
              upcomingTasks.map(task => (
                <div 
                  key={task.id} 
                  className="card"
                  style={{ display: 'flex', padding: '1rem', alignItems: 'center', gap: '12px' }}
                  onClick={() => navigate('tasks', { folderId: task.folderId })}
                >
                  <div style={{ color: task.completed ? 'var(--success)' : 'var(--nav-icon)' }}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{task.text}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{task.folderName} • {task.time}</div>
                  </div>
                  <ChevronRight size={16} color="var(--nav-icon)" />
                </div>
              ))
            ) : (
              <div className="card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No upcoming tasks.
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default HomeScreen;
