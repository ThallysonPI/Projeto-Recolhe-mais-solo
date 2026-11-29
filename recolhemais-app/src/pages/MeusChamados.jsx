import { Link } from "react-router-dom";
import logoImg from "../assets/imagens/imag.png";
import "../styles/meuschamados.css";

// Quando mover a lógica de listagem e detalhes para src/services/, importe aqui:
// import { carregarMeusChamados } from "../services/meusChamadosService";

function MeusChamados() {
  return (
    <div className="desktop-shell">
      <aside className="sidebar">
        <div className="brand">
          <img src={logoImg} alt="logo png do recolhe mais" />
          <div>
            <strong>RecolheMais</strong>
            <span>Gestão de chamados</span>
          </div>
        </div>

        <nav className="sidebar-menu">
          <Link to="/chamados" className="menu-item">
            <span>＋</span> Novo chamado
          </Link>
          <Link to="/meus-chamados" className="menu-item active">
            <span>◷</span> Meus chamados
          </Link>
          <Link to="/mapa" className="menu-item">
            <span>⌖</span> Mapa
          </Link>
          <Link to="/perfil" className="menu-item">
            <span>♙</span> Meu perfil
          </Link>
          <Link to="/calendario" className="menu-item">
            <span>▦</span> Calendário
          </Link>
        </nav>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Meus Chamados</p>
            <h1>Bem-vindo aos Seus Chamados</h1>
          </div>
        </header>

        <section className="page">
          <div className="page-heading">
            <div>
              <h2>Meus Chamados</h2>
              <p>Acompanhe os problemas que você reportou.</p>
            </div>
          </div>

          <div className="layout-grid">
            <section className="card form-card">
              <div className="card-title">
                <div>
                  <h3>Confira as suas denúncias</h3>
                  <p>Verifique as denúncias abaixo.</p>
                </div>
              </div>
              <select id="ordenar" defaultValue="Recentes">
                <option value="Recentes">Recentes</option>
                <option value="Tipo de material">Tipo de material</option>
                <option value="Antigas">Antigas</option>
              </select>
              <div id="listaChamados" />
            </section>

            <aside className="side-column">
              <section className="card" id="detalhes">
                <h3>Detalhes do Chamado</h3>
                <p>Selecione um chamado para ver os detalhes</p>
                <p>Protocolo:</p>
                <strong id="detProtocolo">-</strong>
                <p>Tipo:</p>
                <strong id="detTipo">-</strong>
                <p>Local:</p>
                <strong id="detLocal">-</strong>
                <p>Status:</p>
                <strong id="detStatus">-</strong>
                <p>Descrição:</p>
                <strong id="detDescricao">-</strong>
                <img id="detFoto" src={undefined} alt="Foto do chamado" />
              </section>

              <section className="card reports-card">
                <h3>Seus chamados</h3>
                <div className="report-numbers">
                  <div>
                    <strong id="numAnalise">3</strong>
                    <span>Em análise</span>
                  </div>
                  <div>
                    <strong id="numAndamento">4</strong>
                    <span>Andamento</span>
                  </div>
                  <div>
                    <strong id="numConcluido">7</strong>
                    <span>Resolvidos</span>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MeusChamados;