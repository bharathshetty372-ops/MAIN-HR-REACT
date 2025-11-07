import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match ❌");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Account created ✅");
        navigate("/login");
      } else {
        setError(data.error || "Registration failed ❌");
      }
    } catch (err) {
      console.error(err);
      setError("Server error ❌");
    }
  };

  return (
    <>
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background-color: #f4f4f4;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
        }
        .login-container { 
          background-color: #fff;
          padding: 30px 40px;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          width: 320px; 
          text-align: center;
        }
        h1 {
          color: #333;
          margin-bottom: 25px;
        }
        .input-group {
          margin-bottom: 20px;
          text-align: left;
        }
        label {
          display: block;
          margin-bottom: 6px;
          font-weight: bold;
          color: #555;
          font-size: 14px;
        }
        input[type="text"], 
        input[type="email"], 
        input[type="password"] {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          box-sizing: border-box;
          font-size: 16px;
        }
        button[type="submit"] {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          background-color: #28a745;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          font-weight: bold;
          transition: background-color 0.3s;
        }
        button[type="submit"]:hover {
          background-color: #1e7e34;
        }
        p {
          margin-top: 15px;
          font-size: 14px;
        }
        p a {
          color: #007bff;
          text-decoration: none;
        }
        p a:hover {
          text-decoration: underline;
        }
        .error {
          color: red;
          font-size: 14px;
          margin-bottom: 10px;
        }
      `}</style>

      <div className="login-container">
        <h1>Sign Up Today! 👋</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Choose Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm_password"
              value={form.confirm_password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit">Create Account</button>

          <p>
            By clicking "Create Account," you agree to our{" "}
            <a href="#">Terms</a>.
          </p>

          <p>
            Already have an account?{" "}
            <a href="/login">Log In</a>
          </p>
        </form>
      </div>
    </>
  );
}
