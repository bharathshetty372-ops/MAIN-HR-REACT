import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus("Invalid reset link (missing token).");
    }
  }, [token]);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");

    if (password.length < 6) {
      setStatus("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setStatus("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("Password reset successful. Redirecting to login...");
        setTimeout(() => navigate("/login"), 1600);
      } else {
        setStatus(data.error || "Reset failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4f4f4",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 24
    }}>
      <div style={{
        backgroundColor: "#fff",
        padding: "30px 40px",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: 360
      }}>
        <h1 style={{ color: "#333", marginBottom: 12 }}>Set a New Password</h1>
        <p style={{ color: "#666", marginBottom: 20, fontSize: 14 }}>
          Enter a new password for your account.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12, textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: "bold", color: "#555" }}>New password</label>
            <input type="password" required value={password} onChange={e=>setPassword(e.target.value)}
              style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 6 }} />
          </div>

          <div style={{ marginBottom: 12, textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: "bold", color: "#555" }}>Confirm password</label>
            <input type="password" required value={confirm} onChange={e=>setConfirm(e.target.value)}
              style={{ width: "100%", padding: 12, border: "1px solid #ddd", borderRadius: 6 }} />
          </div>

          <button type="submit" disabled={loading}
            style={{ width: "100%", padding: 12, backgroundColor: "#28a745", color: "white", borderRadius: 6, border: "none", fontWeight: "bold" }}>
            {loading ? "Saving..." : "Save new password"}
          </button>
        </form>

        {status && <p style={{ marginTop: 14 }}>{status}</p>}

        <p style={{ marginTop: 18 }}>
          <Link to="/login" style={{ color: "#007bff" }}>← Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
