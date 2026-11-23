import { useEffect, useState } from "react";
import Header from "./components/Header";
import IMAHelpDesk from "./pages/IMAHelpDesk";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("pt");
  const [showProject, setShowProject] = useState(false);

  useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}, [showProject]);

  useEffect(() => {
    const isEnglish = language === "en";
    document.documentElement.lang = isEnglish ? "en" : "pt-BR";
    document.title = isEnglish
      ? "Caio Vitor | IT Portfolio"
      : "Caio Vitor | Portfólio Profissional";

    const description = isEnglish
      ? "IT professional portfolio featuring technical support experience, systems development projects, infrastructure, networking and information security."
      : "Portfólio profissional de Caio Vitor, com experiência em suporte técnico e projetos de desenvolvimento de sistemas, infraestrutura, redes e segurança da informação.";

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute("content", description);

    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", document.title);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement("meta");
      ogDescription.setAttribute("property", "og:description");
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute("content", description);
  }, [language]);

  return (

    <div className="app" data-theme={theme}>
     {!showProject && (
  <Header
    theme={theme}
    setTheme={setTheme}
    language={language}
    setLanguage={setLanguage}
  />
)}

{showProject ? (
  <IMAHelpDesk
    language={language}
    onBack={() => setShowProject(false)}
  />
) : (
  <div className="portfolio-content">
    <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <span className="hero-tag">
              {language === "pt"
                ? "TECNOLOGIA E DESENVOLVIMENTO"
                : "TECHNOLOGY AND DEVELOPMENT"}
            </span>

            <h1>
              {language === "pt" ? (
                <>
                  Olá, sou <span>Caio Vitor.</span>
                  <br />
                  Profissional de Tecnologia da Informação.
                </>
              ) : (
                <>
                  Hello, I'm <span>Caio Vitor.</span>
                  <br />
                  Information Technology Professional.
                </>
              )}
            </h1>

            <p>
              {language === "pt"
                ? "Atuo com suporte técnico em ambientes corporativos e desenvolvo projetos próprios, ampliando meus conhecimentos em desenvolvimento de sistemas, infraestrutura, redes e segurança da informação."
                : "I work in technical support in corporate environments and develop personal projects while expanding my knowledge of systems development, infrastructure, networking and information security."}
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                {language === "pt" ? "Conheça meus projetos" : "Explore my projects"}
              </a>

              <a href="#contact" className="secondary-button">
                {language === "pt" ? "Entre em contato" : "Get in touch"}
              </a>
            </div>
          </div>

          
<div className="hero-decoration">
  <div className="hero-expertise">
    <div className="expertise-header">
      <span>
        {language === "pt"
          ? "ÁREAS DE ATUAÇÃO E CONHECIMENTO"
          : "AREAS OF EXPERTISE AND KNOWLEDGE"
        }
      </span>
      <span className="expertise-indicator"></span>
    </div>

    <div className="expertise-list">
      <div className="expertise-item">
        <span className="expertise-number">01</span>
        <div>
          <strong>
            {language === "pt" ? "Suporte técnico" : "Technical Support"}
          </strong>
          <small>
            {language === "pt"
              ? "Diagnóstico e resolução de problemas"
              : "Troubleshooting and problem solving"}
          </small>
        </div>
      </div>

      <div className="expertise-item">
        <span className="expertise-number">02</span>
        <div>
          <strong>
            {language === "pt" ? "Infraestrutura e redes" : "Infrastructure & Networking"}
          </strong>
          <small>
            {language === "pt"
              ? "Conectividade e ambientes de TI"
              : "Connectivity and IT environments"}
          </small>
        </div>
      </div>

      <div className="expertise-item">
        <span className="expertise-number">03</span>
        <div>
          <strong>
            {language === "pt" ? "Desenvolvimento" : "Development"}
          </strong>
          <small>
            {language === "pt"
              ? "Desenvolvimento de projetos e aplicações"
            : "Project and application development"}
          </small>
        </div>
      </div>

      <div className="expertise-item">
        <span className="expertise-number">04</span>
        <div>
          <strong>
            {language === "pt"
              ? "Segurança da informação"
              : "Information Security"}
          </strong>
          <small>
            {language === "pt"
              ? "Estudos em proteção e segurança da informação"
              : "Studies in information protection and security"}
          </small>
        </div>
      </div>
    </div>

    <div className="expertise-footer">
      {language === "pt"
        ? "TECNOLOGIA · APRENDIZADO · EVOLUÇÃO"
        : "TECHNOLOGY · LEARNING · GROWTH"}
    </div>
  </div>
</div>
        </section>

        <section id="about" className="about-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "QUEM SOU" : "WHO I AM"}
    </span>

    <h2>
      {language === "pt" ? "Sobre mim" : "About me"}
    </h2>

    <p>
      {language === "pt"
        ? "Conheça um pouco da minha trajetória e das áreas em que venho desenvolvendo minha carreira."
        : "Learn a little about my journey and the areas in which I am developing my career."}
    </p>
  </div>

  <div className="about-content">
    <div className="about-description">
      <h3>
        {language === "pt"
          ? "Tecnologia, aprendizado e evolução."
          : "Technology, learning and growth."}
      </h3>

      
<p>
  {language === "pt"
    ? "Sou profissional de Tecnologia da Informação, com experiência em suporte técnico, atendimento a usuários, diagnóstico de incidentes e manutenção de ambientes corporativos."
    : "I am an Information Technology professional with experience in technical support, user assistance, incident troubleshooting and corporate IT environment maintenance."}
</p>

<p>
  {language === "pt"
    ? "Também desenvolvo projetos próprios na área de tecnologia, aplicando conhecimentos em desenvolvimento de sistemas e buscando aprimorar minhas habilidades em infraestrutura, redes e segurança da informação."
    : "I also develop personal technology projects, applying my knowledge of systems development while improving my skills in infrastructure, networking and information security."}
</p>

<p>
  {language === "pt"
    ? "Tenho como objetivo evoluir continuamente, contribuir com soluções eficientes e ampliar minha atuação profissional na área de TI."
    : "My goal is to continuously grow, contribute to efficient solutions and expand my professional career in IT."}
</p>
    </div>

    <div className="about-areas">
      <div className="about-area-card">
        <span>01</span>
        <h4>{language === "pt" ? "Suporte técnico" : "Technical Support"}</h4>
        <p>
          {language === "pt"
            ? "Atendimento a usuários, análise de incidentes e manutenção de equipamentos e sistemas."
  : "User support, incident analysis and maintenance of equipment and systems."}
        </p>
      </div>

      <div className="about-area-card">
        <span>02</span>
        <h4>{language === "pt" ? "Desenvolvimento" : "Development"}</h4>
        <p>
          {language === "pt"
              ? "Criação de projetos próprios utilizando tecnologias de desenvolvimento web e banco de dados."
  : "Building personal projects using web development technologies and databases."}
        </p>
      </div>

      <div className="about-area-card">
        <span>03</span>
        <h4>{language === "pt" ? "Infraestrutura e redes" : "Infrastructure and Networking"}</h4>
        <p>
          {language === "pt"
          ? "Administração de recursos de rede, conectividade, protocolos e suporte a ambientes de TI."
  : "Network resource administration, connectivity, protocols and IT environment support."}
        </p>
      </div>

      <div className="about-area-card">
        <span>04</span>
        <h4>{language === "pt" ? "Segurança da informação" : "Information Security"}</h4>
        <p>
          {language === "pt"
             ? "Estudos sobre análise de redes, identificação de riscos e boas práticas de segurança."
  : "Studies in network analysis, risk identification and security best practices."}
        </p>
      </div>
    </div>
  </div>
</section>

        
<section id="skills" className="skills-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "MINHAS HABILIDADES" : "MY SKILLS"}
    </span>

    <h2>
      {language === "pt" ? "Conhecimentos" : "Skills"}
    </h2>

    <p>
      {language === "pt"
        ? "Tecnologias, ferramentas e conhecimentos que utilizo e venho desenvolvendo ao longo da minha trajetória."
        : "Technologies, tools and skills I use and have been developing throughout my career."}
    </p>
  </div>

  <div className="skills-grid">
    {[
      {
        number: "01",
        title: language === "pt" ? "Suporte técnico" : "Technical Support",
        items: ["Windows 10/11", "Hardware e software", "Suporte remoto", "Impressoras", "Diagnóstico de problemas"]
      },
      {
        number: "02",
        title: language === "pt" ? "Infraestrutura e redes" : "Infrastructure and Networking",
        items: ["TCP/IP", "DNS e DHCP", "pfSense", "Conectividade", "Firewall"]
      },
      {
        number: "03",
        title: language === "pt" ? "Desenvolvimento" : "Development",
        items: ["HTML e CSS", "JavaScript", "React", "Node.js e Express", "PostgreSQL", "Git"]
      },
      {
  number: "04",
  title: language === "pt" ? "Sistemas e segurança" : "Systems and Security",
  items: [
    "TOTVS WinThor",
    "Oracle SQL Developer",
    "Nmap",
    "Wireshark",
    language === "pt" ? "OWASP ZAP (em estudo)" : "OWASP ZAP (currently studying)"
  ]
}
    ].map((category) => (
      <article className="skill-card" key={category.number}>
        <span>{category.number}</span>
        <h3>{category.title}</h3>

        <div className="skill-tags">
          {category.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </article>
    ))}
  </div>
</section>


       
<section id="projects" className="projects-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "MEUS TRABALHOS" : "MY WORK"}
    </span>

    <h2>
      {language === "pt" ? "Projetos em destaque" : "Featured Projects"}
    </h2>

    <p>
      {language === "pt"
        ? "Projetos práticos que representam minha evolução em tecnologia, desenvolvimento e infraestrutura."
        : "Practical projects that represent my growth in technology, development and infrastructure."}
    </p>
  </div>

  <div className="projects-grid">
    <article className="project-card project-featured">
      <div className="project-top">
        <span className="project-number">01 / PRINCIPAL</span>
       <span className="project-status">
  {language === "pt" ? "Concluído" : "Completed"}
</span>
      </div>

      <h3>IMA Help Desk</h3>

      <p>
  {language === "pt"
    ? "Plataforma de gerenciamento de chamados de TI que permite registrar solicitações, acompanhar atendimentos, organizar prioridades e centralizar o histórico de suporte em um único ambiente."
    : "An IT ticket management platform that allows users to register requests, track support activities, organize priorities and centralize support history in one place."}
</p>

    <div className="project-tags">
  {["React", "Node.js", "Express", "PostgreSQL", "JavaScript"].map((item) => (
    <span key={item}>{item}</span>
  ))}
</div>

<button
  type="button"
  className="secondary-button"
  onClick={() => setShowProject(true)}
>
  {language === "pt" ? "Conhecer projeto" : "Explore project"} →
</button>

      <span className="project-category">
        {language === "pt" ? "Desenvolvimento de sistemas" : "Systems Development"}
      </span>
    </article>

    <article className="project-card">
      <div className="project-top">
        <span className="project-number">02</span>
        <span className="project-status">
          {language === "pt" ? "Projeto pessoal" : "Personal project"}
        </span>
      </div>

      <h3>Japan Together</h3>

      <p>
  {language === "pt"
    ? "Plataforma web de planejamento pessoal que reúne organização de objetivos, gerenciamento de tarefas e acompanhamento financeiro em um único ambiente."
    : "A personal planning web platform that brings together goal organization, task management and financial tracking in one place."}
</p>

      <div className="project-tags">
        {["HTML", "CSS", "JavaScript", "LocalStorage"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <a
  href="https://caiovitor-code.github.io/japan-together/"
  target="_blank"
  rel="noopener noreferrer"
  className="secondary-button"
>
  {language === "pt" ? "Acessar projeto" : "Visit project"} ↗
</a>
      <span className="project-category">
        {language === "pt" ? "Desenvolvimento web" : "Web Development"}
      </span>
    </article>
  </div>
</section>
       
<section id="labs" className="labs-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "PRÁTICA E APRENDIZADO" : "PRACTICE AND LEARNING"}
    </span>

    <h2>
      {language === "pt"
        ? "Projetos práticos"
        : "Practical Projects"}
    </h2>

    <p>
      {language === "pt"
        ? "Atividades práticas e experiências aplicadas em tecnologia e segurança da informação."
        : "Practical activities and applied experience in technology and information security."}
    </p>
  </div>

  <article className="lab-card">
    <div className="lab-header">
      <span className="project-number">01</span>
      <span className="project-status">
        {language === "pt" ? "Realizado" : "Completed"}
      </span>
    </div>

    <div className="lab-content">
      <span className="lab-category">
        {language === "pt"
          ? "SEGURANÇA DA INFORMAÇÃO"
          : "INFORMATION SECURITY"}
      </span>

      <h3>
        {language === "pt"
          ? "Auditoria de Segurança de Rede Interna"
          : "Internal Network Security Audit"}
      </h3>

      <p>
        {language === "pt"
          ? "Análise técnica de uma rede interna em ambiente corporativo autorizado, com foco no reconhecimento de dispositivos, identificação de serviços ativos e avaliação de possíveis pontos de exposição."
          : "Technical analysis of an internal network in an authorized corporate environment, focusing on device discovery, active service identification and assessment of potential exposure points."}
      </p>

      <h4>
        {language === "pt" ? "Ferramentas utilizadas" : "Tools used"}
      </h4>

      <div className="project-tags">
        {["Nmap", "Wireshark"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <span className="lab-note">
        {language === "pt"
          ? "Projeto realizado com autorização. Informações internas do ambiente preservadas."
          : "Project conducted with authorization. Internal environment information kept confidential."}
      </span>
    </div>
  </article>
</section>

<section id="experience" className="experience-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "TRAJETÓRIA PROFISSIONAL" : "CAREER JOURNEY"}
    </span>

    <h2>
      {language === "pt" ? "Experiência profissional" : "Professional Experience"}
    </h2>

    <p>
      {language === "pt"
        ? "Minha trajetória profissional e evolução na área de Tecnologia da Informação."
        : "My professional journey and growth in Information Technology."}
    </p>
  </div>

  <div className="experience-timeline">

    <article className="experience-card">
      <div className="experience-indicator">
        <span></span>
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <span className="experience-period">
              {language === "pt"
                ? "Janeiro de 2026 – Atual"
                : "January 2026 – Present"}
            </span>

            <h3>
  {language === "pt" ? "Assistente de TI" : "IT Assistant"}
</h3>
            <h4>IMA EPIS</h4>
          </div>

          <span className="experience-status">
            {language === "pt" ? "Atual" : "Current"}
          </span>
        </div>

        <p className="experience-description">
          {language === "pt"
            ? "Atuação no suporte técnico e na sustentação do ambiente de TI, contribuindo para a disponibilidade dos recursos tecnológicos e resolução de incidentes."
            : "Working in technical support and IT environment maintenance, contributing to technology resource availability and incident resolution."}
        </p>

        <h4 className="experience-subtitle">
          {language === "pt" ? "Principais atividades" : "Main responsibilities"}
        </h4>

        <ul className="experience-list">
          {(language === "pt"
            ? [
                "Atendimento aos usuários e resolução de problemas de hardware e software.",
                "Diagnóstico de problemas de TCP/IP, DNS, DHCP, gateway e conectividade.",
                "Administração e suporte ao firewall pfSense.",
                "Consultas e atualização de dados utilizando Oracle SQL Developer.",
                "Suporte ao sistema corporativo TOTVS WinThor.",
                "Instalação, configuração e manutenção de computadores e impressoras.",
                "Administração de acessos, permissões e boas práticas de segurança."
              ]
            : [
                "User support and hardware and software troubleshooting.",
                "Diagnosis of TCP/IP, DNS, DHCP, gateway and connectivity issues.",
                "pfSense firewall administration and support.",
                "Data queries and updates using Oracle SQL Developer.",
                "Support for the TOTVS WinThor corporate system.",
                "Computer and printer installation, configuration and maintenance.",
                "Access management, permissions and security best practices."
              ]).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
        </ul>

        <div className="experience-tags">
          {["Windows 10/11", "pfSense", "Oracle SQL", "TOTVS WinThor", "TCP/IP"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>

    <article className="experience-card">
      <div className="experience-indicator">
        <span></span>
      </div>

      <div className="experience-content">
        <div className="experience-header">
          <div>
            <span className="experience-period">
              {language === "pt"
                ? "Novembro de 2024 – Dezembro de 2025"
                : "November 2024 – December 2025"}
            </span>

            <h3>
  {language === "pt" ? "Assistente de TI" : "IT Assistant"}
</h3>
            <h4>Manada Animal</h4>
          </div>
        </div>

        <p className="experience-description">
          {language === "pt"
            ? "Atuação no suporte técnico aos usuários, manutenção de equipamentos e suporte aos sistemas e recursos tecnológicos da empresa."
            : "Worked in technical support, equipment maintenance and assistance with the company's systems and technology resources."}
        </p>

        <h4 className="experience-subtitle">
          {language === "pt" ? "Principais atividades" : "Main responsibilities"}
        </h4>

        <ul className="experience-list">
          {(language === "pt"
            ? [
                "Suporte técnico aos usuários e resolução de problemas de hardware e software.",
                "Suporte e utilização do sistema Bling.",
                "Configuração e suporte a impressoras.",
                "Instalação e manutenção de computadores e periféricos.",
                "Suporte à infraestrutura e conectividade do ambiente corporativo.",
                "Atendimento e acompanhamento de solicitações técnicas."
              ]
            : [
                "User support and hardware and software troubleshooting.",
                "Support and use of the Bling system.",
                "Printer configuration and support.",
                "Computer and peripheral installation and maintenance.",
                "Support for corporate infrastructure and connectivity.",
                "Technical request assistance and follow-up."
              ]).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
        </ul>

        <div className="experience-tags">
          {["Suporte técnico", "Bling", "Impressoras", "Hardware", "Windows"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </article>

  </div>
</section>

<section id="contact" className="contact-section">
  <div className="section-heading">
    <span className="section-tag">
      {language === "pt" ? "VAMOS CONVERSAR" : "LET'S TALK"}
    </span>

    <h2>
      {language === "pt" ? "Entre em contato" : "Get in touch"}
    </h2>

    <p>
      {language === "pt"
        ? "Estou aberto a oportunidades profissionais, conexões e novos projetos na área de Tecnologia da Informação."
        : "I am open to professional opportunities, connections and new projects in Information Technology."}
    </p>
  </div>

  <div className="contact-grid">
    <a href="mailto:caio.vitor10@outlook.com" className="contact-card">
      <h3>E-mail</h3>
      <p>caio.vitor10@outlook.com</p>
      <span>{language === "pt" ? "Enviar mensagem" : "Send an email"} →</span>
    </a>

    <a
      href="https://www.linkedin.com/in/caio-vitor-b028992a0/"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <h3>LinkedIn</h3>
      <p>Caio Vitor</p>
      <span>{language === "pt" ? "Acessar perfil" : "View profile"} →</span>
    </a>

    <a
      href="https://github.com/caiovitor-code"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <h3>GitHub</h3>
      <p>caiovitor-code</p>
      <span>{language === "pt" ? "Ver projetos" : "View projects"} →</span>
    </a>

    <a
      href="https://wa.me/5531984984657"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-card"
    >
      <h3>WhatsApp</h3>
      <p>{language === "pt" ? "Contato direto" : "Direct contact"}</p>
      <span>{language === "pt" ? "Iniciar conversa" : "Start a conversation"} →</span>
    </a>
  </div>
</section>
      </main>   

<footer className="footer">
  <div className="footer-content">
    <div className="footer-brand">
      <a href="#home" className="footer-logo">
        Caio Vitor<span>.</span>
      </a>

      <p className="footer-description">
        {language === "pt"
          ? "SUPORTE DE TI · TECNOLOGIA · DESENVOLVIMENTO"
          : "IT SUPPORT · TECHNOLOGY · DEVELOPMENT"}
      </p>
    </div>

    <div className="footer-social">
      <a
        href="https://www.linkedin.com/in/caio-vitor-b028992a0/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
      <span className="footer-icon-text">in</span>
      </a>

      <a
        href="https://github.com/caiovitor-code"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <span className="footer-icon-text">GitHub</span>
      </a>
    </div>
  </div>

  <div className="footer-bottom">
    <p>
      © {new Date().getFullYear()} Caio Vitor.{" "}
      {language === "pt"
        ? "Todos os direitos reservados."
        : "All rights reserved."}
    </p>
    <a href="#home" className="footer-back-top">
      {language === "pt" ? "Voltar ao topo" : "Back to top"}
      <span aria-hidden="true">↑</span>
    </a>
  </div>
          </footer>
      </div>
    )}
    </div>
  );
}

export default App;
