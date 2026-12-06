// Dados do site. Edite só este arquivo para atualizar o conteúdo.
// ATENÇÃO: os textos abaixo são FICTÍCIOS, só para aprovar o layout.
window.DADOS = {
  nome: "Roberto Severo",
  titulo: "Arquiteto de software, escritor e palestrante",
  local: "São Paulo, SP",
  foto: "foto.jpg",   // sua foto de rosto (quadrada, ~400px)
  fundo: "fundo.jpg", // imagem de fundo (horizontal, ~2000px de largura)
  idioma: { texto: "English", link: "index_en.html" }, // botão que leva à versão em inglês
  fundoLivre: 0.578,      // até onde vai a área livre da imagem, da esquerda (0 a 1). O box fica centralizado nela.
  bio: [
    "Há mais de 25 anos desenho sistemas que precisam funcionar de verdade. Hoje ajudo empresas a levar inteligência artificial do slide para a produção, sem perder o bom senso pelo caminho.",
    "Escrevo sobre tecnologia, sobre gente e, às vezes, sobre o universo e tudo mais. Gosto de conversas que começam com \"e se...\"."
  ],
  botao: { texto: "Fale comigo", link: "mailto:contato@rsevero.com" },
  curriculo: { texto: "Currículo", link: "cv_pt.html" }, // botão para o currículo
  contatos: [
    { tipo: "email",    texto: "contato@rsevero.com",           link: "mailto:contato@rsevero.com" },
    { tipo: "linkedin", texto: "linkedin.com/in/rsevero",    link: "https://www.linkedin.com/in/rsevero" },
    { tipo: "whatsapp", texto: "+55 11 98181-4481",                link: "https://wa.me/5511981814481" }
  ],
  secoes: [
    {
      titulo: "Livros",
      itens: [
        { nome: "Da arquitetura ao prompt", detalhe: "2026 · Editora Exemplo", link: "#" },
        { nome: "Eu, Robô: uma análise atual", detalhe: "2025 · Editora Exemplo", link: "#" }
      ]
    },
    {
      titulo: "Palestras",
      itens: [
        { nome: "IA em produção: o que ninguém conta", detalhe: "Conferência Exemplo · 2026", link: "" },
        { nome: "Arquitetura para quem não é arquiteto", detalhe: "Meetup Exemplo · 2025", link: "" },
        { nome: "Asimov tinha razão?", detalhe: "Feira do Livro Exemplo · 2025", link: "" }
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
