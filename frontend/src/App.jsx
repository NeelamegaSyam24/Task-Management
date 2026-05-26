import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { login, registerUser, fetchTasks, createTask, updateTask, deleteTask } from './api';
import AuthForm from './components/AuthForm';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const API_URL = 'http://localhost:4000';
const socket = io(API_URL);

function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const savedToken = localStorage.getItem('task_manager_token');
    const savedUser = localStorage.getItem('task_manager_user');
    if (savedToken && savedUser) {
      setUser(JSON.parse(savedUser));
      loadTasks();
    }
  }, []);

  useEffect(() => {
    socket.on('taskUpdate', () => {
      if (user) loadTasks();
    });
    return () => {
      socket.off('taskUpdate');
    };
  }, [user]);

  async function loadTasks() {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('task_manager_token');
      const data = await fetchTasks(token);
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Could not load tasks');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin(values, isRegister) {
    try {
      setError('');
      const response = isRegister ? await registerUser(values) : await login(values);
      localStorage.setItem('task_manager_token', response.token);
      localStorage.setItem('task_manager_user', JSON.stringify(response.user));
      setUser(response.user);
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Authentication failed');
    }
  }

  async function handleCreateTask(task) {
    setLoading(true);
    try {
      const token = localStorage.getItem('task_manager_token');
      await createTask(task, token);
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Could not create task');
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdateTask(id, updates) {
    setLoading(true);
    try {
      const token = localStorage.getItem('task_manager_token');
      await updateTask(id, updates, token);
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Could not update task');
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteTask(id) {
    setLoading(true);
    try {
      const token = localStorage.getItem('task_manager_token');
      await deleteTask(id, token);
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Could not delete task');
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem('task_manager_token');
    localStorage.removeItem('task_manager_user');
    setUser(null);
    setTasks([]);
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Task Manager</h1>
          <p>Organize projects, track work, and stay in sync.</p>
        </div>
        {user && (
          <div className="user-tools">
            <span>{user.name}</span>
            <button className="secondary" onClick={handleLogout}>Logout</button>
          </div>
        )}
      </header>

      <main className="app-main">
        {!user ? (
          <AuthForm onSubmit={handleLogin} error={error} />
        ) : (
          <section className="dashboard">
            <TaskForm onSubmit={handleCreateTask} />
            <TaskList
              tasks={tasks}
              loading={loading}
              error={error}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
