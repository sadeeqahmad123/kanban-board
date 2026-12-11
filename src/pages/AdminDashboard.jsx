import { useAuth } from "../context/AuthContext"

const AdminDashboard = () => {

  const { user } = useAuth();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  return (
    <div className="dashboard">

      <h1>Admin Dashboard</h1>

      <h2>Welcome, {user?.name}</h2>

      <p>Total registered users: {users.length}</p>

      <h2>Registered Users</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.role}</td>
          </tr>
          ))}
        </tbody>
      </table>
      
    </div>
  )
}

export default AdminDashboard
