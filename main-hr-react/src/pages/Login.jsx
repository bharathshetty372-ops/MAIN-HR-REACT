import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields ❌");
      return;
    }

    if (!agree) {
      alert("Please check I agree ✅");
      return;
    }

    try {
     const res = await fetch("http://localhost:4000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);

        setTimeout(() => {
          navigate("/hrdash");
        }, 500);
      } else {
        alert(data.error || "Login Failed ❌");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server Not Reachable ❌");
    }
  };

  return (
    <>
      <style>{`
        #video-background {
          top: 0;
          left: 0;
          object-fit: cover;
          filter: brightness(0.7);
          position: fixed;
          right: 0;
          bottom: 0;
          min-width: 80vh;
          min-height: 100vh;
          width: 65.5%;
          height: auto;
          z-index: -100;
          border-radius: 8px;
        }
        .login-container {
          background-color: rgb(203, 239, 243);
          padding: 65px;
          border-radius: 8px;
          width: 390px;
          height: 600px;
          text-align: center;
        }
      `}</style>

      <video autoPlay muted loop id="video-background">
        <source src="/videos/Untitled video - Made with Clipchamp.mp4" type="video/mp4" />
      </video>

      <div
        style={{
          fontFamily: "Arial, sans-serif",
          overflow: "hidden",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          height: "100vh",
          width: "100%",
          margin: 0,
          paddingRight: "50px",
        }}
      >
        <div className="login-container">
          <h1>Welcome Back!</h1>

          <form onSubmit={handleSubmit} autoComplete="off">
            <div style={{ marginBottom: "20px", textAlign: "left" }}>
              <label style={{ fontWeight: "bold", marginBottom: "6px", display: "block" }}>
                Email or Username
              </label>
              <input
                type="text"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px", textAlign: "left" }}>
              <label style={{ fontWeight: "bold", marginBottom: "6px", display: "block" }}>
                Password
              </label>
              <input
                type="password"
                placeholder="Admin@123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #ccc",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "10px",
                backgroundColor: "#007bff",
                border: "none",
                borderRadius: "6px",
                fontSize: "16px",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Login
            </button>

            <div style={{ fontSize: "14px", marginTop: "10px" }}>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                required
              />
              <label style={{ marginLeft: "5px" }}>I agree</label>
            </div>

            <p style={{ marginTop: "12px" }}>
              <a href="#">Forgot your password?</a>
            </p>
            <p>
              New user? <a href="#">Create an account</a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
