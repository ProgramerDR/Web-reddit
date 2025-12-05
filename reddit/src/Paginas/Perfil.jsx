import Menu from "../Componentes/Menu";
import '../CSS/Perfil.css';
import Postuser from "../Componentes/Postuser";
import ChatBot from "../Componentes/CahtBot";

const Perfil=()=> {
  return (
    <div>
      <Menu />
      <h2 className="titleperfil">Tus publicaciones </h2>

      <Postuser />

      <ChatBot />
        
    </div>
    
  );
}
export default Perfil;