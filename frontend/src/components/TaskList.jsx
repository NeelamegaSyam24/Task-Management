import { useState } from 'react';

function TaskList({ tasks, loading, error, onUpdate, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', status: 'todo', dueDate: '' });

  function startEditing(task) {
    setEditingId(task.id);
    setEditForm({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      status: task.status
    });
  }

  function cancelEditing() {
    setEditingId(null);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSave(taskId) {
    onUpdate(taskId, editForm);
    setEditingId(null);
  }

  if (loading) {
    return <div className="task-list-panel">Loading tasks...</div>;
  }

  return (
    <div className="task-list-panel">
      <div className="task-list-header">
        <h2>Your tasks</h2>
        <p>{tasks.length} task{tasks.length === 1 ? '' : 's'}</p>
      </div>
      {error && <p className="form-error">{error}</p>}
      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one to get started.</p>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <div key={task.id} className={`task-card task-${task.status}`}>
              {editingId === task.id ? (
                <div className="task-edit-form">
                  <label>
                    Title
                    <input name="title" value={editForm.title} onChange={handleChange} />
                  </label>
                  <label>
                    Description
                    <textarea name="description" value={editForm.description} onChange={handleChange} rows="3" />
                  </label>
                  <label>
                    Due date
                    <input name="dueDate" type="date" value={editForm.dueDate} onChange={handleChange} />
                  </label>
                  <label>
                    Status
                    <select name="status" value={editForm.status} onChange={handleChange}>
                      <option value="todo">To do</option>
                      <option value="in-progress">In progress</option>
                      <option value="done">Done</option>
                    </select>
                  </label>
                  <div className="task-actions">
                    <button onClick={() => handleSave(task.id)}>Save</button>
                    <button className="secondary" onClick={cancelEditing}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="task-card-header">
                    <h3>{task.title}</h3>
                    <span>{task.status.replace('-', ' ')}</span>
                  </div>
                  <p>{task.description || 'No description added.'}</p>
                  <div className="task-meta">
                    <span>{task.dueDate ? `Due ${new Date(task.dueDate).toLocaleDateString()}` : 'No due date'}</span>
                    <span>Updated {new Date(task.updatedAt).toLocaleString()}</span>
                  </div>
                  <div className="task-actions">
                    <button onClick={() => startEditing(task)}>Edit</button>
                    <button className="secondary" onClick={() => onDelete(task.id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
