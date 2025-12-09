import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { Mail, Lock, LogIn } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth"; 
import { auth } from "../firebase/firebaseConfig";
import { useAuth } from "../context/AuthContext";
import "../styles/NewCrush.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth(); 

  const handleLogin = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/declaraciones"); 
      
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      let errorMessage = "Error al iniciar sesión. Verifica tus credenciales.";

      if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        errorMessage = "Credenciales incorrectas.";
      }

      alert(errorMessage);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="form-page content-wrapper"> 
        <div className="form-card">
          
          <h1 className="form-logo">💜</h1>
          <h2 className="form-title">Bienvenido</h2>
          <p className="form-subtitle">Inicia sesión en tu cuenta</p>
          
          <form className="form" onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <div className="input-wrapper">
                <Mail className="input-icon" />
                <input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  className="form-input"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Contraseña</label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="form-input"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Cargando..." : <>Iniciar Sesión <LogIn size={20} /></>}
            </button>
            
            <p className="form-footer" style={{ marginTop: "5px", marginBottom: "0" }}>o</p>
            
            <div className="form-footer">
              ¿No tienes cuenta?{" "}
              <Link to="/register" style={{ color: "#d2c0ff", fontWeight: "bold" }}>
                Regístrate aquí
              </Link>
            </div>
          </form>
          
          <p className="form-footer" style={{ marginTop: "20px" }}>
            Tu privacidad y confianza son nuestras prioridades 💖
          </p>
        </div>
      </div>
    </div>
  );
}
