
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useState } from "react";

const Register = () => {

  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "" ,
    email: "" ,
    password: "" ,
    confirmPassword: "" ,
    role: "user"
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {

    const { value, name } = e.target;

    setFormData({
      ...formData , [name] : value 

    })

  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword } = formData;

    if(!name || !email || !password || !confirmPassword){
      setError("Please fill all fields");
      return;
    }

    if(password.length < 8) {
      setError("Password should be at least 8 characters long.")
      return;
    }

    if(password !== confirmPassword) {
      setError("Passwords do not match.")
      return;
    }

    const result = register (name, email, password, "user");

    if (!result.success){
      setError(result.message)
      return;
    }

    navigate("/login");

  };

  return (
    <div className="auth-container">

      <form onSubmit={handleSubmit} className="auth-form">

        <h1>Register</h1>

        {error && <p className="error">{error}</p>}

        <input 
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
         />

        <input 
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
         />

        <input 
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
         />

        <input 
          type="password"
          name="confirmPassword"
          placeholder="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
         />

        <button type="submit">Create Account</button>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </form>
      
    </div>
  )
}

export default Register
