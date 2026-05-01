import TaskCard from '../components/TaskCard';

const HomePage = ({ tasks, onStatusChange, onAssignUser, onEdit }) => {
  return (
    <div className="page">
      <header className="welcome">
        <h2>Welcome back, Anjali</h2>
      </header>
      <div className="task-list">
        {tasks.map(task => (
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

export default HomePage;