import { Link } from "react-router-dom";
import logoImg from "../assets/imagens/imag.png";
import "../styles/chamados.css";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/denuncia_style.css";

// Quando mover a lógica de chamados para src/services/, importe aqui:
// import { enviarChamado, atualizarNomeArquivo } from "../services/chamadosService";

function Chamados() {
  return (
    <>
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
            <Link to="/chamados" className="menu-item active">
              <span>＋</span> Novo chamado
            </Link>
            <Link to="/meus-chamados" className="menu-item">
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
              <p className="breadcrumb">Novo chamado</p>
              <h1>Seja Bem-vindo! ao RecolheMais</h1>
            </div>
          </header>

          <section className="page">
            <div className="page-heading">
              <div>
                <h2>Reportar problema</h2>
                <p>Abra um chamado para informar um problema na sua região.</p>
              </div>
            </div>

            <div className="layout-grid">
              <section className="card form-card">
                <div className="card-title">
                  <div>
                    <h3>Novo chamado</h3>
                    <p>Preencha os dados abaixo.</p>
                  </div>
                </div>

                <form id="ticketForm">
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="tipo">Tipo de problema *</label>
                      <select id="tipo" defaultValue="" required>
                        <option value="" disabled>
                          Selecione uma opção
                        </option>
                        <option>Coleta não realizada</option>
                        <option>Lixo acumulado</option>
                        <option>Descarte irregular</option>
                        <option>Entulho em via pública</option>
                        <option>Outro problema</option>
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="bairro">Bairro *</label>
                      <input
                        id="bairro"
                        type="text"
                        placeholder="Digite o bairro"
                        required
                      />
                    </div>

                    <div className="field field-full">
                      <label htmlFor="local">Local do problema *</label>
                      <div className="location-input">
                        <span>⌖</span>
                        <input
                          id="local"
                          type="text"
                          placeholder="Rua, número ou ponto de referência"
                          required
                        />
                      </div>
                    </div>

                    <div className="field field-full">
                      <label htmlFor="descricao">Descrição do problema *</label>
                      <textarea
                        id="descricao"
                        rows="6"
                        placeholder="Explique o que aconteceu, indicando detalhes que possam ajudar a equipe..."
                        required
                      />
                    </div>

                    <div className="field field-full">
                      <label>
                        Foto <small>(opcional)</small>
                      </label>
                      <label className="upload" htmlFor="foto">
                        <span className="upload-icon">↑</span>
                        <span>
                          <strong id="fileName">Adicionar foto</strong>
                          <small>
                            JPG, PNG ou WEBP — tamanho máximo recomendado: 5 MB
                          </small>
                        </span>
                        <span className="upload-action">Escolher arquivo</span>
                      </label>
                      <input
                        className="hidden-file"
                        id="foto"
                        type="file"
                        accept="image/*"
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button className="cancel" type="button">
                      Cancelar
                    </button>
                    <Link to="/denuncia-enviada">
                      <button className="submit" type="submit">
                        Enviar chamado →
                      </button>
                    </Link>
                  </div>
                </form>
              </section>

              <aside className="side-column">
                <section className="card status-card">
                  <div className="status-head">
                    <div>
                      <p>Status da coleta</p>
                      <strong>Regular</strong>
                    </div>
                    <div className="check">✓</div>
                  </div>
                  <p className="last-collection">Última coleta: Ontem, 18:17</p>
                </section>

                <section className="card help-card">
                  <h3>Como funciona?</h3>
                  <div className="step">
                    <b>1</b>
                    <span>Informe o tipo e o local do problema.</span>
                  </div>
                  <div className="step">
                    <b>2</b>
                    <span>
                      Adicione uma descrição e, se possível, uma foto.
                    </span>
                  </div>
                  <div className="step">
                    <b>3</b>
                    <span>Envie o chamado e acompanhe o andamento.</span>
                  </div>
                </section>

                <section className="card reports-card">
                  <h3>Seus chamados</h3>
                  <div className="report-numbers">
                    <div>
                      <strong>3</strong>
                      <span>Em análise</span>
                    </div>
                    <div>
                      <strong>4</strong>
                      <span>Andamento</span>
                    </div>
                    <div>
                      <strong>7</strong>
                      <span>Resolvidos</span>
                    </div>
                  </div>
                </section>
              </aside>
            </div>
          </section>
        </main>
      </div>

      <div className="toast" id="toast">
        Chamado enviado com sucesso!
      </div>
    </>
  );
}

export default Chamados;