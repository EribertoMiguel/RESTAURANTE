import bannerImg from '../assets/img/banner.jpg';

function Banner({ aoNavegar }) {
    const irParaCardapio = (e) => {
        e.preventDefault();
        if (aoNavegar) {
            aoNavegar('cardapio');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <main className="principal">
            <section id="inicio" className="banner-hero">
                <div className="banner-sombra"></div>

                <div className="banner-conteudo">
                    <span className="banner-tag">&#10022; COZINHA TÍPICA MINEIRA</span>
                    <h1 className="banner-titulo">Minas à mesa. <br /><em>Feito de casa.</em></h1>
                    <p className="banner-descricao">
                        Feijão tropeiro, frango com quiabo, vaca atolada e <br />
                        aquele pedaço de queijo com goiabada. venha saborear!
                    </p>

                    <a href="#cardapio" onClick={irParaCardapio} className="btn-explorar">
                        Explorar cardápio &rarr;
                    </a>
                </div>

                <div>
                    <img
                        src={bannerImg}
                        className="banner-img-fundo"
                        alt="Prato típico mineiro de feijão tropeiro com torresmo, linguiça, couve e ovo frito"
                    />
                </div>
            </section>
        </main>
    );
}

export default Banner;
