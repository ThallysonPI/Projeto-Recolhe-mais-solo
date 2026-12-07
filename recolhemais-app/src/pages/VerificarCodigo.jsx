import { Link } from "react-router-dom";
function VerificarCodigo() {
  return (
    <div className="alterar-senha-page">
    <div className="login-container">
      <h2>Verificar código</h2>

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

      <Link to="/nova-senha">Voltar para o login</Link>
    </div>
    </div>
  );
}

export default VerificarCodigo;