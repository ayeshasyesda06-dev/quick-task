import React, { useState } from 'react';
import { Plus, SlidersHorizontal, User, Activity, PenTool, Utensils, Layout, Folder, MoreVertical, Edit2, Trash2, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const iconMap = {
  User: <User size={32} />,
  Activity: <Activity size={32} />,
  PenTool: <PenTool size={32} />,
  Utensils: <Utensils size={32} />,
  Layout: <Layout size={32} />,
  Folder: <Folder size={32} />
};

const FoldersScreen = () => {
  const { data, navigate, addFolder, editFolder, deleteFolder, toggleFavoriteFolder } = useAppContext();
  const [activeMenuId, setActiveMenuId] = useState(null);

  const handleNewFolder = () => {
    const name = prompt("Enter folder name:");
    if (name) addFolder(name);
  };

  const handleEdit = (id, currentName) => {
    const newName = prompt("Edit folder name:", currentName);
    if (newName) editFolder(id, newName);
    setActiveMenuId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this folder?")) deleteFolder(id);
    setActiveMenuId(null);
  };

  const calculateProgress = (tasks) => {
    if (!tasks || tasks.length === 0) return 0;
    const completed = tasks.filter(t => t.completed).length;
    return Math.round((completed / tasks.length) * 100);
  };

  return (
    <>
      <header className="screen-header">
        <div style={{ width: 24 }} />
        <h1 className="screen-title">Folders</h1>
        <button className="nav-item" style={{ width: 24, height: 24, color: 'var(--text-primary)' }}>
          <SlidersHorizontal size={20} />
        </button>
      </header>

      <div className="screen-content">
        <div className="folder-grid">
          <div className="folder-card new-folder-card" onClick={handleNewFolder}>
            <div className="folder-icon-wrapper" style={{ color: 'inherit' }}>
              <Plus size={36} strokeWidth={1.5} />
            </div>
            <div className="folder-name">New Folder</div>
          </div>

          {data.folders.map(folder => {
            const progress = calculateProgress(folder.tasks);
            return (
              <div key={folder.id} className="card folder-card" style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 5 }}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setActiveMenuId(activeMenuId === folder.id ? null : folder.id); }}
                    style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                  >
                    <MoreVertical size={20} />
                  </button>
                  {activeMenuId === folder.id && (
                    <div className="card" style={{ position: 'absolute', right: 0, top: '25px', padding: '0.5rem', minWidth: '120px', zIndex: 10 }}>
                      <button onClick={() => handleEdit(folder.id, folder.name)} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '8px', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        <Edit2 size={16} /> Edit
                      </button>
                      <button onClick={() => { toggleFavoriteFolder(folder.id); setActiveMenuId(null); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '8px', background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}>
                        <Star size={16} fill={folder.isFavorite ? "var(--accent-yellow)" : "none"} color={folder.isFavorite ? "var(--accent-yellow)" : "currentColor"} /> Favorite
                      </button>
                      <button onClick={() => handleDelete(folder.id)} style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '8px', background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  )}
                </div>

                <div onClick={() => navigate('tasks', { folderId: folder.id })} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div className="folder-icon-wrapper" style={{ color: folder.color }}>
                    {iconMap[folder.icon] || <Folder size={32} />}
                  </div>
                  <div className="folder-name" style={{ color: folder.color }}>{folder.name}</div>
                  
                  <div className="list-progress-container" style={{ width: '80%', marginTop: '0.5rem' }}>
                    <div className="progress-bar-bg" style={{ backgroundColor: 'rgba(0,0,0,0.05)' }}>
                      <div className="progress-bar-fill" style={{ width: `${progress}%`, backgroundColor: folder.color }} />
                    </div>
                    <div className="progress-text" style={{ fontSize: '0.65rem' }}>%{progress}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default FoldersScreen;
