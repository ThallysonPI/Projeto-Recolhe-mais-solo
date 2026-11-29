import '../styles/home.css';
// Quando tiver a lógica pronta na sua pasta separada de JS, importe aqui:
// import { initHomeScripts } from "../js/script";

function Home() {
  return (
    <>
      <header id="header">
        <div className="interface">
          <section className="logo-UECI">
            <img src="/imagens/Logo_vetor_Recolhe.png" alt="Logo-Recolhe-mais" />
          </section>

          <section className="menu-desktop">
            <nav>
              <ul>
                <li><a href="#">Projetos</a></li>
                <li><a href="#">Novidades</a></li>
                <li>
                  <a
                    href="https://sites.google.com/view/ueci-startup/in%C3%ADcio"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sobre nós
                  </a>
                </li>
                <li><a href="#">Cronograma</a></li>
              </ul>
            </nav>
          </section>

          <section className="btn-contato">
            <a href="#">
              <button type="button">Fale Conosco</button>
            </a>
          </section>
        </div>
      </header>

      <section className="hero-site">
        <div className="interface">
          <div className="txt-hero">
            <h1>
              Deixe o seu futuro
              <span> mais puro</span>
            </h1>
            <p>
              Ajude a construir um futuro mais sustentável para todos.
              Utilizando o sistema de coleta seletiva, você ajuda na
              preservação do meio ambiente e reduz o impacto ambiental
              <span> causado pelo descarte irregular do lixo. </span>
            </p>

            <a href="./htmls/tela_login.html">
              <button type="button">Comece por aqui!</button>
            </a>
          </div>
        </div>
      </section>

      {/* Tamanho imagens 893x542 */}
      <section className="vantagens">
        <div className="interface">
          <article className="itens-conteiner">
            <div className="txt-itens">
              <h3><span>Bairros</span> mais<br /> limpos</h3>
              <p>
                Acompanhe e solucione o acúmulo de lixo na sua
                rua com rapidez. O UECI garente um ambiente
                urbano mais saudável, limpo e agradável para
                todos os moradores.
              </p>
            </div>

            <div className="img-itens">
              <img src="/imagens/vantagens_edit-1.png" alt="vantagem_1" />
            </div>
          </article>

          <article className="itens-conteiner">
            <div className="img-itens">
              <img src="/imagens/vantagens_edit-2.png" alt="vantagem_2" />
            </div>

            <div className="txt-itens">
              <h3><span>Poder</span> na sua<br /> mão</h3>
              <p>
                Reporte problemas de coleta em tempo real
                diretamente pelo aplicativo e acompanhe todo o
                processo de resolução do seu bairro com
                transparência total.
              </p>
            </div>
          </article>

          <article className="itens-conteiner">
            <div className="txt-itens">
              <h3><span>Cuidou,</span><br /> ganhou</h3>
              <p>
                Ganhe pontos e troféus* ao descartar corretamente e ajudar
                sua região. O seu engajamento comunitário transforma o
                bairro e rende prêmios e benefícios exclusivos.
              </p>
            </div>

            <div className="img-itens">
              <img src="/imagens/vantagens_edit-3.png" alt="vantagem_3" />
            </div>
          </article>

          <article className="itens-conteiner">
            <div className="img-itens">
              <img src="/imagens/vantagens_edit-4.png" alt="vantagem_4" />
            </div>

            <div className="txt-itens">
              <h3><span>Conexão</span> direta e<br /> Inteligente</h3>
              <p>
                Integramos você, a Prefeitura e os catadores em uma
                única rede rápida, otimizanndo rotas de coleta e
                garantindo a máxima eficiênccia no serviço público.
              </p>
            </div>
          </article>

          <article className="itens-conteiner">
            <div className="txt-itens">
              <h3><span>Valorização</span> dos<br /> Coletores</h3>
              <p>
                Promovemos o respeito e a inclusão dos catadores e garis
                locais, garantindo condições de trabalho dignas e o
                reconhecimento essencial pelo seu papel na cidade.
              </p>
            </div>

            <div className="img-itens">
              <img src="/imagens/vantagens_edit-5.png" alt="vantagem_5" />
            </div>
          </article>
        </div>
      </section>

      <section className="contato_redes_social">
        <div className="interface">
          <article className="txt-ctt-rede_social">
            <h3><span>Fale agora com a</span><br /> nossa equipe</h3>
            <p>E acompanhe as atualizaçoes nas redes sociais</p>
          </article>

          <article className="icons-contato">
            <a href="#">
              <button type="button">
                <i className="bi bi-whatsapp"></i>
                <p>Chamar no WhatsApp</p>
              </button>
            </a>
            <a href="#">
              <button type="button">
                <i className="bi bi-envelope-at-fill"></i>
                <p>Enviar E-mail</p>
              </button>
            </a>
            <a href="#">
              <button type="button">
                <i className="bi bi-instagram"></i>
                <p>Ver Instagram</p>
              </button>
            </a>
            <a href="#">
              <button type="button">
                <i className="bi bi-telephone-fill"></i>
                <p>Ligar</p>
              </button>
            </a>
          </article>
        </div>
      </section>
    </>
  );
}

export default Home;