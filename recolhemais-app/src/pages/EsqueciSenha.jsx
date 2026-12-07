import { Link } from "react-router-dom";


function EsqueciSenha() {
  return (
    <div className="alterar-senha-page">
    <div className="login-container">
      <h2>Esqueci minha senha</h2>
      <form>
        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Um codigo de verificação sera enviado ao seu email" required/>
        </div>
        <button type="submit">Enviar código de verificação</button>
      </form>
      <Link to="/verificar-codigo">Voltar para o login</Link>
    </div>
    </div>
  );
}

export default EsqueciSenha;