import { useState } from 'react';
import '../componentes/css/contato.css'
function Formulario() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [mensagem, setMensagem] = useState('');
    const [feedback, setFeedback] = useState('Envio simulado. Nenhum dado será transmitido.');

    const handleSubmit = (e) => {
        e.preventDefault();
        setFeedback(`Olá ${nome.trim()}`);
        setNome('');
        setEmail('');
        setMensagem('');
    };

    return (
        <main className="contato-page">
            <section className="contato-container">
                <div className="contato-info">
                    <span className="contato-tag">&#10022; CONTATO</span>
                    <h1>Fale com a casa.</h1>
                    <p>
                        Tem uma dúvida sobre o cardápio ou quer deixar uma sugestão? Escreva sua mensagem no formulário.
                    </p>
                    <div className="contato-icone">&#9993;</div>
                </div>

                <div className="contato-box">
                    <form onSubmit={handleSubmit}>
                        <div className="campo-grupo">
                            <label htmlFor="nome">Nome *</label>
                            <input
                                type="text"
                                id="nome"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                placeholder="Seu nome"
                                required
                            />
                        </div>

                        <div className="campo-grupo">
                            <label htmlFor="email">E-mail *</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="voce@exemplo.com"
                                required
                            />
                        </div>

                        <div className="campo-grupo">
                            <label htmlFor="mensagem">Mensagem *</label>
                            <textarea
                                id="mensagem"
                                rows="5"
                                value={mensagem}
                                onChange={(e) => setMensagem(e.target.value)}
                                placeholder="Como podemos ajudar?"
                                required
                            />
                        </div>

                        <div className="form-rodape">
                            <button type="submit" className="btn-enviar">Enviar &rarr;</button>
                            <span className="aviso-simulado">{feedback}</span>
                        </div>
                    </form>
                </div>
            </section>
        </main>
    );
}

export default Formulario;
