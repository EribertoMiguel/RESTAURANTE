import { useState, useEffect } from 'react';
import logo from '../assets/img/logo.png';
let segundos = 1000;

function Cabecalho({ aoNavegar }) {


    // JavaScript
    const [menuAberto, setMenuAberto] = useState(false); // Controla a classe "ativo"
    const [mouseFora, setMouseFora] = useState(false);   // Controla se o mouse saiu do menu

    // Vigia o estado: se o menu estiver aberto e o mouse sair, agenda o fechamento em 1000ms
    useEffect(() => {
        if (!menuAberto || !mouseFora) return;

        const timer = setTimeout(() => {
            setMenuAberto(false);
            setMouseFora(false);
        }, segundos);

        // Se o mouse voltar antes de 1 segundo, o próprio React limpa o timer automaticamente
        return () => clearTimeout(timer);
    }, [menuAberto, mouseFora]);

    const irPara = (e, destino) => {
        e.preventDefault();
        aoNavegar(destino);
        setMenuAberto(false);
    };

    // Fabrincando os componentes
    return (
        <header className="cabecalho">
            <nav className="navbar">
                <div className="logo">
                    <a href="#" onClick={(e) => irPara(e, 'inicio')}><img src={logo} alt="Casa do Chefe" /></a>
                </div>

                <div
                    id="centro-header"
                    onMouseLeave={() => setMouseFora(true)}
                    onMouseEnter={() => setMouseFora(false)}
                >
                    <button
                        id="btn-menu"
                        className="btn-dropdown"
                        onMouseOver={() => {
                            setMenuAberto(true);
                            setMouseFora(false);
                        }}
                        onClick={() => setMenuAberto(!menuAberto)}
                    >
                        Menu ☰
                    </button>

                    {/* Adiciona a classe "ativo" dinamicamente quando menuAberto for true */}
                    <ul className={`nav ${menuAberto ? 'ativo' : ''}`} id="lista-nav">
                        <li><a href="#" onClick={(e) => irPara(e, 'inicio')}>Início</a></li>
                        <li><a href="#" onClick={(e) => irPara(e, 'cardapio')}>Cardápio</a></li>
                        <li><a href="#" onClick={(e) => irPara(e, 'sobre')}>Nossa história</a></li>
                        <li><a href="#" onClick={(e) => irPara(e, 'contato')}>Contato</a></li>
                    </ul>
                </div>

                <div>
                    <a href="#" onClick={(e) => irPara(e, 'contato')} style={{ textDecoration: "none" }}>
                        <span className="botao-cabecalho">Fale com a casa &rarr;</span>
                    </a>
                </div>
            </nav>
        </header>
    );
}

export default Cabecalho;
