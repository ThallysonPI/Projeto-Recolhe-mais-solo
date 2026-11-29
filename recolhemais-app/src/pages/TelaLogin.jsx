import { Link } from "react-router-dom";
import "../styles/login.css";

// Quando mover a lógica de login para src/services/, importe aqui:
// import { autenticarUsuario } from "../services/loginService";

function TelaLogin() {
  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Entrar</h2>

        <form id="formlogin">
          <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              placeholder="Digite seu e-mail"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Senha</label>
            <input
              type="password"
              id="password"
              placeholder="Digite sua senha"
              required
            />
          </div>

          <div className="options">
            <label>
              <input type="checkbox" /> Lembrar de mim
            </label>
            <Link to="/alteracao-senha">Esqueceu a senha?</Link>
          </div>

          <button type="submit" className="btn-login">
            Acessar
          </button>
        </form>

        <p className="signup-text">
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}

export default TelaLogin;