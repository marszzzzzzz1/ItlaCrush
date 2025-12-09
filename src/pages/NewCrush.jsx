import { useEffect, useState } from "react";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/NewCrush.css";

function NewCrush() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [usuarios, setUsuarios] = useState([]);
  const [destTipo, setDestTipo] = useState("usuario");
  const [destId, setDestId] = useState("");
  const [destNombreOtro, setDestNombreOtro] = useState("");

  const [esPublica, setEsPublica] = useState(true);
  const [esAnonima, setEsAnonima] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const snap = await getDocs(collection(db, "users"));
        const lista = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUsuarios(lista);
      } catch (err) {
        alert("Error cargando usuarios");
      }
    };
    cargarUsuarios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mensaje.trim()) {
      alert("Debes escribir un mensaje");
      return;
    }

    if (destTipo === "usuario" && !destId) {
      alert("Selecciona un destinatario");
      return;
    }

    if (destTipo === "otro" && !destNombreOtro.trim()) {
      alert("Escribe el nombre del destinatario");
      return;
    }

    let destNombre = "";

    if (destTipo === "usuario") {
      const u = usuarios.find((x) => x.id === destId);
      destNombre = `${u.nombre} ${u.apellido}`;
    } else {
      destNombre = destNombreOtro.trim();
    }

    try {
      await addDoc(collection(db, "declaraciones"), {
        autorId: user.uid,
        autorEmail: user.email,
        esPublica,
        esAnonima,
        destinatarioId: destTipo === "usuario" ? destId : null,
        destinatarioNombre: destNombre,
        mensaje,
        createdAt: serverTimestamp(),
      });

      alert("Declaración enviada 💌");
      navigate("/");
    } catch {
      alert("Error enviando declaración");
    }
  };

  return (
    <div className="page-container">
      <main className="form-page">
        <div className="form-card">

          <h1 className="form-title">Nueva Declaración 💜</h1>
          <p className="form-subtitle">Expresa tu sentimiento de forma sincera y hermosa 💌</p>

          <form onSubmit={handleSubmit} className="form">

            <div className="form-group">
              <label className="form-label">Destinatario</label>

              <select
                className="form-input"
                value={destTipo === "usuario" ? destId : "otro"}
                onChange={(e) => {
                  if (e.target.value === "otro") {
                    setDestTipo("otro");
                    setDestId("");
                  } else {
                    setDestTipo("usuario");
                    setDestId(e.target.value);
                  }
                }}
              >
                <option value="">-- Selecciona --</option>

                {usuarios.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nombre} {u.apellido}
                  </option>
                ))}

                <option value="otro">OTRO (Escribir nombre)</option>
              </select>
            </div>

            {destTipo === "otro" && (
              <div className="form-group">
                <label className="form-label">Nombre del destinatario</label>
                <input
                  type="text"
                  className="form-input"
                  value={destNombreOtro}
                  onChange={(e) => setDestNombreOtro(e.target.value)}
                  placeholder="Ej: Mi amor secreto"
                />
              </div>
            )}

            <div className="radio-group">
              <label>
                <input
                  type="checkbox"
                  checked={esPublica}
                  onChange={(e) => setEsPublica(e.target.checked)}
                /> 📢 Declaración pública
              </label>

              <label>
                <input
                  type="checkbox"
                  checked={esAnonima}
                  onChange={(e) => setEsAnonima(e.target.checked)}
                /> 🙈 Enviar anónima
              </label>
            </div>

            <div className="form-group">
              <label className="form-label">Mensaje ✨</label>
              <textarea
                value={mensaje}
                onChange={(e) => setMensaje(e.target.value)}
                placeholder="Escribe tu declaración aquí..."
              />
            </div>

            <button className="btn-submit" type="submit">
              Enviar declaración 💌
            </button>
          </form>

          <p className="form-footer">❤️ Tu declaración será tratada con respeto y confidencialidad.</p>
        </div>
      </main>
    </div>
  );
}

export default NewCrush;
