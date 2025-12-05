var express = require('express');
var bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


mongoose
  .connect('mongodb+srv://danelsaavedra:12345@cluster0.pidpj0v.mongodb.net/base')
  .then(() => console.log(" Conexión Exitosa a MongoDB"))
  .catch((err) => console.log(" Error:", err));



const UsuariosSchema = new mongoose.Schema({
  Usuario: String,
  Correo: String,
  Contra: String,
  Rol: String
});

const usuarios = mongoose.model('usuarios', UsuariosSchema);

app.post('/crear', async (req, res) => {
  try {
    const nuevoUsuario = new usuarios({
      Usuario: req.body.Usuario,
      Correo: req.body.Correo,
      Contra: req.body.Contra,
      Rol: req.body.Rol
    });

    await nuevoUsuario.save();
    res.status(201).send("Usuario Registrado");
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});

app.post('/login', async (req, res) => {
  try {
    const { Correo, Contra } = req.body;

    if (!Correo || !Contra) {
      return res.status(400).send("Correo y Contraseña son requeridos.");
    }

    const usuarioEncontrado = await usuarios.findOne({ Correo });

    if (!usuarioEncontrado) {
      return res.status(401).send("Correo no encontrado.");
    }

    res.status(200).json({
      message: "Inicio de sesión exitoso",
      user: {
        id: usuarioEncontrado._id,
        Correo: usuarioEncontrado.Correo,
        Usuario: usuarioEncontrado.Usuario,
        Rol: usuarioEncontrado.Rol
      }
    });

  } catch (error) {
    res.status(500).send("Error interno del servidor.");
  }
});




const PublicacionSchema = new mongoose.Schema({
  usuario: String,      
  correo: String,       
  texto: String,        
  fecha: { type: Date, default: Date.now }
});


const publicaciones = mongoose.model("publicaciones", PublicacionSchema);

app.post("/publicaciones", async (req, res) => {
  try {
    const nueva = new publicaciones({
      usuario: req.body.usuario,
      correo: req.body.correo,
      texto: req.body.texto
    });

    await nueva.save();
    res.status(201).send("Publicación creada");
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});


app.get("/publicaciones", async (req, res) => {
  try {
    const lista = await publicaciones.find().sort({ fecha: -1 });
    res.json(lista);
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});

app.put("/publicaciones/:id", async (req, res) => {
  try {
    await publicaciones.findByIdAndUpdate(req.params.id, {
      texto: req.body.texto
    });

    res.send("Publicación actualizada");
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});


app.delete("/publicaciones/:id", async (req, res) => {
  try {
    await publicaciones.findByIdAndDelete(req.params.id);
    res.send("Publicación eliminada");
  } catch (error) {
    res.status(500).send("Error: " + error.message);
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));
