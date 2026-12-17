import '../componentes/css/sobre.css';

// Ajuste apenas os nomes dos arquivos abaixo caso sejam diferentes na sua pasta img
import fogaoImg from '../assets/img/interior.jpg';
import fachadaImg from '../assets/img/Exterior.jpg';
import estacionamentoImg from '../assets/img/estacionamento.jpg';

function Sobre({ aoNavegar }) {
    const irParaContato = (e) => {
        e.preventDefault();
        if (aoNavegar) {
            aoNavegar('contato');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <main className="sobre-page">
            {/* BLOCO 1: História e Fogão a Lenha */}
            <section className="sobre-hero">
                <div className="sobre-container">
                    <div className="sobre-moldura">
                        <img
                            src={fogaoImg}
                            alt="Salão aconchegante da Casa do Chefe com fogão a lenha aceso"
                        />
                    </div>

                    <div className="sobre-texto">
                        <span className="sobre-tag">&#10022; NOSSA HISTÓRIA</span>
                        <h1>De panela no fogo e <em>mesa posta.</em></h1>
                        <p>
                            A Casa do Chefe nasceu com a ideia de entregar pratos de qualidade e comida caseira para esquentar o coração de nossos clientes, trazendo uma sensação de aconchego e acolhimento em nosso restaurante, com a quentura do nosso fogão de lenha e o nosso típico tempero mineiro!
                        </p>
                        <p>
                            É essa comida de família que queremos dividir com você, numa mesa em que sempre cabe mais um.
                        </p>
                        <a href="#contato" onClick={irParaContato} className="btn-converse">
                            Converse com a gente &rarr;
                        </a>
                    </div>
                </div>
            </section>

            {/* BLOCO 2: A Casa e Estrutura */}
            <section className="sobre-estrutura">
                <div className="sobre-container">
                    <div className="sobre-texto-claro">
                        <span className="sobre-tag-vinho">&#10022; O ESPAÇO</span>
                        <h2>Um pedaço de Minas feito para receber bem.</h2>
                        <p>
                            Do salão interno iluminado à varanda ao ar livre, cada detalhe foi pensado para você aproveitar sem pressa. Contamos também com <strong>estacionamento exclusivo</strong> para total comodidade da sua família.
                        </p>
                    </div>

                    <div className="sobre-galeria">
                        <img
                            src={fachadaImg}
                            alt="Fachada iluminada da Casa do Chefe à noite"
                            className="foto-principal"
                        />
                        <img
                            src={estacionamentoImg}
                            alt="Estacionamento exclusivo da Casa do Chefe"
                            className="foto-secundaria"
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Sobre;
