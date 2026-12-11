import { useAuth } from "../context/AuthContext"
import { Link } from "react-router-dom";

const UserDashboard = () => {

  const { user } = useAuth();

  return (
    <div className="dashboard">

      <h1>User Dashboard</h1>

      <h2>Welcome , {user?.name}</h2>

      <p>Email: {user?.email}</p>

      <p>Role: {user?.role}</p>

      <Link to="/kanban">Open Kanban Board</Link>
      
    </div>
  )
}

export default UserDashboard
