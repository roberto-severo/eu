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
  destaque: { rotulo: "Destaque 2027", titulo: "Fundador e líder de uma nova distribuição Linux brasileira", texto: "Sou fundador e líder da iniciativa de criação de uma nova distribuição Linux feita no Brasil, com lançamento em 2027." }, // caixa de destaque logo abaixo da bio
  agregar: { // botão "o que o Roberto pode agregar": pergunta o site da empresa e abre a IA com o pedido pronto
    chamada: "Veja o que o Roberto pode agregar à sua empresa",
    pergunta: "Digite o site da sua empresa",
    exemplo: "suaempresa.com.br",
    analisar: "Analisar com:",
    aviso: "A IA lê o site da sua empresa e o meu perfil e mostra onde posso ajudar. O endereço vai direto para a IA que você escolher; este site não guarda nada.",
    erro: "Confira o endereço. Exemplo: suaempresa.com.br",
    pagina: "https://rsevero.com/eu/",
    cv: "https://rsevero.com/eu/cv_pt.html",
    prompt: [
      "Use a busca na web para abrir e ler estes três endereços antes de responder:",
      "1) Site da minha empresa: {EMPRESA}",
      "2) Página pessoal de Roberto Severo: {PAGINA}",
      "3) Currículo de Roberto Severo: {CV}",
      "",
      "Com base no que você leu, responda em português, de forma direta, para quem decide na empresa:",
      "1) Resuma em duas frases o que a minha empresa faz e em que setor atua.",
      "2) Aponte de 3 a 5 formas concretas pelas quais o Roberto pode agregar valor a ela. Em cada uma, ligue um fato do site da empresa a uma experiência que está no perfil ou no currículo dele.",
      "3) Sugira um primeiro passo pequeno e prático, como uma palestra, um workshop ou um diagnóstico.",
      "4) Diga com franqueza onde o perfil dele não se encaixa ou o que falta saber.",
      "5) Termine com 3 boas perguntas para a primeira conversa e o contato dele: contato@rsevero.com.",
      "",
      "Não invente nada sobre a empresa nem sobre o Roberto. Se não conseguir abrir algum dos endereços, diga qual e me peça as informações que faltam."
    ]
  },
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
      titulo: "Livros",
      itens: [
        { nome: "Da Arquitetura ao Prompt", detalhe: "Trabalho em progresso", link: "" },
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
