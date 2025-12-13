import { useState } from "react";

const CrearPost = ({ onPostCreated }) => {
  const [texto, setTexto] = useState("");

  const handleCrear = async () => {
    if (!texto.trim()) return alert("La publicación no puede estar vacía");

    const user = JSON.parse(localStorage.getItem("usuario"));

    if (!user) return alert("Debes iniciar sesión para publicar");

    try {
      const res = await fetch("http://localhost:3000/publicaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuario: user.Usuario,
          correo: user.Correo,
          texto: texto
        })
      });

      if (!res.ok) return alert(await res.text());

      setTexto("");
      onPostCreated();
    } catch (error) {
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