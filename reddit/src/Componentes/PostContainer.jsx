import PostItem from "./PostItem";

const PostContainer = ({ post, onPostDeleted }) => {
  const user = JSON.parse(localStorage.getItem("usuario"));

  const puedeEliminar =
    user &&
    (user.Correo === post.correo || user.Rol === "admin");

  const eliminarPost = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta publicación?")) return;

    try {
      const res = await fetch(`http://localhost:3000/publicaciones/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          correo: user.Correo,
          rol: user.Rol
        })
      });

      if (!res.ok) {
        alert(await res.text());
        return;
      }

      onPostDeleted();
    } catch (error) {
      alert("Error al eliminar la publicación");
    }
  };

  return (
    <PostItem
      post={post}
      onDelete={eliminarPost}
      puedeEliminar={puedeEliminar}
    />
  );
};

export default PostContainer;
