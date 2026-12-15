// Dados do site. Edite só este arquivo para atualizar o conteúdo.
// ATENÇÃO: os textos abaixo são FICTÍCIOS, só para aprovar o layout.
window.DADOS = {
  nome: "Roberto Severo",
  titulo: "Arquiteto Corporativo, Business Developer, escritor e palestrante",
  local: "São Paulo, SP",
  foto: "foto.jpg",   // sua foto de rosto (quadrada, ~400px)
  fundo: "fundo.jpg", // imagem de fundo (horizontal, ~2000px de largura)
  idiomas: [ // botões de idioma no topo
    { texto: "English", link: "index_en.html" },
    { texto: "Español", link: "index_es.html" }
  ],
  fundoLivre: 0.578,      // até onde vai a área livre da imagem, da esquerda (0 a 1). O box fica centralizado nela.
  bio: [
    "Arquiteto corporativo de carteirinha (certificado TOGAF®) e defensor convicto dos padrões abertos: acredito que o futuro está em padrões criados a partir das necessidades do mercado, que envelhecem menos e ajudam as empresas a ligar a estratégia à execução.",
    "Desde 2012 represento o The Open Group, a casa do TOGAF®, do ArchiMate® e até do UNIX®, no Brasil, na Colômbia e no Peru. Dou aulas, faço palestras em vários países e, nas horas vagas, escrevo sobre o universo e tudo mais. Prefiro boas perguntas a respostas prontas."
  ],
  curriculo: { texto: "Currículo", link: "cv_pt.html" }, // botão para o currículo
  contatos: [
    { tipo: "email",    texto: "contato@rsevero.com",           link: "mailto:contato@rsevero.com" },
    { tipo: "linkedin", texto: "linkedin.com/in/rsevero",    link: "https://www.linkedin.com/in/rsevero" },
    { tipo: "whatsapp", texto: "+55 11 98181-4481",                link: "https://wa.me/5511981814481" }
  ],
  secoes: [
    {
      titulo: "Resumo",
      texto: [
        "Arquiteto corporativo com mais de 25 anos em tecnologia. Ajudo organizações a transformar tecnologia, e agora IA generativa, em resultado de negócio, com arquitetura estruturada, padrões abertos e governança sólida.",
        "Desde 2012 lidero a operação do The Open Group no Brasil, na Colômbia e no Peru, levando TOGAF®, ArchiMate®, O-PAS™ e OSDU™ à indústria, ao governo e à academia. Desde 2010 sou fundador e presidente da AEA Brasil, o capítulo brasileiro da Association of Enterprise Architects.",
        "Na docência, ministrei aulas de Arquitetura Corporativa na PUC-SP, no curso de Gestão por Processos (2011–2014), e hoje sou professor de Arquitetura Corporativa na pós-graduação da FIAP. Sou certificado TOGAF® e PMP."
      ]
    },
    {
      titulo: "Trajetória",
      subtitulo: "26 anos em tecnologia e arquitetura corporativa",
      crachas: [ // em ordem cronológica; cor = cor do cordão; icone = desenho no lugar da foto (ver app.js)
        { empresa: "Conectiva", cargo: "Analista de Sistemas", periodo: "2000–2001", cor: "#2f6fb3", icone: "codigo" },
        { empresa: "Unibanco", cargo: "Arquiteto Técnico", periodo: "2002–2005", cor: "#c0392b", icone: "banco" },
        { empresa: "Orbitall", cargo: "Arquiteto de Sistemas", periodo: "2005–2008", cor: "#e08a1e", icone: "cartao" },
        { empresa: "Cielo", cargo: "Coordenador de Arquitetura de TI", periodo: "2008–2011", cor: "#1f9e89", icone: "pagamento" },
        { empresa: "AEA Brasil", cargo: "Fundador e Presidente", periodo: "2010 – hoje", cor: "#7b4bb8", icone: "comunidade" },
        { empresa: "PUC-SP", cargo: "Professor de Arquitetura Corporativa", periodo: "2011–2014", cor: "#d4458f", icone: "formatura" },
        { empresa: "TIM Intelig", cargo: "Gerente de Arquitetura de Nuvem", periodo: "2011–2013", cor: "#3a8f3a", icone: "nuvem" },
        { empresa: "The Open Group", cargo: "Country Manager Brasil, Colômbia e Peru", periodo: "2012 – hoje", cor: "#b8912f", icone: "globo" },
        { empresa: "FIAP", cargo: "Professor de Arquitetura Corporativa", periodo: "2022 – hoje", cor: "#2a4d8f", icone: "aula" }
      ]
    },
    {
      titulo: "Livros",
      itens: [
        { nome: "Da arquitetura ao prompt", detalhe: "Trabalho em progresso", link: "" },
        { nome: "Eu, Robô: uma análise atual", detalhe: "Trabalho em progresso", link: "" },
        { nome: "Editor VI: Guia do Usuário", detalhe: "2002 · Novatec Editora", link: "" }
      ]
    },
    {
      titulo: "Algumas palestras",
      itens: [
        { nome: "Enterprise Architecture: how to initiate this journey", detalhe: "Londres · 2010", link: "" },
        { nome: "Taking Strategy to the Clouds", detalhe: "São Francisco · 2011", link: "" },
        { nome: "The Role of an Architect", detalhe: "Bradesco · São Paulo · 2026", link: "" }
      ]
    },
    {
      titulo: "Escrevo também",
      itens: [
        { nome: "O Universo e Tudo Mais", detalhe: "Blog de crônicas", link: "https://roberto-severo.github.io/Blog---O-Universo-e-Tudo-Mais/" }
      ]
    }
  ]
};
