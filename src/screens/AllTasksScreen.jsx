import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, SlidersHorizontal, Plus, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AllTasksScreen = () => {
  const { data, toggleTask, navigate, addTask, toggleFavoriteTask } = useAppContext();
  
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  const [targetFolderId, setTargetFolderId] = useState(data.folders[0]?.id || '');

  const allTasks = data.folders.reduce((acc, folder) => {
    return acc.concat(folder.tasks.map(task => ({ ...task, folderId: folder.id, folderName: folder.name, folderColor: folder.color })));
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskText.trim() && targetFolderId) {
      addTask(targetFolderId, newTaskText, newTaskTime);
      setNewTaskText('');
      setNewTaskTime('');
    }
  };

  return (
    <>
      <header className="screen-header">
        <div style={{ width: 24 }} />
        <h1 className="screen-title">All Tasks</h1>
        <button className="nav-item" style={{ width: 24, height: 24, color: 'var(--text-primary)' }}>
          <SlidersHorizontal size={20} />
        </button>
      </header>

      <div className="screen-content">
        {/* Quick Add Form */}
        <div className="card" style={{ padding: '1rem', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
          <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: '600', fontSize: '0.9rem', marginBottom: '4px', color: 'var(--text-primary)' }}>QUICK ADD TASK</div>
            <input 
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="What's the plan?"
              className="input-field"
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Clock size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="time"
                  value={newTaskTime}
                  onChange={(e) => setNewTaskTime(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: '32px', fontSize: '0.85rem' }}
                />
              </div>
              <select 
                value={targetFolderId}
                onChange={(e) => setTargetFolderId(e.target.value)}
                className="input-field"
                style={{ flex: 1.2, fontSize: '0.85rem' }}
              >
                {data.folders.map(f => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
              <button 
                type="submit"
                className="primary-btn"
                style={{ padding: '0 12px', height: '44px', width: '44px', borderRadius: '12px' }}
              >
                <Plus size={24} />
              </button>
            </div>
          </form>
        </div>

        <div className="section-title">ALL TASKS</div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {allTasks.length > 0 ? (
            allTasks.map(task => (
              <div 
                key={task.id} 
                className="card"
                style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start',
                  padding: '1rem',
                  borderLeft: `4px solid ${task.completed ? 'var(--border-color)' : task.folderColor}`,
                }}
                onClick={() => navigate('tasks', { folderId: task.folderId })}
              >
                <div 
                  style={{ marginRight: '12px', cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-secondary)' }}
                  onClick={(e) => { e.stopPropagation(); toggleTask(task.folderId, task.id); }}
                >
                  {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ 
                      fontWeight: '600', 
                      color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                      textDecoration: task.completed ? 'line-through' : 'none',
                      marginBottom: '4px',
                      flex: 1
                    }}>
                      {task.text}
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleFavoriteTask(task.folderId, task.id); }}
                      style={{ background: 'none', border: 'none', color: task.isFavorite ? 'var(--accent-yellow)' : 'var(--nav-icon)', cursor: 'pointer', padding: '0 0 0 8px' }}
                    >
                      <Star size={16} fill={task.isFavorite ? "var(--accent-yellow)" : "none"} />
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {task.time}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: task.folderColor, fontWeight: '500' }}>
                      {task.folderName}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0' }}>
              No tasks yet. Use the form above to add one!
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AllTasksScreen;
