
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react";

const Login = () => {

  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "" ,
    password: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { value , name } = e.target;

    setFormData({
      ...formData , [name] : value

    });

  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if(!formData.email || ! formData.password) {
      setError("Please fill in all the fields.");
      return;
    }

    const result = login(formData.email, formData.password);

    if (!result.success){
      setError(result.message);
      return;
    }

    if (result.user.role === "admin") {
      navigate("/admin");
    }
    else{
      navigate("/dashboard");
    }

  };

  return (

    <div className="auth-container">

      <form onSubmit={handleSubmit} className="auth-form">

        <h1>Login</h1>

        {error && <p className="error">{error}</p>}

        <input 
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
         />

        <input 
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
         />

        <button type="submit">Login</button>

        <p>Don't have an account? <Link to="/register">Register</Link></p>

      </form>
      
    </div>

  )

}

export default Login
