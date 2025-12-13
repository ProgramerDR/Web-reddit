import { useEffect, useState } from "react";
import "../CSS/Posts.css";
import PostContainer from "./PostContainer";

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
        posts.map((post) => (
          <PostContainer
            key={post._id}
            post={post}
            onPostDeleted={cargarPosts}
          />
        ))
      )}
    </div>
  );
};

export default Posts;
