import '../CSS/Signin.css';
import { Link, useNavigate } from 'react-router-dom';
import uno from '../img/uno.jpg';
import { useState } from 'react';

const Registro = () => {

  const navigate = useNavigate();

  const [Usuario, setUsuario] = useState("");
  const [Correo, setCorreo] = useState("");
  const [Contra, setContra] = useState("");
  const [Confirmar, setConfirmar] = useState("");

  const handleRegister = async () => {
    if (!Usuario || !Correo || !Contra || !Confirmar) {
      alert("Todos los campos son obligatorios");
      return;
    }

    if (Contra !== Confirmar) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/crear", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          Usuario,
          Correo,
          Contra,
          Rol: "usuario"
        })
      });

      const text = await response.text();

      if (!response.ok) {
        alert(text);
        return;
      }

      alert("Usuario registrado. Ahora inicia sesión.");
      navigate("/");

    } catch (error) {
      console.error("Error:", error);
      alert("No se pudo conectar al servidor");
    }
  };

  return (
    <div className="signin-wrapper">
      <div className="singin">

        <div className="tituloSignin">
          <h2>Share App</h2>
        </div>

        <div className="contenidoSignin">

          <div className="img-container">
            <img className="imalogin" src={uno} alt="registro" />
          </div>

          <div className="form-container">
            <div className="formularioSignin">

              <input 
                type="text" 
                placeholder="Nombre completo"
                onChange={(e) => setUsuario(e.target.value)}
              />

              <input 
                type="email" 
                placeholder="Correo electrónico"
                onChange={(e) => setCorreo(e.target.value)}
              />

              <input 
                type="password" 
                placeholder="Contraseña"
                onChange={(e) => setContra(e.target.value)}
              />

              <input 
                type="password" 
                placeholder="Confirmar contraseña"
                onChange={(e) => setConfirmar(e.target.value)}
              />

              <button className="signiboton" onClick={handleRegister}>
                Registrarse
              </button>

              <p className="pregunta">
                <Link to="/">¿ya tienes cuenta?</Link>
              </p>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Registro;
