
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'

const Navbar = () => {

    const { user , logout } = useAuth();

    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

  return (
    <nav className="navbar">

        <Link to="/" className='navbar-logo'>AuthFlow</Link>

        <div className="navbar-links">

            {user?.role === "admin" && (
                <Link to="/admin">Admin Dashboard</Link>
            )}

            {user?.role === "user" && (
                <Link to="/dashboard">Dashboard</Link>
            )}

            {user && <Link to="/kanban">Kanban Board</Link> }

        </div>

        <div className="navbar-auth">

            { user ? (
                <>
                    <span>Welcome! {user.name}</span>
                    <button onClick={handleLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )
             }

        </div>

    </nav>
  )
}

export default Navbar
