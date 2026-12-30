// Site data, English version. Edit only this file to update the English page.
// NOTE: the texts below are PLACEHOLDERS, only to approve the layout.
window.DADOS = {
  nome: "Roberto Severo",
  titulo: "Enterprise Architect, Business Developer, author and speaker",
  local: "São Paulo, Brazil",
  foto: "foto.jpg",
  fundo: "fundo.jpg",
  idiomas: [ // botões de idioma no topo
    { texto: "Português", link: "index.html" },
    { texto: "Español", link: "index_es.html" }
  ],
  fundoLivre: 0.578,
  bio: [
    "A card-carrying enterprise architect (TOGAF® certified) and a firm believer in open standards: I think the future belongs to standards built from real market needs, which age better and help companies connect strategy to execution.",
    "Since 2012 I have represented The Open Group, home of TOGAF®, ArchiMate® and even UNIX®, in Brazil, Colombia and Peru. I teach, give talks in several countries and, in my spare time, write about the universe and everything. I'd rather have good questions than ready-made answers."
  ],
  destaque: { rotulo: "Highlight 2027", titulo: "Founder & Lead of a new Brazilian Linux distribution", texto: "I am the founder and lead of the initiative to create a new Linux distribution made in Brazil, launching in 2027." }, // caixa de destaque logo abaixo da bio
  agregar: { // botão "o que o Roberto pode agregar": pergunta o site da empresa e abre a IA com o pedido pronto
    chamada: "See what Roberto can bring to your company",
    pergunta: "Enter your company's website",
    exemplo: "yourcompany.com",
    analisar: "Analyze with:",
    aviso: "The AI reads your company's website and my profile and shows where I can help. The address goes straight to the AI you choose; this site stores nothing.",
    erro: "Please check the address. Example: yourcompany.com",
    pagina: "https://rsevero.com/eu/index_en.html",
    cv: "https://rsevero.com/eu/cv_en.html",
    prompt: [
      "Use web search to open and read these three addresses before answering:",
      "1) My company's website: {EMPRESA}",
      "2) Roberto Severo's personal page: {PAGINA}",
      "3) Roberto Severo's résumé: {CV}",
      "",
      "Based on what you read, answer in English, in a direct tone, for a decision maker at the company:",
      "1) Summarize in two sentences what my company does and its industry.",
      "2) Point out 3 to 5 concrete ways Roberto can add value to it. In each one, connect a fact from the company's website to an experience in his profile or résumé.",
      "3) Suggest a small, practical first step, such as a talk, a workshop or an assessment.",
      "4) Say frankly where his profile does not fit or what is still unknown.",
      "5) End with 3 good questions for a first conversation and his contact: contato@rsevero.com.",
      "",
      "Do not make up anything about the company or about Roberto. If you cannot open one of the addresses, say which one and ask me for the missing information."
    ]
  },
  curriculo: { texto: "Résumé", link: "cv_en.html" }, // botão para o currículo
  contatos: [
    { tipo: "email",    texto: "contato@rsevero.com",           link: "mailto:contato@rsevero.com" },
    { tipo: "linkedin", texto: "linkedin.com/in/rsevero",    link: "https://www.linkedin.com/in/rsevero" },
    { tipo: "whatsapp", texto: "+55 11 98181-4481",                link: "https://wa.me/5511981814481" }
  ],
  secoes: [
    {
      titulo: "Summary",
      texto: [
        "Enterprise architect with 25+ years in technology. I help organizations turn technology, and now generative AI, into real business results through structured architecture, open standards and strong governance.",
        "Since 2012 I have led The Open Group's operations in Brazil, Colombia and Peru, bringing TOGAF®, ArchiMate®, O-PAS™ and OSDU™ to industry, government and academia. Since 2010 I have been the founder and chair of AEA Brazil, the Brazilian chapter of the Association of Enterprise Architects.",
        "I taught Enterprise Architecture at PUC-SP, in the Business Process Management program (2011–2014), and today I teach Enterprise Architecture in FIAP's graduate programs. TOGAF® and PMP certified."
      ]
    },
    {
      titulo: "Books",
      itens: [
        { nome: "Da Arquitetura ao Prompt", detalhe: "Work in progress (in Portuguese)", link: "" },
        { nome: "Eu, Robô: uma análise atual", detalhe: "Work in progress (in Portuguese)", link: "" },
        { nome: "Editor VI: Guia do Usuário", detalhe: "2002 · Novatec Editora (in Portuguese)", link: "" }
      ]
    },
    {
      titulo: "Selected talks",
      itens: [
        { nome: "Enterprise Architecture: how to initiate this journey", detalhe: "London · 2010", link: "" },
        { nome: "Taking Strategy to the Clouds", detalhe: "San Francisco · 2011", link: "" },
        { nome: "The Role of an Architect", detalhe: "Bradesco · São Paulo · 2026", link: "" }
      ]
    },
    {
      titulo: "I also write",
      itens: [
        { nome: "O Universo e Tudo Mais", detalhe: "Short-story blog (in Portuguese)", link: "https://roberto-severo.github.io/Blog---O-Universo-e-Tudo-Mais/" }
      ]
    }
  ]
};
