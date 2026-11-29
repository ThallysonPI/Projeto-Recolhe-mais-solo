import { Link } from "react-router-dom";
import "../styles/denunciaenviada.css";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/denuncia_enviada.css";

function DenunciaEnviada() {
  return (
    <main className="container">
      <div className="icone-sucesso">✓</div>

      <h1>Denúncia enviada!</h1>

      <p className="mensagem">
        sua denúncia foi registrada com sucesso.
        Obrigado por ajudar a manter nossa cidade mais limpa!
      </p>

      <div className="status">
        <p>
          <strong>Status:</strong> Denúncia recebida{" "}
        </p>
        <p>Acompanhe as próximas atualizações pelo sistema.</p>
      </div>

      <Link to="/chamados" className="botao">
        Voltar para o início
      </Link>
    </main>
  );
}

export default DenunciaEnviada;