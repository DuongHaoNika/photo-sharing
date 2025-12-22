import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./style.css";

function LoginRegister() {
  // true = hiện Login, false = hiện Register
  const [isLoginView, setIsLoginView] = useState(true);

  const [login_name, setLoginName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setError] = useState("");

  const [first_name, setFirstName] = useState("");
  const [last_name, setLastName] = useState("");
  const [login_name_reg, setLoginNameReg] = useState("");
  const [password_reg, setPasswordReg] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [occupation, setOccupation] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post(
        "https://x323qp-3000.csb.app/admin/login",
        { login_name: login_name, password: password },
        { withCredentials: true }
      );
      alert("Login OK!");
      navigate("/");
    } catch (err) {
      setError(err.response ? err.response.data : err.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://x323qp-3000.csb.app/admin/register",
        {
          first_name: first_name,
          last_name: last_name,
          login_name: login_name_reg,
          password: password_reg,
          location: location,
          description: description,
          occupation: occupation,
        },
        { withCredentials: true }
      );
      alert("Register OK! Please login.");
      setIsLoginView(true);
    } catch (err) {
      setError(err.message);
      alert(err.message);
    }
  };

  const toggleView = () => {
    setIsLoginView(!isLoginView);
    setError("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLoginView ? "Login" : "Create Account"}</h2>

        {isLoginView ? (
          /* FORM LOGIN */
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={login_name}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Enter username"
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>
        ) : (
          /* FORM REGISTER */
          <form onSubmit={handleRegister}>
            <div className="row">
              <div className="form-group half">
                <label>First Name</label>
                <input
                  type="text"
                  value={first_name}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="form-group half">
                <label>Last Name</label>
                <input
                  type="text"
                  value={last_name}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={login_name_reg}
                onChange={(e) => setLoginNameReg(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password_reg}
                onChange={(e) => setPasswordReg(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Occupation</label>
              <input
                type="text"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>

            <button type="submit" className="btn-secondary">
              Register
            </button>
          </form>
        )}

        {errorMsg && <p className="error-text">{errorMsg}</p>}

        <div className="toggle-section">
          <p>
            {isLoginView
              ? "Don't have an account? "
              : "Already have an account? "}
            <span onClick={toggleView} className="toggle-link">
              {isLoginView ? "Register" : "Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginRegister;
