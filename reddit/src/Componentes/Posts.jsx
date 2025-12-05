import { useEffect, useState } from "react";
import "../CSS/Posts.css";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  const cargarPosts = async () => {
    try {
      const res = await fetch("http://localhost:3000/publicaciones");
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error cargando posts", error);
    }
  };

  useEffect(() => {
    cargarPosts();
  }, []);

  return (
    <div className="posts-wrapper">
      {posts.length === 0 ? (
        <p className="no-posts">No hay publicaciones aún</p>
      ) : (
        posts.map((p) => (
          <div key={p._id} className="post-card">
            <div className="post-header">
              <span className="post-user">@{p.usuario}</span>
              <span className="post-date">
                {new Date(p.fecha).toLocaleDateString()}
              </span>
            </div>

            <p className="post-text">{p.texto}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Posts;
