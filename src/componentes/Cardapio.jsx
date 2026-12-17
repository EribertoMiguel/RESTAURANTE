import { useState } from 'react';
import '../componentes/css/cardapio.css';

// Importando as 8 imagens exatas do seu arquivo atualizado
import tropeiroImg from '../assets/img/tropeiro.jpg';
import frangoImg from '../assets/img/Frango_com_quiabo.jpg';
import vacaAtoladaImg from '../assets/img/Costela_Canjiquinha.jpg';
import tutuImg from '../assets/img/tutu.jpg';
import doceLeiteImg from '../assets/img/Doce_de_leite.jpg';
import boloFubaImg from '../assets/img/fuba.jpg';
import queijoMinasImg from '../assets/img/Queijo_Minas.jpg';
import paoQueijoImg from '../assets/img/Pao.jpg';

const pratos = [
    {
        nome: "Feijão Tropeiro",
        categoria: "principais",
        categoriaTexto: "PRINCIPAIS",
        preco: "R$ 43",
        imagem: tropeiroImg,
        descricao: "Feijão com farinha de mandioca, couve, torresmo e linguiça, com ovo frito por cima."
    },
    {
        nome: "Frango com Quiabo",
        categoria: "principais",
        categoriaTexto: "PRINCIPAIS",
        preco: "R$ 50",
        imagem: frangoImg,
        descricao: "Frango cozido no próprio caldo com quiabo, servido com um angu cremoso."
    },
    {
        nome: "Vaca Atolada",
        categoria: "principais",
        categoriaTexto: "PRINCIPAIS",
        preco: "R$ 62",
        imagem: vacaAtoladaImg,
        descricao: "Costela bovina cozida lentamente até desmanchar com mandioca macia e cheiro-verde."
    },
    {
        nome: "Tutu à Mineira",
        categoria: "principais",
        categoriaTexto: "PRINCIPAIS",
        preco: "R$ 48",
        imagem: tutuImg,
        descricao: "Feijão cremoso engrossado com farinha de mandioca, servido com linguiça, bacon, couve e arroz."
    },
    {
        nome: "Doce de Leite com Queijo Minas",
        categoria: "sobremesas",
        categoriaTexto: "SOBREMESAS",
        preco: "R$ 22",
        imagem: doceLeiteImg,
        descricao: "Doce de leite mineiro cremoso servido com fatias frescas de queijo Minas Serra da Canastra."
    },
    {
        nome: "Bolo de Fubá",
        categoria: "sobremesas",
        categoriaTexto: "SOBREMESAS",
        preco: "R$ 15",
        imagem: boloFubaImg,
        descricao: "Bolo de fubá caseiro fofinho, assado na hora e perfeito para acompanhar um café passado."
    },
    {
        nome: "Queijo Minas com Goiabada Cascão",
        categoria: "sobremesas",
        categoriaTexto: "SOBREMESAS",
        preco: "R$ 20",
        imagem: queijoMinasImg,
        descricao: "Queijo Minas em fatias com goiabada cascão. Um clássico mineiro."
    },
    {
        nome: "Pão de Queijo",
        categoria: "lanches",
        categoriaTexto: "LANCHES",
        preco: "R$ 16",
        imagem: paoQueijoImg,
        descricao: "Porção de doze pães de queijo mineiros, dourados por fora e macios por dentro."
    }
];

function Cardapio() {
    // Controla qual categoria está selecionada (substitui o clique nos botões do JS antigo)
    const [categoriaAtiva, setCategoriaAtiva] = useState("todos");

    // Filtra a lista de pratos de acordo com o estado atual
    const pratosFiltrados = categoriaAtiva === "todos"
        ? pratos
        : pratos.filter((prato) => prato.categoria === categoriaAtiva);

    return (
        <main className="cardapio">
            <section className="cardapio">
                <div>
                    <span>&#10022; À MESA</span>
                    <h1>Nosso cardápio</h1>
                    <p>
                        Conheça os clássicos da cozinha mineira que servimos na Casa do Chefe.
                    </p>
                </div>

                {/* Botões de Filtro */}
                <div className="filtros">
                    <button
                        className={`btn-filtro ${categoriaAtiva === "todos" ? "ativo" : ""}`}
                        onClick={() => setCategoriaAtiva("todos")}
                    >
                        Todos
                    </button>
                    <button
                        className={`btn-filtro ${categoriaAtiva === "lanches" ? "ativo" : ""}`}
                        onClick={() => setCategoriaAtiva("lanches")}
                    >
                        Lanches
                    </button>
                    <button
                        className={`btn-filtro ${categoriaAtiva === "principais" ? "ativo" : ""}`}
                        onClick={() => setCategoriaAtiva("principais")}
                    >
                        Principais
                    </button>
                    <button
                        className={`btn-filtro ${categoriaAtiva === "sobremesas" ? "ativo" : ""}`}
                        onClick={() => setCategoriaAtiva("sobremesas")}
                    >
                        Sobremesas
                    </button>
                </div>

                {/* Grade de Cards */}
                <div id="card">
                    {pratosFiltrados.map((prato, index) => (
                        <article className="prato-card" key={index}>
                            <img src={prato.imagem} alt={prato.nome} />
                            <div className="prato-info">
                                <span className="prato-categoria">{prato.categoriaTexto}</span>
                                <div className="prato-cabecalho">
                                    <h2>{prato.nome}</h2>
                                    <span className="prato-preco">{prato.preco}</span>
                                </div>
                                <p>{prato.descricao}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="paragrafo">Pratos e preços ilustrativos.</p>
            </section>
        </main>
    );
}

export default Cardapio;
