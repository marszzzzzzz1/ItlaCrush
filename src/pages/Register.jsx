import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import "../styles/NewCrush.css";

export default function Register() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      navigate("/login");
    } catch (error) {
      alert("Error al registrar: " + (error.message || "Algo salió mal."));
    }
  };

  return (
    <div className="page-container">
      <div className="form-page content-wrapper">
        <div className="form-card">
          
          <h1 className="form-logo">💜</h1>
          <h2 className="form-title">Únete a ITLA Crush</h2>
          <p className="form-subtitle">Crea tu cuenta ahora</p>
          
          <form className="form" onSubmit={handleRegister}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nombre</label>
              <div className="input-wrapper">
                <User className="input-icon" />
                <input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  className="form-input"
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="apellido">Apellido</label>
              <div className="input-wrapper">
                <User className="input-icon" />
                <input
                  id="apellido"
                  type="text"
                  placeholder="Tu apellido"
                  className="form-input"
                  onChange={(e) => setApellido(e.target.value)}
                  required
                />
              </div>
            </div>
            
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
                />
              </div>
            </div>
            
            <button type="submit" className="btn-submit">
              Crear Cuenta <ArrowRight size={20} />
            </button>
            
            <div className="form-footer" style={{ marginTop: '15px' }}>
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" style={{ color: '#d2c0ff', fontWeight: 'bold' }}>
                Inicia sesión
              </Link>
            </div>

            <p className="form-footer" style={{ fontSize: '0.8rem' }}>
              Al registrarte, aceptas nuestros términos de confidencialidad ❤️
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
