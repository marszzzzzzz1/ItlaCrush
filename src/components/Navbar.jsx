import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/firebaseConfig";
import { signOut } from "firebase/auth";
import { Heart } from "lucide-react";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="nav">
      <div className="nav-inner">

        <Link to="/" className="nav-logo">
          <div className="nav-logo-icon">
            <Heart className="heart-icon" />
          </div>
          <span>ITLA CRUSH</span>
        </Link>

        <nav className="nav-links">
          {user ? (
            <Link to="/declaraciones" className="nav-link">Inicio</Link>
          ) : (
            <Link to="/" className="nav-link">Inicio</Link>
          )}
          {user && <Link to="/new" className="nav-link">Nueva Declaración</Link>}
        </nav>

        <div className="nav-actions">
          {user ? (
            <button className="btn-outline" onClick={() => signOut(auth)}>
              Cerrar Sesión
            </button>
          ) : (
            <>
              <Link to="/login" className="btn-outline">Iniciar Sesión</Link>
              <Link to="/register" className="btn-primary">Registrarse</Link>
            </>
          )}
        </div>

      </div>
    </header>
  );
}
