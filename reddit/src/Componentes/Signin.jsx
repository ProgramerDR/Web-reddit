import '../CSS/Signin.css';
import { Link, useNavigate } from 'react-router-dom';
import uno from '../img/uno.jpg';
import { useState } from 'react';

const Signin = () => {

  const navigate = useNavigate();

  const [Correo, setCorreo] = useState("");
  const [Contra, setContra] = useState("");

  const handleLogin = async () => {
    if (!Correo || !Contra) {
      alert("Por favor completa todos los campos");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ Correo, Contra })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Error en inicio de sesión");
        return;
      }


      localStorage.setItem("usuario", JSON.stringify(data.user));

      alert("Inicio de sesión correcto");
      navigate("/principal");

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
                type="email" 
                placeholder="correo"
                onChange={(e) => setCorreo(e.target.value)}
              />

              <input 
                type="password" 
                placeholder="contraseña"
                onChange={(e) => setContra(e.target.value)}
              />

              <button className="signiboton" onClick={handleLogin}>
                Entrar
              </button>

              <p className="pregunta">
                <Link to="/Registro">¿no tienes cuenta?</Link>
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Signin;
