import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUser, setBudget } = useContext(AuthContext);

  const handleChangeEvent = (e) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password)
      return setError("All fields are required.");

    const storedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!storedUser)
      return setError("No registered user found. Please register first.");

    if (
      storedUser.email === formData.email &&
      storedUser.password === formData.password
    ) {
      setUser({ name: storedUser.fullName, email: storedUser.email });
      setBudget(Number(storedUser.budget));
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        name="email"
        value={formData.email}
        placeholder="Email"
        onChange={handleChangeEvent}
      />
      <input
        type="password"
        name="password"
        value={formData.password}
        placeholder="Password"
        onChange={handleChangeEvent}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Login</button>

      <div className="register-link-wrapper">
        <span>Don't have an account? </span>
        <span className="register-link" onClick={() => navigate("/register")}>
          Register
        </span>
      </div>
    </form>
  );
};

export default Login;
