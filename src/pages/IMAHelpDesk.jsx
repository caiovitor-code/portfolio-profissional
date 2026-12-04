
import { useEffect, useState } from "react";
import "./IMAHelpDesk.css";

function IMAHelpDesk({ language, onBack }) {
  const isPt = language === "pt";
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImage]);

  const features = isPt
    ? [
        ["01", "Gestão de chamados", "Registro, organização e acompanhamento das solicitações de suporte."],
        ["02", "Controle de prioridades", "Classificação dos chamados conforme o nível de prioridade."],
        ["03", "Fluxo de atendimento", "Acompanhamento dos status e responsáveis durante o atendimento."],
        ["04", "Aprovações", "Fluxo de aprovação para solicitações que exigem autorização."],
        ["05", "Controle de SLA", "Acompanhamento dos prazos conforme as regras definidas."],
        ["06", "Notificações", "Comunicação de atualizações e movimentações dos chamados."],
        ["07", "Histórico", "Registro das alterações e atividades realizadas nos chamados."],
        ["08", "Dashboard", "Indicadores para acompanhar o volume e o desempenho dos atendimentos."]
      ]
    : [
        ["01", "Ticket Management", "Registration, organization and tracking of support requests."],
        ["02", "Priority Control", "Ticket classification according to priority level."],
        ["03", "Support Workflow", "Tracking ticket statuses and assigned support staff."],
        ["04", "Approvals", "Approval workflows for requests that require authorization."],
        ["05", "SLA Management", "Tracking service deadlines according to defined rules."],
        ["06", "Notifications", "Updates about ticket changes and activities."],
        ["07", "History", "Records of changes and activities performed on tickets."],
        ["08", "Dashboard", "Indicators to monitor support volume and service performance."]
      ];

  const technologies = [
    {
      name: "React",
      role: isPt ? "Interface do usuário" : "User interface"
    },
    {
      name: "Node.js",
      role: isPt ? "Ambiente de execução" : "Runtime environment"
    },
    {
      name: "Express",
      role: isPt ? "Estrutura do backend" : "Backend framework"
    },
    {
      name: "PostgreSQL",
      role: isPt ? "Banco de dados" : "Database"
    },
    {
      name: "JavaScript",
      role: isPt ? "Linguagem principal" : "Main language"
    }
  ];

  return (
    <main className="ima-project-page">

      {/* APRESENTAÇÃO */}

      <section className="ima-project-hero">
        <button
          type="button"
          className="ima-back-button"
          onClick={onBack}
        >
          ← {isPt ? "Voltar ao portfólio" : "Back to portfolio"}
        </button>

        <span className="ima-project-label">
          {isPt
            ? "ESTUDO DE CASO · DESENVOLVIMENTO DE SISTEMAS"
            : "CASE STUDY · SYSTEMS DEVELOPMENT"}
        </span>

        <h1>
          IMA Help <span>Desk</span>
        </h1>

        <p>
          {isPt
            ? "Uma plataforma para gerenciamento de chamados de TI, desenvolvida para centralizar solicitações, organizar atendimentos e melhorar o acompanhamento das atividades de suporte."
            : "An IT ticket management platform developed to centralize requests, organize support activities and improve service tracking."}
        </p>

        <div className="ima-project-technologies">
          {["React", "Node.js", "Express", "PostgreSQL", "JavaScript"].map(
            (technology) => (
              <span key={technology}>{technology}</span>
            )
          )}
        </div>

        <div className="ima-project-info">
          <div>
            <small>{isPt ? "DESENVOLVIMENTO" : "DEVELOPMENT"}</small>
            <strong>{isPt ? "Concluído" : "Completed"}</strong>
          </div>

          <div>
            <small>{isPt ? "CATEGORIA" : "CATEGORY"}</small>
            <strong>
              {isPt ? "Sistema de Help Desk" : "Help Desk System"}
            </strong>
          </div>

          <div>
            <small>{isPt ? "TIPO" : "TYPE"}</small>
            <strong>
              {isPt ? "Projeto corporativo" : "Corporate project"}
            </strong>
          </div>
        </div>
      </section>

      {/* DESAFIO E SOLUÇÃO */}

      <section className="ima-case-section">
        <div className="ima-case-heading">
          <span>
            {isPt
              ? "01 — DESAFIO E DESENVOLVIMENTO"
              : "01 — CHALLENGE AND DEVELOPMENT"}
          </span>

          <h2>
            {isPt
              ? "Transformando um processo em uma solução."
              : "Turning a process into a solution."}
          </h2>
        </div>

        <div className="ima-case-columns">
          <article className="ima-case-item">
            <span className="ima-case-number">01</span>
            <div>
              <h3>{isPt ? "O desafio" : "The challenge"}</h3>
              <p>
                {isPt
                  ? "A necessidade de organizar solicitações de TI, facilitar o acompanhamento dos atendimentos e centralizar as informações relacionadas ao suporte técnico."
                  : "The need to organize IT requests, simplify service tracking and centralize information related to technical support."}
              </p>
            </div>
          </article>

          <article className="ima-case-item">
            <span className="ima-case-number">02</span>
            <div>
              <h3>{isPt ? "A solução" : "The solution"}</h3>
              <p>
                {isPt
                  ? "Desenvolvimento de uma plataforma própria para gerenciamento de chamados, com controle de status, prioridades, categorias, aprovações e histórico de atendimentos."
                  : "Development of a dedicated ticket management platform with status tracking, priorities, categories, approvals and service history."}
              </p>
            </div>
          </article>
        </div>

        <div className="ima-case-highlight">
          <span>
            {isPt
              ? "DA NECESSIDADE À IMPLEMENTAÇÃO"
              : "FROM NEED TO IMPLEMENTATION"}
          </span>

          <h3>
            {isPt
              ? "Mais organização. Mais controle. Mais visibilidade."
              : "More organization. More control. More visibility."}
          </h3>

          <p>
            {isPt
              ? "O projeto reúne funcionalidades de gestão de serviços de TI em uma única plataforma."
              : "The project brings IT service management features together in a single platform."}
          </p>
        </div>
      </section>

      {/* FUNCIONALIDADES */}

      <section className="ima-features-section">
        <div className="ima-features-heading">
          <span>
            {isPt ? "02 — RECURSOS DA PLATAFORMA" : "02 — PLATFORM FEATURES"}
          </span>

          <h2>
            {isPt ? "Funcionalidades desenvolvidas." : "Features developed."}
          </h2>

          <p>
            {isPt
              ? "Recursos desenvolvidos para organizar o fluxo de atendimento e facilitar o gerenciamento das solicitações de TI."
              : "Features developed to organize support workflows and simplify IT request management."}
          </p>
        </div>

        <div className="ima-features-grid">
          {features.map(([number, title, description]) => (
            <article className="ima-feature-card" key={number}>
              <span className="ima-feature-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ARQUITETURA */}

      <section className="ima-architecture-section">
        <div className="ima-section-heading">
          <span>
            {isPt
              ? "03 — ESTRUTURA TÉCNICA"
              : "03 — TECHNICAL STRUCTURE"}
          </span>

          <h2>
            {isPt
              ? "Tecnologias e arquitetura."
              : "Technologies and architecture."}
          </h2>

          <p>
            {isPt
              ? "Uma estrutura organizada em camadas, conectando a interface, a aplicação e a persistência dos dados."
              : "A layered structure connecting the interface, application and data persistence."}
          </p>
        </div>

        <div className="ima-architecture-flow">
          <article className="ima-architecture-node">
            <span>01</span>
            <div className="ima-architecture-icon">UI</div>
            <h3>Frontend</h3>
            <strong>React</strong>
            <p>
              {isPt
                ? "Interface e interação com o usuário."
                : "User interface and interaction."}
            </p>
          </article>

          <div className="ima-architecture-connector">→</div>

          <article className="ima-architecture-node">
            <span>02</span>
            <div className="ima-architecture-icon">API</div>
            <h3>Backend</h3>
            <strong>Node.js + Express</strong>
            <p>
              {isPt
                ? "Processamento das regras e requisições."
                : "Request handling and application logic."}
            </p>
          </article>

          <div className="ima-architecture-connector">→</div>

          <article className="ima-architecture-node">
            <span>03</span>
            <div className="ima-architecture-icon">DB</div>
            <h3>{isPt ? "Dados" : "Data"}</h3>
            <strong>PostgreSQL</strong>
            <p>
              {isPt
                ? "Armazenamento e persistência das informações."
                : "Information storage and persistence."}
            </p>
          </article>
        </div>

        <div className="ima-technology-list">
          {technologies.map((technology) => (
            <div className="ima-technology-item" key={technology.name}>
              <strong>{technology.name}</strong>
              <span>{technology.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* GALERIA REAL DO SISTEMA */}

      <section className="ima-demo-section">
        <div className="ima-section-heading">
          <span>
            {isPt ? "04 — INTERFACE DO SISTEMA" : "04 — SYSTEM INTERFACE"}
          </span>

          <h2>
            {isPt ? "O sistema em funcionamento." : "The system in action."}
          </h2>

          <p>
            {isPt
              ? "Capturas reais da plataforma desenvolvida, apresentando diferentes etapas do fluxo de atendimento."
              : "Real screenshots of the developed platform, showing different stages of the support workflow."}
          </p>
        </div>

        <div className="ima-gallery">
          <figure className="ima-gallery-item ima-gallery-featured">
            <button
              type="button"
              className="ima-gallery-image-button"
              onClick={() => setActiveImage({
                src: `${import.meta.env.BASE_URL}images/ima-helpdesk/dashboard.png`,
                alt: isPt ? "Dashboard real do IMA Help Desk" : "Real IMA Help Desk dashboard",
                title: "Dashboard"
              })}
              aria-label={isPt ? "Ampliar imagem do dashboard" : "Enlarge dashboard image"}
            >
              <img
                src={`${import.meta.env.BASE_URL}images/ima-helpdesk/dashboard.png`}
                alt={isPt ? "Dashboard real do IMA Help Desk com indicadores e lista de chamados" : "Real IMA Help Desk dashboard with indicators and ticket list"}
                loading="lazy"
              />
              <span className="ima-gallery-zoom">{isPt ? "Ampliar imagem" : "Enlarge image"} ↗</span>
            </button>
            <figcaption>
              <strong>Dashboard</strong>
              <span>
                {isPt
                  ? "Visão geral dos chamados, indicadores e acompanhamento dos atendimentos."
                  : "Overview of tickets, indicators and support tracking."}
              </span>
            </figcaption>
          </figure>

          <div className="ima-gallery-secondary">
            <figure className="ima-gallery-item">
              <button
                type="button"
                className="ima-gallery-image-button ima-gallery-image-compact"
                onClick={() => setActiveImage({
                  src: `${import.meta.env.BASE_URL}images/ima-helpdesk/novo-chamado.png`,
                  alt: isPt ? "Tela de abertura de um novo chamado" : "New ticket submission screen",
                  title: isPt ? "Abertura de chamado" : "New ticket"
                })}
                aria-label={isPt ? "Ampliar imagem da abertura de chamado" : "Enlarge new ticket image"}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/ima-helpdesk/novo-chamado.png`}
                  alt={isPt ? "Tela de abertura de um novo chamado" : "New ticket submission screen"}
                  loading="lazy"
                />
                <span className="ima-gallery-zoom">{isPt ? "Ampliar imagem" : "Enlarge image"} ↗</span>
              </button>
              <figcaption>
                <strong>{isPt ? "Abertura de chamado" : "New ticket"}</strong>
                <span>
                  {isPt
                    ? "Formulário para registrar uma solicitação de suporte."
                    : "Form used to submit a support request."}
                </span>
              </figcaption>
            </figure>

            <figure className="ima-gallery-item">
              <button
                type="button"
                className="ima-gallery-image-button ima-gallery-image-compact"
                onClick={() => setActiveImage({
                  src: `${import.meta.env.BASE_URL}images/ima-helpdesk/detalhes-chamado.png`,
                  alt: isPt ? "Tela de detalhes e classificação de um chamado" : "Ticket details and classification screen",
                  title: isPt ? "Detalhes do chamado" : "Ticket details"
                })}
                aria-label={isPt ? "Ampliar imagem dos detalhes do chamado" : "Enlarge ticket details image"}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/ima-helpdesk/detalhes-chamado.png`}
                  alt={isPt ? "Tela de detalhes e classificação de um chamado" : "Ticket details and classification screen"}
                  loading="lazy"
                />
                <span className="ima-gallery-zoom">{isPt ? "Ampliar imagem" : "Enlarge image"} ↗</span>
              </button>
              <figcaption>
                <strong>{isPt ? "Detalhes do chamado" : "Ticket details"}</strong>
                <span>
                  {isPt
                    ? "Classificação, prioridade, responsável e equipe vinculada."
                    : "Classification, priority, assignee and assigned team."}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {activeImage && (
          <div
            className="ima-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            onClick={() => setActiveImage(null)}
          >
            <button
              type="button"
              className="ima-lightbox-close"
              onClick={() => setActiveImage(null)}
              aria-label={isPt ? "Fechar imagem ampliada" : "Close enlarged image"}
            >
              ×
            </button>
            <div className="ima-lightbox-content" onClick={(event) => event.stopPropagation()}>
              <img src={activeImage.src} alt={activeImage.alt} />
              <span>{activeImage.title}</span>
            </div>
          </div>
        )}

        <p className="ima-demo-disclaimer">
          {isPt
            ? "As imagens apresentam a interface real do projeto. Informações pessoais foram ocultadas para preservar a privacidade."
            : "These images show the actual project interface. Personal names have been blurred to protect privacy."}
        </p>
      </section>

      {/* RESULTADO E APRENDIZADOS */}

      <section className="ima-results-section">
        <div className="ima-section-heading">
          <span>
            {isPt
              ? "05 — RESULTADO E APRENDIZADOS"
              : "05 — OUTCOME AND LEARNINGS"}
          </span>

          <h2>
            {isPt
              ? "Da ideia ao desenvolvimento."
              : "From idea to development."}
          </h2>

          <p>
            {isPt
              ? "O desenvolvimento do projeto permitiu aplicar conhecimentos de frontend, backend, banco de dados e organização de sistemas."
              : "The project made it possible to apply knowledge of frontend, backend, databases and software organization."}
          </p>
        </div>

        <div className="ima-results-grid">
          <article>
            <span>01</span>
            <h3>{isPt ? "Desenvolvimento Full Stack" : "Full Stack Development"}</h3>
            <p>
              {isPt
                ? "Integração entre interface, lógica da aplicação e banco de dados."
                : "Integration between interface, application logic and database."}
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>{isPt ? "Organização de processos" : "Process Organization"}</h3>
            <p>
              {isPt
                ? "Modelagem de fluxos de atendimento, estados e responsabilidades."
                : "Modeling support workflows, states and responsibilities."}
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>{isPt ? "Regras de negócio" : "Business Logic"}</h3>
            <p>
              {isPt
                ? "Implementação de recursos de controle, permissões e acompanhamento."
                : "Implementation of control, permissions and tracking features."}
            </p>
          </article>
        </div>

        <div className="ima-completion">
          <span>{isPt ? "STATUS DO PROJETO" : "PROJECT STATUS"}</span>
          <h3>{isPt ? "Desenvolvimento concluído." : "Development completed."}</h3>
          <p>
            {isPt
              ? "O desenvolvimento da plataforma foi finalizado. A implantação operacional é uma etapa independente."
              : "Platform development has been completed. Operational deployment is a separate stage."}
          </p>
        </div>
      </section>

      {/* RODAPÉ DA APRESENTAÇÃO */}

      <section className="ima-project-footer">
        <span>
          {isPt ? "FIM DO ESTUDO DE CASO" : "END OF CASE STUDY"}
        </span>

        <h2>
          {isPt
            ? "Obrigado por conhecer este projeto."
            : "Thank you for exploring this project."}
        </h2>

        <p>
          {isPt
            ? "Continue explorando minha trajetória e outros projetos."
            : "Continue exploring my background and other projects."}
        </p>

        <button
          type="button"
          className="ima-back-button ima-footer-back"
          onClick={onBack}
        >
          ← {isPt ? "Voltar ao portfólio" : "Back to portfolio"}
        </button>
      </section>

    </main>
  );
}

export default IMAHelpDesk;
