import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar = ({ onOpenCreate }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // For now just reload; no backend
    window.location.href = '/';
  };

  return (
    <div className="sidebar">
      <div className="logo">Task User Manager</div>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/done">DONE</NavLink>
        <NavLink to="/assigned">ASSIGNED</NavLink>
        <NavLink to="/not-assigned">NOT ASSIGNED</NavLink>
      </nav>
      <button className="create-task-btn" onClick={onOpenCreate}>
        Create New Task
      </button>
      <button className="logout-btn" onClick={handleLogout}>
        LOGOUT
      </button>
    </div>
  );
};

export default Sidebar;