import React, { useState } from "react";
import "../CSS/ChatBoth.css"

function Emociones() {
  const [open, setOpen] = useState(false);
  const [emocion, setEmocion] = useState("");
  const [contexto, setContexto] = useState("");
  const [respuesta, setRespuesta] = useState("");

  const generarPublicacion = async () => {
    try {
      const res = await fetch("http://localhost:5500/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emocion, contexto }),
      });

      const data = await res.json();
      setRespuesta(data.texto || JSON.stringify(data));
    } catch (err) {
      console.error("Error:", err);
      setRespuesta("Error en la conexión con el backend");
    }
  };

  const limpiarHistorial = async () => {
    await fetch("http://localhost:5500/limpiar", {
      method: "POST",
    });
    setRespuesta("Historial limpiado");
  };

  return (
    <>
      {/* Botón flotante */}
      <button
        className={`chat-float-btn ${open ? "hidden" : ""}`}
        onClick={() => setOpen(true)}
      >
        💬
      </button>

      {/* Ventana flotante */}
      <div className={`chat-window ${open ? "open" : ""}`}>
        {/* Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="bot-avatar">🤖</div>
            <div>
              <h3>Agente Emociones</h3>
              <div className="status">En línea</div>
            </div>
          </div>

          <button className="close-chat-btn" onClick={() => setOpen(false)}>
            ✖
          </button>
        </div>

        {/* Mensajes / Formulario */}
        <div className="chat-messages">
          <div className="message bot-message">
            <div className="message-avatar">🤖</div>
            <div className="message-bubble">
              Hola 👋 ¿Qué emoción y contexto quieres transformar en publicación?
            </div>
          </div>

          {/* FORMULARIO ADENTRO DEL CHAT */}
          <div className="message user-message">
            <div className="message-bubble" style={{ background: "#fff", color: "#333" }}>
              <label>Emoción</label>
              <input
                type="text"
                className="chat-input"
                placeholder="Ej: feliz, triste, motivado..."
                onChange={(e) => setEmocion(e.target.value)}
              />

              <label>Contexto</label>
              <textarea
                className="chat-input"
                placeholder="Describe el contexto..."
                onChange={(e) => setContexto(e.target.value)}
              />

              <button className="send-btn" onClick={generarPublicacion}>▶</button>
              <button className="send-btn" style={{ background: "#aaa" }} onClick={limpiarHistorial}>🧹</button>
            </div>
          </div>

          {/* RESPUESTA DEL AGENTE */}
          {respuesta && (
            <div className="message bot-message">
              <div className="message-avatar">🤖</div>
              <div className="message-bubble">{respuesta}</div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Emociones;