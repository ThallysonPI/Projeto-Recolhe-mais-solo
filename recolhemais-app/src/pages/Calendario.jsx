import { Link } from "react-router-dom";
import "../styles/calendario.css";


// Quando mover a lógica do calendário para src/services/, importe aqui:
// import { inicializarCalendario } from "../services/calendarioService";

function Calendario() {
  return (
    <>
    <div className="calendario-page">
      <header className="topbar">
        <a className="brand" href="#" ariaLabel="UECÍ - Início">
          <span className="brand-mark">♻</span>
          <span>UECÍ</span>
        </a>
        <nav className="main-nav" ariaLabel="Navegação principal">
          <Link to="/chamados">Início</Link>
          <a href="#">Comunidade</a>
          <a href="#">Alertas</a>
          <a className="active" href="#">
            Calendário
          </a>
          <a href="#">Anúncios</a>
        </nav>
        <button type="button" className="nav-action" id="addEventTop">
          + Adicionar coleta
        </button>
      </header>

      <main className="page">
        <section className="page-heading">
          <div>
            <p className="eyebrow">UECÍ · CONECTANDO PESSOAS, COLETA E CIDADE</p>
            <h1>Calendário de coletas</h1>
            <p className="subtitle">
              Acompanhe os dias, horários e locais de coleta da sua região.
            </p>
          </div>
          <div className="legend">
            <span>
              <i className="dot green" /> Coleta programada
            </span>
            <span>
              <i className="dot orange" /> Aviso / alteração
            </span>
          </div>
        </section>

        <section className="calendar-layout">
          <div className="calendar-panel">
            <div className="calendar-toolbar">
              <div className="month-controls">
                <button
                  type="button"
                  className="icon-btn"
                  id="prevMonth"
                  ariaLabel="Mês anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  id="nextMonth"
                  ariaLabel="Próximo mês"
                >
                  ›
                </button>
                <h2 id="monthTitle">Novembro 2026</h2>
              </div>
              <button type="button" className="today-btn" id="todayBtn">
                Hoje
              </button>
            </div>

            <div className="weekdays" ariaHidden="true">
              <span>Dom</span>
              <span>Seg</span>
              <span>Ter</span>
              <span>Qua</span>
              <span>Qui</span>
              <span>Sex</span>
              <span>Sáb</span>
            </div>
            <div
              className="calendar-grid"
              id="calendarGrid"
              ariaLabel="Calendário mensal"
            />
          </div>

          <aside className="side-panel">
            <div className="side-heading">
              <div>
                <p className="eyebrow">AGENDA DO DIA</p>
                <h2 id="selectedDateTitle">17 de novembro</h2>
              </div>
              <span className="date-chip" id="selectedWeekday">
                Terça-feira
              </span>
            </div>
            <div id="dayEvents" className="day-events" />
            <button
              type="button"
              className="primary-btn full"
              id="addEventSide"
            >
              + Cadastrar coleta
            </button>
            <div className="info-note">
              <span className="note-icon">i</span>
              <p>
                Os eventos exibidos são fictícios e servem como exemplo para a
                equipe cadastrar a programação real.
              </p>
            </div>
          </aside>
        </section>

        <section className="upcoming-section">
          <div className="section-title">
            <div>
              <p className="eyebrow">PROGRAMAÇÃO</p>
              <h2>Próximas coletas</h2>
            </div>
            <span className="small-muted">Eventos cadastrados</span>
          </div>
          <div className="upcoming-list" id="upcomingList" />
        </section>
      </main>

      <dialog id="eventDialog" className="event-dialog">
        <form id="eventForm">
          <div className="dialog-heading">
            <div>
              <p className="eyebrow">GERENCIAR AGENDA</p>
              <h2 id="dialogTitle">Adicionar coleta</h2>
            </div>
            <button
              type="button"
              className="close-btn"
              id="closeDialog"
              ariaLabel="Fechar"
            >
              ×
            </button>
          </div>
          <input type="hidden" id="eventId" />
          <label>
            Nome da coleta
            <input
              id="eventName"
              type="text"
              placeholder="Ex.: Coleta seletiva"
              required
              maxLength="70"
            />
          </label>
          <div className="form-row">
            <label>
              Data
              <input id="eventDate" type="date" required />
            </label>
            <label>
              Horário
              <input id="eventTime" type="time" defaultValue="08:00" />
            </label>
          </div>
          <label>
            Local / bairro
            <input
              id="eventLocation"
              type="text"
              placeholder="Ex.: Boa Viagem"
              required
              maxLength="90"
            />
          </label>
          <label>
            Tipo de coleta
            <select id="eventType">
              <option value="Recicláveis">Recicláveis</option>
              <option value="Lixo comum">Lixo comum</option>
              <option value="Eletrônicos">Eletrônicos</option>
              <option value="Entulho">Entulho</option>
              <option value="Aviso">Aviso / alteração</option>
            </select>
          </label>
          <label>
            Descrição (opcional)
            <textarea
              id="eventDescription"
              rows="3"
              placeholder="Informações adicionais para os moradores..."
            />
          </label>
          <div className="dialog-actions">
            <button
              type="button"
              className="secondary-btn"
              id="cancelDialog"
            >
              Cancelar
            </button>
            <button type="submit" className="primary-btn">
              Salvar evento
            </button>
          </div>
          <p className="form-hint">
            As alterações ficam salvas neste navegador (armazenamento local).
          </p>
        </form>
      </dialog>
      </div>
    </>
  );
}

export default Calendario;