import { useState } from 'react';

const TaskCard = ({ task, onStatusChange, onAssignUser, onEdit }) => {
  const [showAssign, setShowAssign] = useState(false);

  const statusColors = {
    DONE: '#28a745',
    ASSIGNED: '#ffc107',
    'NOT ASSIGNED': '#dc3545',
  };

  return (
    <div className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <div className="task-tags">
          {task.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      </div>
      {task.description && <p className="task-desc">{task.description}</p>}
      <div className="task-actions">
        <div className="assign-box">
          <button className="assign-btn" onClick={() => setShowAssign(!showAssign)}>
            {task.assignedTo ? `@${task.assignedTo}` : 'SELECT'}
          </button>
          {showAssign && (
            <ul className="assign-dropdown">
              {['anjali', 'raam', 'Pablo Panday'].map(user => (
                <li key={user} onClick={() => {
                  onAssignUser(task.id, user);
                  setShowAssign(false);
                }}>
                  {user}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="status-buttons">
          {['DONE', 'ASSIGNED', 'NOT ASSIGNED'].map(status => (
            <button
              key={status}
              className={`status-btn ${task.status === status ? 'active' : ''}`}
              style={{ backgroundColor: task.status === status ? statusColors[status] : '#eee' }}
              onClick={() => onStatusChange(task.id, status)}
            >
              {status}
            </button>
          ))}
        </div>
        <button className="edit-btn" onClick={() => onEdit(task)}>Edit</button>
      </div>
    </div>
  );
};

export default TaskCard;