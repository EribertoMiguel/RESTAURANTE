import { useState, useEffect } from 'react';
import logoRodape from '../assets/img/logo.png';

function Rodape({ aoNavegar }) {
    const [telinha, setTelinha] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 900px)");
        setTelinha(mediaQuery.matches);

        const atualizarTexto = (e) => setTelinha(e.matches);
        mediaQuery.addEventListener("change", atualizarTexto);

        return () => mediaQuery.removeEventListener("change", atualizarTexto);
    }, []);

    const voltarAoInicio = (e) => {
        e.preventDefault();
        aoNavegar('inicio');
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Rola suavemente para o topo da página
    };

    return (
        <footer className="rodape">
            <div className="logo">
                <a href="#" onClick={voltarAoInicio}><img src={logoRodape} alt="Casa do Chefe" /></a>
            </div>
            <div id="centro-header">
                <p>&copy; 2026 Casa do Chefe</p>
            </div>
            <div>
                <a className="btn-voltar" href="#" id="btn-voltar" onClick={voltarAoInicio}>
                    {telinha ? <>&uarr; Início</> : <>Voltar ao início &uarr;</>}
                </a>
            </div>
        </footer>
    );
}

export default Rodape;
