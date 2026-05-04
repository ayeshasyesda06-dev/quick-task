import React from 'react';
import { Check, Trash2 } from 'lucide-react';

const TodoItem = ({ task, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => onToggle(task.id)}>
        <div className="checkbox">
          {task.completed && <Check size={16} strokeWidth={3} />}
        </div>
        <span className="todo-text">{task.text}</span>
      </div>
      <button 
        className="delete-button" 
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
};

export default TodoItem;
