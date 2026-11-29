import { Link } from "react-router-dom";

// Quando mover o CSS para src/styles/, importe aqui:
// import "../styles/alteracao_perfil.css";

// Quando mover a lógica de pré-visualização e salvamento para src/services/, importe aqui:
// import { previewImage, salvarAlteracoesPerfil } from "../services/alteracaoPerfilService";

function AlteracaoPerfil() {
  return (
    <>
      {/* Botão de Voltar no canto superior esquerdo */}
      <Link to="/perfil" className="btn-back">
        <span>←</span> Voltar
      </Link>

      <div className="profile-container">
        {/* Cabeçalho */}
        <div className="profile-header">
          <div className="avatar-container">
            <div className="avatar-wrapper">
              {/* Elemento da foto de perfil */}
              <div className="avatar-placeholder" id="avatarPreview">
                👤
              </div>

              {/* Botão verde para trocar a foto de perfil */}
              <label
                htmlFor="fileInput"
                className="btn-change-avatar"
                title="Trocar foto de perfil"
              >
                📷
              </label>
              <input type="file" id="fileInput" accept="image/*" />
            </div>
          </div>
          <h2>Meu Perfil</h2>
          <p className="subtitle">
            Mantenha seus dados pessoais e de localização atualizados
          </p>
        </div>

        {/* Formulário Organizado */}
        <form>
          <div className="form-grid">
            {/* Informações Pessoais */}
            <div className="input-group full-width">
              <label htmlFor="name">Nome Completo</label>
              <input
                type="text"
                id="name"
                defaultValue="Nome do Usuário"
              />
            </div>

            <div className="input-group">
              <label htmlFor="cpf">CPF</label>
              <input type="text" id="cpf" placeholder="000.000.000-00" />
            </div>

            <div className="input-group">
              <label htmlFor="phone">Telefone</label>
              <input
                type="tel"
                id="phone"
                defaultValue="(11) 99999-9999"
              />
            </div>

            <div className="input-group full-width">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                defaultValue="usuario@email.com"
              />
            </div>

            {/* Informações de Localização */}
            <div className="input-group">
              <label htmlFor="cep">CEP</label>
              <input type="text" id="cep" placeholder="00000-000" />
            </div>

            <div className="input-group">
              <label htmlFor="cidade">Cidade</label>
              <input type="text" id="cidade" placeholder="Ex: São Paulo" />
            </div>

            <div className="input-group">
              <label htmlFor="bairro">Bairro</label>
              <input type="text" id="bairro" placeholder="Ex: Centro" />
            </div>

            <div className="input-group">
              <label htmlFor="estado">Estado</label>
              <input type="text" id="estado" placeholder="Ex: SP" />
            </div>

            {/* NOVO CAMPO: Ponto de Referência */}
            <div className="input-group full-width">
              <label htmlFor="referencia">Ponto de Referência</label>
              <input
                type="text"
                id="referencia"
                placeholder="Ex: Próximo ao mercado, em frente à praça..."
              />
            </div>
          </div>

          {/* Grupo do Botão de Ação */}
          <div className="button-group">
            <button type="submit" className="btn-save">
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default AlteracaoPerfil;