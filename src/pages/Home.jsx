import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const HeroSection = ({ user }) => (
    <div className="hero-section home-hero">

        <div className="hero-content">

            <h1 className="hero-title">
                <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>ITLA CRUSH</span> ✨
            </h1>

            <p className="hero-subtitle">
                Comparte tus sentimientos de forma anónima o pública. Exprésate libremente en nuestra
                comunidad segura y confidencial.
            </p>

            {!user ? (
                <Link to="/register" className="btn-primary hero-button">
                    ¡Regístrate Ahora!
                </Link>
            ) : (
                <Link to="/new" className="btn-primary hero-button">
                    + Nueva Declaración
                </Link>
            )}

        </div>
    </div>
);


const PublicDeclarationsSection = () => (
    <div className="content-wrapper public-section home-content-wrapper">
        <h2 className="section-title">Declaraciones que puedes hacer en nuestra web✨</h2>

        <div className="declaraciones-grid">

            <div className="declaracion-card-grid">
                <span className="card-destinatario">Para: Estudiante B.</span>
                <span className="card-like-icon" style={{ fill: 'transparent' }}>💜</span>

                <p className="card-body-grid">
                    "Te amo mucho, espero que algún día lo sepas. Eres mi inspiración en el ITLA."
                </p>

                <div className="card-footer-grid">
                    <div className="author-info">
                        <span className="tag-anonimo-background">Anónimo 👤</span>
                    </div>
                    <div className="tags">
                        <span className="tag-publica">Pública 🌍</span>
                        <span className="card-date">hace 3 días</span>
                    </div>
                </div>
            </div>

            <div className="declaracion-card-grid">
                <span className="card-destinatario">Para: Profesor M.</span>
                <span className="card-like-icon" style={{ fill: 'transparent' }}>💜</span>

                <p className="card-body-grid">
                    "Tu sonrisa ilumina mis días. Siempre te busco en la cafetería del primer piso."
                </p>

                <div className="card-footer-grid">
                    <div className="author-info">
                        <span className="tag-anonimo-background">Colega P.</span>
                    </div>
                    <div className="tags">
                        <span className="tag-publica">Pública 🌍</span>
                        <span className="card-date">hace 7 horas</span>
                    </div>
                </div>
            </div>

            <p className="no-declarations" style={{ gridColumn: '1 / -1' }}>
                ¡Regístrate o Inicia Sesión para ver más!
            </p>
        </div>
    </div>
);


export default function Home() {
    const { user } = useAuth();

    return (
        <>
            <HeroSection user={user} />
            <PublicDeclarationsSection />
        </>
    );
}
