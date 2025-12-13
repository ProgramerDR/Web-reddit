import { useEffect, useState } from "react";

const PostItem = ({ post, onDelete, puedeEliminar }) => {
  const [comentarios, setComentarios] = useState([]);
  const [textoComentario, setTextoComentario] = useState("");

  const user = JSON.parse(localStorage.getItem("usuario"));

  const cargarComentarios = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/comentarios/${post._id}`
      );
      const data = await res.json();
      setComentarios(data);
    } catch (error) {
      console.error("Error cargando comentarios", error);
    }
  };

  useEffect(() => {
    cargarComentarios();
  }, [post._id]);

  const comentar = async () => {
    if (!textoComentario.trim()) return;
    if (!user) return alert("Debes iniciar sesión para comentar");

    try {
      const res = await fetch("http://localhost:3000/comentarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: post._id,
          usuario: user.Usuario,
          correo: user.Correo,
          texto: textoComentario
        })
      });

      if (!res.ok) {
        alert(await res.text());
        return;
      }

      setTextoComentario("");
      cargarComentarios(); // 🔥 CLAVE
    } catch (error) {
      alert("Error al comentar");
    }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <span className="post-user">@{post.usuario}</span>
        <span className="post-date">
          {new Date(post.fecha).toLocaleDateString()}
        </span>
      </div>

      <p className="post-text">{post.texto}</p>

      {puedeEliminar && (
        <button
          className="delete-post-btn"
          onClick={() => onDelete(post._id)}
        >
          Eliminar
        </button>
      )}

      {/* COMENTARIOS */}
      <div className="comments-section">
        <textarea
          placeholder="Escribe un comentario..."
          value={textoComentario}
          onChange={(e) => setTextoComentario(e.target.value)}
        />

        <button onClick={comentar}>Comentar</button>

        {comentarios.length === 0 && (
          <p style={{ color: "#9a9a9a", fontSize: "13px" }}>
            No hay comentarios aún
          </p>
        )}

        {comentarios.map((c) => (
          <div key={c._id} className="comment">
            <strong>@{c.usuario}</strong>
            <p>{c.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostItem;
