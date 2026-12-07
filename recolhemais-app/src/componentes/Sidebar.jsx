import { NavLink } from "react-router-dom";
import logoImg from "../assets/imagens/imag.png";
import "../styles/sidebar.css";
export default function Sidebar() {
  return (
    <aside className="sidebar">
          <div className="brand">
            <img className="brand-logo" src={logoImg} alt="logo png do recolhe mais" />
            <div>
              <strong>RecolheMais</strong>
              <span>Gestão de chamados</span>
            </div>
          </div>

          <nav className="sidebar-menu">
            <NavLink to="/chamados" className="menu-item">
              <span>＋</span> Novo chamado
            </NavLink>
            <NavLink to="/meus-chamados" className="menu-item">
              <span>◷</span> Meus chamados
            </NavLink>
            {/* <NavLink to="/mapa" className="menu-item">
              <span>⌖</span> Mapa
            </NavLink> */}
            <NavLink to="/perfil" className="menu-item">
              <span>♙</span> Meu perfil
            </NavLink>
            <NavLink to="/calendario" className="menu-item">
              <span>▦</span> Calendário
            </NavLink>
          </nav>
        </aside>
  );
}