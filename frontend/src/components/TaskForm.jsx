import { useState } from 'react';

function TaskForm({ onSubmit }) {
  const [form, setForm] = useState({ title: '', description: '', dueDate: '', status: 'todo' });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
    setForm({ title: '', description: '', dueDate: '', status: 'todo' });
  }

  return (
    <div className="task-form-panel">
      <h2>Add a new task</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows="3" />
        </label>
        <label>
          Due date
          <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </label>
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default TaskForm;
