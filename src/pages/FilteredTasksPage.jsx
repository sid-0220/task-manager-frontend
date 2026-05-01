import TaskCard from '../components/TaskCard';

const FilteredTasksPage = ({ tasks, filter, onStatusChange, onAssignUser, onEdit }) => {
  const filtered = tasks.filter(task => task.status === filter);
  return (
    <div className="page">
      <header className="welcome">
        <h2>{filter} Tasks</h2>
      </header>
      <div className="task-list">
        {filtered.map(task => (
          <TaskCard key={task.id} task={task}
            onStatusChange={onStatusChange}
            onAssignUser={onAssignUser}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
};

export default FilteredTasksPage;