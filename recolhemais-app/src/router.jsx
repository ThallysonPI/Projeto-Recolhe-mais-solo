import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AlterarPerfil from './pages/AlterarPerfil.jsx';
import NovaSenha from './pages/NovaSenha.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Calendario from './pages/Calendario.jsx';
import Chamados from './pages/Chamados.jsx';
import DenunciaEnviada from './pages/DenunciaEnviada.jsx';
import Home from './pages/Home.jsx';
/*import Mapa from './pages/Mapa.jsx';*/
import MeuPerfil from './pages/MeuPerfil.jsx';
import MeusChamados from './pages/MeusChamados.jsx';
import TelaLogin from './pages/TelaLogin.jsx';
import EsqueciSenha from './pages/EsqueciSenha.jsx';
import VerificarCodigo from './pages/VerificarCodigo.jsx';

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<TelaLogin />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/denuncia-enviada" element={<DenunciaEnviada />} />
        <Route path="/chamados" element={<Chamados />} />
        <Route path="/meus-chamados" element={<MeusChamados />} />
        {/* <Route path="/mapa" element={<Mapa />} /> */}
        <Route path="/calendario" element={<Calendario />} />
        <Route path="/perfil" element={<MeuPerfil />} />
        <Route path="/alterar-perfil" element={<AlterarPerfil />} />
        <Route path="/nova-senha" element={<NovaSenha />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />
        <Route path="/verificar-codigo" element={<VerificarCodigo />} />
      </Routes>
    </BrowserRouter>
  );
}