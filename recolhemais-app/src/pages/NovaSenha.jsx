import { Link } from "react-router-dom";
import "../styles/novasenha.css";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/alteracao_style.css";

// Quando mover a lógica de alteração de senha para src/services/, importe aqui:
// import { alterarSenha } from "../services/senhaService";

function NovaSenha() {
  return (
    <div className="alterar-senha-page">
    <div className="login-container">
      <h2>Alterar senha</h2>

      <form>
        <div className="input-group">
          <label htmlFor="nova-senha">Nova senha</label>
          <input
            type="password"
            id="nova-senha"
            placeholder="Digite a nova senha"
          />
        </div>

        <div className="input-group">
          <label htmlFor="confirmar-senha">Confirmar nova senha</label>
          <input
            type="password"
            id="confirmar-senha"
            placeholder="Confirmar sua nova senha"
          />
        </div>

        <button type="submit">Alterar senha</button>
      </form>

      <Link to="/login">Voltar para o login</Link>
    </div>
    </div>
  );
}

export default NovaSenha;