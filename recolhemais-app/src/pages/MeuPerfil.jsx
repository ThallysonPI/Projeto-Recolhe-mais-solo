import { Link } from "react-router-dom";
import "../styles/perfil.css";
import "../styles/sidebar.css";
import Sidebar from "../componentes/Sidebar";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/perfil_style.css";

// Quando mover a lógica de perfil para src/services/, importe aqui:
// import { atualizarPerfil } from "../services/perfilService";

function Perfil() {
  return (
    <>
    <div className="perfil-page">
      {/* MENU LATERAL */}
      <Sidebar/>
      {/* CONTEÚDO PRINCIPAL */}
      <main className="main">
        {/* CABEÇALHO */}
        <header className="header">
          <div>
            <span className="header-small">Meu perfil</span>
            <h2>Seja Bem-vindo a tela de perfil </h2>
          </div>
        </header>

        {/* ÁREA DA PÁGINA */}
        <section className="content">
          <h1>Meu perfil</h1>

          <p className="subtitle">
            Gerencie suas informações pessoais e os dados da sua conta.
          </p>

          <div className="profile-layout">
            {/* CARD PRINCIPAL */}
            <div className="card profile-card">
              <div className="card-title">
                <h2>Informações pessoais</h2>
                <p>Atualize seus dados cadastrais.</p>
              </div>

              <div className="profile-header">
                <div className="avatar">J</div>

                <div className="profile-info">
                  <h3>João da Silva</h3>
                  <span>Morador</span>
                </div>

                <button type="button" className="btn-secondary">
                  Alterar foto
                </button>
              </div>

              {/* FORMULÁRIO */}
              <form>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="nome">Nome completo *</label>
                    <input
                      type="text"
                      id="nome"
                      defaultValue="João da Silva"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">E-mail *</label>
                    <input
                      type="email"
                      id="email"
                      defaultValue="joao@email.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="telefone">Telefone</label>
                    <input
                      type="tel"
                      id="telefone"
                      defaultValue="(81) 99999-9999"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="bairro">Bairro *</label>
                    <input
                      type="text"
                      id="bairro"
                      defaultValue="Santo Amaro"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="endereco">Endereço</label>
                  <input
                    type="text"
                    id="endereco"
                    defaultValue="Rua Exemplo, 123"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="referencia">Ponto de referência</label>
                  <input
                    type="text"
                    id="referencia"
                    placeholder="Digite um ponto de referência"
                  />
                </div>

                {/* BOTÕES */}
                <div className="form-actions">
                  <button type="button" className="btn-cancel">
                    Cancelar
                  </button>

                  <button type="submit" className="btn-primary">
                    Salvar alterações
                  </button>
                </div>
              </form>
            </div>

            {/* COLUNA DIREITA */}
            <div className="right-column">
              {/* SEGURANÇA */}
              <div className="card security-card">
                <h2>Segurança</h2>

                <p>Mantenha sua conta protegida.</p>

                <Link to="/alterar-perfil">
                  <button type="button" className="security-button">
                    🔒 Alterar informações do perfil
                  </button>
                </Link>
              </div>

              {/* AJUDA */}
              <div className="card help-card">
                <h2>Precisa de ajuda?</h2>

                <p>
                  Caso tenha algum problema com seus dados, entre em contato com
                  nossa equipe.
                </p>

                <button type="button" className="help-button">
                  Falar com suporte
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      </div>
    </>
  );
}

export default Perfil;