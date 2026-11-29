import { Link } from "react-router-dom";
import logoMelhorada from "../assets/imagens/logo_melhorada.png";
import "../styles/cadastro.css";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/cadastro_style.css";

// Quando mover a lógica de cadastro para src/services/, importe aqui:
// import { alternarTipoCadastro, enviarCadastro } from "../services/cadastroService";

function Cadastro() {
  return (
    <div className="cadastro-page">
    <div className="container-principal">
      <div className="recolhe-mais">
        <Link to="/login">
          <img src={logoMelhorada} alt="logo recolhe mais" />
        </Link>
      </div>

      <div className="botoes">
        <button type="button" className="btn-morador">
          Morador
        </button>
        <button type="button" className="btn-empresa">
          Empresa
        </button>
      </div>

      <form id="formCadastro" method="post" className="formulario-cadastro">
        <fieldset className="campos-morador">
          <legend hidden>Dados do Morador</legend>

          <label htmlFor="nome">Nome:</label>
          <input type="text" id="nome" name="nome" required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="contato">Telefone / Whatsapp</label>
          <input type="tel" name="contato" id="contato" />

          <label htmlFor="cep">CEP:</label>
          <input
            type="text"
            id="cep"
            name="cep"
            maxLength="9"
            inputMode="numeric"
            pattern="\d{5}-?\d{3}"
            placeholder="00000-000"
            title="Digite no formato 00000-000"
            required
          />

          <label htmlFor="bairro">Bairro:</label>
          <input type="text" id="bairro" name="bairro" required />

          <label htmlFor="senha">Senha:</label>
          <input type="password" id="senha" name="senha" required />
        </fieldset>

        <fieldset className="campos-empresa" hidden>
          <legend hidden>Dados da empresa</legend>

          <label htmlFor="razao-social">Razão social:</label>
          <input type="text" id="razao-social" name="razaoSocial" />

          <label htmlFor="cnpj">CNPJ:</label>
          <input
            type="text"
            id="cnpj"
            name="cnpj"
            maxLength="18"
            inputMode="numeric"
            pattern="\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2}"
            placeholder="00.000.000/0000-00"
            title="Digite no formato 00.000.000/0000-00"
          />

          <label htmlFor="gestor">Nome do Gestor</label>
          <input type="text" id="gestor" name="gestor" />

          <label htmlFor="Telefone-coorporativo">Telefone / WhatsApp Corporativo:</label>
          <input
            type="tel"
            id="Telefone-coorporativo"
            name="Telefone / WhatsApp Corporativo"
          />

          <label htmlFor="email-empresa">E-mail corporativo:</label>
          <input type="email" id="email-empresa" name="emailEmpresa" />

          <label htmlFor="sede">Endereço da Sede</label>
          <input type="text" id="sede" name="sede" />

          <label htmlFor="areas-atendidas">Áreas atendidas:</label>
          <input type="text" id="areas-atendidas" name="areasAtendidas" />

          <label htmlFor="senha-empresa">Senha:</label>
          <input type="password" id="senha-empresa" name="senhaEmpresa" />
        </fieldset>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
    </div>
  );
}

export default Cadastro;