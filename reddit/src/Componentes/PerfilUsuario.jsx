import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../CSS/Postuser.css";
import avatar1 from "../img/uno.jpg";

const PerfilUsuario = () => {
  const { correo } = useParams();
  const [posts, setPosts] = useState([]);

  const cargarPostsUsuario = async () => {
    try {
      const res = await fetch("http://localhost:3000/publicaciones");
      const data = await res.json();

      const postsUsuario = data.filter(
        (p) => p.correo === correo
      );

      setPosts(postsUsuario);
    } catch (error) {
      console.error("Error cargando perfil", error);
    }
  };

  useEffect(() => {
    cargarPostsUsuario();
  }, [correo]);

  return (
    <div className="user-posts-container">
      <h2 className="profile-title">@{correo}</h2>

      {posts.length === 0 ? (
        <p className="no-posts">Este usuario no ha publicado nada</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="user-post-card">
            <img src={avatar1} alt="avatar" className="user-avatar" />

            <div className="user-post-content">
              <p className="user-post-text">{post.texto}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default PerfilUsuario;
