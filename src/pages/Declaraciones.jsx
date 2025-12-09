import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const timeSince = (timestamp) => {
  if (!timestamp) return "Fecha desconocida";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  const seconds = Math.floor((new Date() - date) / 1000);

  let interval = Math.floor(seconds / 31536000);
  if (interval >= 1) return `hace ${interval} año${interval > 1 ? "s" : ""}`;

  interval = Math.floor(seconds / 2592000);
  if (interval >= 1) return `hace ${interval} mes${interval > 1 ? "es" : ""}`;

  interval = Math.floor(seconds / 86400);
  if (interval >= 1) return `hace ${interval} día${interval > 1 ? "s" : ""}`;

  interval = Math.floor(seconds / 3600);
  if (interval >= 1) return `hace ${interval} hora${interval > 1 ? "s" : ""}`;

  interval = Math.floor(seconds / 60);
  if (interval >= 1) return `hace ${interval} minuto${interval > 1 ? "s" : ""}`;

  return "hace un momento";
};

const DeclarationCard = ({ declaration }) => {
  const [isFavorito, setIsFavorito] = useState(false);

  return (
    <div className="declaracion-card-grid">
      <Heart
        className={`card-like-icon ${isFavorito ? "favorito" : ""}`}
        onClick={() => setIsFavorito(!isFavorito)}
      />

      <span className="card-destinatario">
        Para: {declaration.destinatarioNombre || "Alguien especial"}
      </span>

      <p className="card-body-grid">"{declaration.mensaje}"</p>

      <div className="card-footer-grid">
        <div className="tags">
          <span className="tag-anonimo">
            {declaration.esAnonima ? "Anónimo 👤" : declaration.autorEmail}
          </span>

          <span className="tag-publica">
            {declaration.esPublica ? "Pública 🌍" : "Privada 🔒"}
          </span>
        </div>

        <span className="card-date">{timeSince(declaration.createdAt)}</span>
      </div>
    </div>
  );
};

export default function DeclaracionesPage() {
  const { user } = useAuth();
  const [declaraciones, setDeclaraciones] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargar = async () => {
      setCargando(true);

      try {
        const colRef = collection(db, "declaraciones");
        const q = query(colRef, orderBy("createdAt", "desc"));
        const snap = await getDocs(q);

        const lista = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setDeclaraciones(lista);
      } finally {
        setCargando(false);
      }
    };

    cargar();
  }, []);

  return (
    <div className="page-container">

      {/* HERO DE DECLARACIONES */}
      <div className="hero-section">
        <div className="hero-content">

          <h1 className="hero-title">
            <span style={{ color: "var(--primary)" }}>Todas las Declaraciones</span> ✨
          </h1>

          <p className="hero-subtitle">
            Explora las declaraciones enviadas por otros usuarios del ITLA 💜  
          </p>

          <Link to="/new" className="btn-primary hero-button">
            + Nueva Declaración
          </Link>

        </div>
      </div>

      {/* LISTA */}
      <div className="content-wrapper" style={{ marginTop: "30px" }}>
        
        {cargando ? (
          <p className="loading-text">Cargando declaraciones...</p>
        ) : declaraciones.length === 0 ? (
          <p className="no-declarations">
            No hay declaraciones todavía. ¡Haz la primera! 💌
          </p>
        ) : (
          <div className="declaraciones-grid">
            {declaraciones.map((d) => (
              <DeclarationCard key={d.id} declaration={d} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
