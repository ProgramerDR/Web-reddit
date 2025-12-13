import { BrowserRouter, Route, Routes } from "react-router-dom"
import Menu from "./Componentes/Menu.jsx";
import Signin from "./Componentes/Signin.jsx";
import Registro from "./Componentes/Registro.jsx";
import Perfil from "./Paginas/Perfil.jsx";
import Principal from "./Paginas/Principal.jsx";
import NotFound from "./Componentes/NotFound.jsx";
import PerfilUsuario from "./Componentes/PerfilUsuario.jsx";

const App=()=>(
    <BrowserRouter>

      <Routes>

        <Route path="/principal" element={<Principal /> } />
        <Route path="/" element={<Signin />} />
        <Route path="/Registro" element={<Registro />} />
        <Route path="/Perfil" element={<Perfil />} />
        <Route path="/PerfilUsuario" element={<PerfilUsuario/>}></Route>
        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
    )
export default App;