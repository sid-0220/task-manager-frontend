import { useState, useEffect } from 'react';

const TaskForm = ({ task, onSave, onClose }) => {
  const [form, setForm] = useState({
    title: '',
    image: '',
    description: '',
    deadline: '',
    tags: [],
  });

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        image: task.image || '',
        description: task.description || '',
        deadline: task.deadline || '',
        tags: task.tags || [],
      });
    }
  }, [task]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleTags = (e) => setForm({ ...form, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{task ? 'Update Task' : 'Create New Task'}</h2>
        <form onSubmit={handleSubmit}>
          <label>Title</label>
          <input name="title" value={form.title} onChange={handleChange} required />
          <label>Image URL</label>
          <input name="image" value={form.image} onChange={handleChange} />
          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} />
          <label>Deadline</label>
          <input type="datetime-local" name="deadline" value={form.deadline} onChange={handleChange} />
          <label>Tags (comma separated)</label>
          <input name="tags" value={form.tags.join(', ')} onChange={handleTags} />
          <div className="modal-buttons">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;