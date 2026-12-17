import { useState } from 'react';
import './App.css'
import Cabecalho from './componentes/Cabecalho'
import Rodape from './componentes/Rodape'
import Banner from './componentes/Banner'
import Formulario from './componentes/Formulario';
import Cardapio from './componentes/Cardapio'
import Sobre from './componentes/Sobre';
// Depois você importa aqui: Inicio, Cardapio, Sobre
function App() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <Cabecalho aoNavegar={setPagina} />
      {pagina === 'inicio' && <Banner aoNavegar={setPagina} />}
      {pagina === 'contato' && <Formulario />}
      {pagina === 'cardapio' && <Cardapio />}
      {pagina === 'sobre' && <Sobre aoNavegar={setPagina} />}
      <Rodape aoNavegar={setPagina} />
    </>
  )
}

export default App
