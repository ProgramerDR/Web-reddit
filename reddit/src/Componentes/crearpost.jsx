import { useState } from "react";

const CrearPost = ({ onPostCreated }) => {
  const [texto, setTexto] = useState("");

  const handleCrear = async () => {
    if (!texto.trim()) return alert("La publicación no puede estar vacía");

    try {
      const res = await fetch("http://localhost:3000/publicaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario: "UsuarioDemo", 
          texto
        })
      });

      if (!res.ok) {
        const err = await res.text();
        alert(err);
        return;
      }

      setTexto("");
      onPostCreated(); 
    } catch (error) {
      console.error(error);
      alert("Error al crear publicación");
    }
  };

  return (
    <div className="crear-post-container">
      <textarea
        className="crear-post-input"
        placeholder="Publica algo bro"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button className="crear-post-btn" onClick={handleCrear}>
        Publicar
      </button>
    </div>
  );
};

export default CrearPost;
