import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/Postuser.css";
import avatar1 from "../img/uno.jpg";
import { FaCog } from "react-icons/fa";

const Postuser = () => {
  const [posts, setPosts] = useState([]);
  const user = JSON.parse(localStorage.getItem("usuario"));
  const navigate = useNavigate();

  const cargarMisPosts = async () => {
    try {
      const res = await fetch("http://localhost:3000/publicaciones");
      const data = await res.json();

      const misPosts = data.filter(
        (p) => p.correo === user.Correo
      );

      setPosts(misPosts);
    } catch (error) {
      console.error("Error cargando mis posts", error);
    }
  };

  const editarPost = async (id, textoActual) => {
    const nuevoTexto = prompt("Editar publicación:", textoActual);
    if (!nuevoTexto) return;

    try {
      await fetch(`http://localhost:3000/publicaciones/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          texto: nuevoTexto,
          correo: user.Correo
        })
      });

      cargarMisPosts();
    } catch (error) {
      alert("Error al editar publicación");
    }
  };

  const cerrarSesion = () => {
    if (!window.confirm("¿Cerrar sesión?")) return;

    localStorage.removeItem("usuario");
    navigate("/login");
  };

  useEffect(() => {
    cargarMisPosts();
  }, []);

  return (
    <div className="user-posts-container">

      {/* ICONO DE CONFIGURACIÓN */}
      <div className="settings-icon" onClick={cerrarSesion}>
        <FaCog />
      </div>

      <h2 className="profile-title">Mi perfil</h2>

      {posts.length === 0 ? (
        <p className="no-posts">No has publicado nada</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="user-post-card">
            <img src={avatar1} alt="avatar" className="user-avatar" />

            <div className="user-post-content">
              <p className="user-post-text">{post.texto}</p>

              <button
                className="edit-btn"
                onClick={() => editarPost(post._id, post.texto)}
              >
                Editar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Postuser;
