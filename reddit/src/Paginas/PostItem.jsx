const PostItem = ({ post, onDelete, puedeEliminar }) => {
  return (
    <div className="post-card">
      <div className="post-header">
        <span className="post-user">u/{post.usuario}</span>
        <span className="post-email">{post.correo}</span>
      </div>

      <p className="post-texto">{post.texto}</p>

      <div className="post-actions">
        {puedeEliminar && (
          <button onClick={() => onDelete(post._id)}>
            🗑️ Eliminar
          </button>
        )}
      </div>
    </div>
  );
};

export default PostItem;
