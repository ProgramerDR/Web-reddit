import Menu from "../Componentes/Menu";
import Posts from "../Componentes/Posts";
import CrearPost from "../Componentes/CrearPost";
import { useState } from "react";

const Principal = () => {
  const [refresh, setRefresh] = useState(false);

  const recargar = () => setRefresh(!refresh);

  return (
    <div>
      <Menu />

      <CrearPost onPostCreated={recargar} />

      <Posts key={refresh} />
    </div>
  );
};

export default Principal;
