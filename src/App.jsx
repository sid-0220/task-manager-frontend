import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import HomePage from './pages/HomePage';
import FilteredTasksPage from './pages/FilteredTasksPage';
import TaskForm from './components/TaskForm';
import { initialTasks } from './data/dummyTasks';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const handleStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const handleAssignUser = (taskId, user) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, assignedTo: user, status: task.status === 'NOT ASSIGNED' ? 'ASSIGNED' : task.status } : task
    ));
  };

  const handleOpenCreate = () => {
    setEditTask(null);
    setShowForm(true);
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const handleSave = (formData) => {
    if (editTask) {
      setTasks(tasks.map(t => t.id === editTask.id ? { ...t, ...formData } : t));
    } else {
      const newTask = {
        id: Date.now(),
        ...formData,
        assignedTo: null,
        status: 'NOT ASSIGNED',
      };
      setTasks([...tasks, newTask]);
    }
  };

  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar onOpenCreate={handleOpenCreate} />
        <main className="main">
          <Routes>
            <Route path="/" element={
              <HomePage tasks={tasks}
                onStatusChange={handleStatusChange}
                onAssignUser={handleAssignUser}
                onEdit={handleEdit}
              />
            } />
            <Route path="/done" element={
              <FilteredTasksPage tasks={tasks} filter="DONE"
                onStatusChange={handleStatusChange}
                onAssignUser={handleAssignUser}
                onEdit={handleEdit}
              />
            } />
            <Route path="/assigned" element={
              <FilteredTasksPage tasks={tasks} filter="ASSIGNED"
                onStatusChange={handleStatusChange}
                onAssignUser={handleAssignUser}
                onEdit={handleEdit}
              />
            } />
            <Route path="/not-assigned" element={
              <FilteredTasksPage tasks={tasks} filter="NOT ASSIGNED"
                onStatusChange={handleStatusChange}
                onAssignUser={handleAssignUser}
                onEdit={handleEdit}
              />
            } />
          </Routes>
        </main>
        {showForm && (
          <TaskForm
            task={editTask}
            onSave={handleSave}
            onClose={() => setShowForm(false)}
          />
        )}
      </div>
    </BrowserRouter>
  );
}

export default App;