import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    budget: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChangeEvent = (e) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const budgetRegex = /^\d{6,9}$/;

  const validate = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword ||
      !formData.budget
    )
      return "All fields are required.";
    if (!emailRegex.test(formData.email)) return "Invalid email format.";
    if (formData.password.length < 6)
      return "Password must be at least 6 characters.";
    if (formData.password !== formData.confirmPassword)
      return "Passwords do not match.";
    if (!budgetRegex.test(formData.budget))
      return "Budget must be 6 to 9 digits.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationMsg = validate();
    if (validationMsg) return setError(validationMsg);

    const user = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
      budget: formData.budget,
    };
    localStorage.setItem("registeredUser", JSON.stringify(user));
    alert("Successfully Registered! Please login.");
    navigate("/login");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        type="text"
        name="fullName"
        placeholder="Name"
        onChange={handleChangeEvent}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChangeEvent}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChangeEvent}
      />
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        onChange={handleChangeEvent}
      />
      <input
        type="number"
        name="budget"
        placeholder="Budget"
        onChange={handleChangeEvent}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;
