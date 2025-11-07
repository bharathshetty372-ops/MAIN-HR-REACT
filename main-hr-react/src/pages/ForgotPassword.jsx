import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // success / error messages
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:4000/api/auth/request-reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("If the email exists you'll receive a reset link. (Check console if using dev mode.)");
      } else {
        setStatus(data.error || "Request failed");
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
      padding: "24px"
    }}>
      <div style={{
        backgroundColor: "#fff",
        padding: "30px 40px",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: 360,
      }}>
        <h1 style={{ color: "#333", marginBottom: 12 }}>Password Recovery</h1>
        <p style={{ color: "#666", marginBottom: 20, fontSize: 14 }}>
          Enter the email you used to register. We'll send you a link to reset your password.
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 16, textAlign: "left" }}>
            <label style={{ display: "block", marginBottom: 6, fontWeight: "bold", color: "#555" }}>
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@example.com"
              style={{
                width: "100%",
                padding: 12,
                border: "1px solid #ddd",
                borderRadius: 6,
                fontSize: 16,
                boxSizing: "border-box"
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: 12,
              backgroundColor: "#ffc107",
              color: "#333",
              border: "none",
              borderRadius: 6,
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {status && <p style={{ marginTop: 14, color: "#444", fontSize: 14 }}>{status}</p>}

        <p style={{ marginTop: 18, fontSize: 14 }}>
          <Link to="/login" style={{ color: "#007bff" }}>← Back to Login</Link>
        </p>
      </div>
    </div>
  );
}
