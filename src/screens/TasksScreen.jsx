import React, { useState } from 'react';
import { ArrowLeft, MoreVertical, Plus, Circle, CheckCircle2, Edit2, Trash2, Check, Clock, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const TasksScreen = () => {
  const { data, activeFolderId, navigate, addTask, toggleTask, editTask, deleteTask, toggleFavoriteTask } = useAppContext();
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskTime, setNewTaskTime] = useState('');
  
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editTime, setEditTime] = useState('');
  
  const folder = data.folders.find(f => f.id === activeFolderId);

  if (!folder) return null;

  const handleAddTask = (e) => {
    if (e) e.preventDefault();
    if (newTaskText.trim()) {
      const success = addTask(folder.id, newTaskText, newTaskTime);
      if (success) {
        setNewTaskText('');
        setNewTaskTime('');
      }
    }
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
    setEditTime(task.time);
  };

  const saveEdit = (taskId) => {
    if (editText.trim()) {
      editTask(folder.id, taskId, editText, editTime);
    }
    setEditingTaskId(null);
  };

  return (
    <>
      <header className="screen-header">
        <button 
          className="nav-item" 
          style={{ width: 24, height: 24, color: 'var(--text-primary)' }}
          onClick={() => navigate('folders')}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="screen-title">{folder.name}</h1>
        <button className="nav-item" style={{ width: 24, height: 24, color: 'var(--text-primary)' }}>
          <MoreVertical size={20} />
        </button>
      </header>

      <div className="screen-content">
        {/* Enhanced Add Task Section */}
        <div className="card" style={{ padding: '1.25rem', marginBottom: '1.5rem', border: `1px solid ${folder.color}44` }}>
          <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontWeight: '700', fontSize: '1rem', color: folder.color, marginBottom: '2px' }}>ADD NEW TASK</div>
            <input 
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="What needs to be done?"
              className="input-field"
              style={{ width: '100%', borderColor: `${folder.color}22` }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Clock size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="time"
                  value={newTaskTime}
                  onChange={(e) => setNewTaskTime(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: '36px', borderColor: `${folder.color}22` }}
                />
              </div>
              <button 
                type="submit"
                onClick={handleAddTask}
                style={{
                  backgroundColor: folder.color,
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  padding: '0 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: `0 4px 12px ${folder.color}44`
                }}
              >
                <Plus size={24} />
              </button>
            </div>
          </form>
        </div>

        <div className="section-title">TASKS</div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {folder.tasks.map(task => (
            <div 
              key={task.id} 
              className="card"
              style={{ 
                display: 'flex', 
                alignItems: 'flex-start',
                padding: '1rem',
                borderLeft: `4px solid ${task.completed ? 'var(--border-color)' : folder.color}`,
              }}
            >
              <div 
                style={{ marginRight: '12px', cursor: 'pointer', color: task.completed ? 'var(--success)' : 'var(--text-secondary)' }}
                onClick={() => toggleTask(folder.id, task.id)}
              >
                {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </div>
              
              <div style={{ flex: 1 }}>
                {editingTaskId === task.id ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <input 
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="input-field"
                      autoFocus
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input 
                        type="time"
                        value={editTime}
                        onChange={(e) => setEditTime(e.target.value)}
                        className="input-field"
                      />
                      <button 
                        onClick={() => saveEdit(task.id)}
                        style={{ background: 'var(--success)', color: 'white', border: 'none', borderRadius: '8px', padding: '0 12px', cursor: 'pointer' }}
                      >
                        <Check size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div style={{ 
                        fontWeight: '600', 
                        color: task.completed ? 'var(--text-secondary)' : 'var(--text-primary)',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        marginBottom: '4px',
                        wordBreak: 'break-word',
                        flex: 1
                      }}>
                        {task.text}
                      </div>
                      <button 
                        onClick={() => toggleFavoriteTask(folder.id, task.id)}
                        style={{ background: 'none', border: 'none', color: task.isFavorite ? 'var(--accent-yellow)' : 'var(--nav-icon)', cursor: 'pointer', padding: '0 0 0 8px' }}
                      >
                        <Star size={18} fill={task.isFavorite ? "var(--accent-yellow)" : "none"} />
                      </button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} /> {task.time}
                      </div>
                      <div style={{ display: 'flex', gap: '12px' }}>
                        <button onClick={() => startEditing(task)} style={{ background: 'none', border: 'none', color: 'var(--nav-icon)', cursor: 'pointer' }}>
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => deleteTask(folder.id, task.id)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}

          {folder.tasks.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem 0' }}>
              No tasks yet. Add your first task above!
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TasksScreen;
