// Datos del sitio, versión en español. Edite solo este archivo para actualizar la página en español.
window.DADOS = {
  nome: "Roberto Severo",
  titulo: "Arquitecto Empresarial, Business Developer, escritor y conferencista",
  local: "São Paulo, Brasil",
  foto: "foto.jpg",
  fundo: "fundo.jpg",
  idiomas: [ // botones de idioma en la parte superior
    { texto: "Português", link: "index.html" },
    { texto: "English", link: "index_en.html" }
  ],
  fundoLivre: 0.578,
  bio: [
    "Arquitecto empresarial de pura cepa (certificado TOGAF®) y defensor convencido de los estándares abiertos: creo que el futuro está en estándares creados a partir de las necesidades del mercado, que envejecen menos y ayudan a las empresas a conectar la estrategia con la ejecución.",
    "Desde 2012 represento a The Open Group, la casa de TOGAF®, ArchiMate® e incluso UNIX®, en Brasil, Colombia y Perú. Doy clases, dicto conferencias en varios países y, en mis ratos libres, escribo sobre el universo y todo lo demás. Prefiero las buenas preguntas a las respuestas hechas."
  ],
  destaque: { rotulo: "Destacado 2027", titulo: "Fundador y líder de una nueva distribución Linux brasileña", texto: "Soy fundador y líder de la iniciativa de crear una nueva distribución Linux hecha en Brasil, con lanzamiento en 2027." }, // caixa de destaque logo abaixo da bio
  agregar: { // botão "o que o Roberto pode agregar": pergunta o site da empresa e abre a IA com o pedido pronto
    chamada: "Vea lo que Roberto puede aportar a su empresa",
    pergunta: "Escriba el sitio web de su empresa",
    exemplo: "suempresa.com",
    analisar: "Analizar con:",
    aviso: "La IA lee el sitio de su empresa y mi perfil y muestra dónde puedo ayudar. La dirección va directo a la IA que usted elija; este sitio no guarda nada.",
    erro: "Revise la dirección. Ejemplo: suempresa.com",
    pagina: "https://rsevero.com/eu/index_es.html",
    cv: "https://rsevero.com/eu/cv_es.html",
    prompt: [
      "Usa la búsqueda web para abrir y leer estas tres direcciones antes de responder:",
      "1) Sitio de mi empresa: {EMPRESA}",
      "2) Página personal de Roberto Severo: {PAGINA}",
      "3) Currículum de Roberto Severo: {CV}",
      "",
      "Con base en lo que leíste, responde en español, de forma directa, para quien decide en la empresa:",
      "1) Resume en dos frases qué hace mi empresa y en qué sector actúa.",
      "2) Señala de 3 a 5 formas concretas en que Roberto puede aportarle valor. En cada una, conecta un hecho del sitio de la empresa con una experiencia de su perfil o currículum.",
      "3) Sugiere un primer paso pequeño y práctico, como una conferencia, un taller o un diagnóstico.",
      "4) Di con franqueza dónde su perfil no encaja o qué falta saber.",
      "5) Termina con 3 buenas preguntas para la primera conversación y su contacto: contato@rsevero.com.",
      "",
      "No inventes nada sobre la empresa ni sobre Roberto. Si no puedes abrir alguna de las direcciones, di cuál y pídeme la información que falta."
    ]
  },
  curriculo: { texto: "Currículum", link: "cv_es.html" }, // botón para el currículum
  contatos: [
    { tipo: "email",    texto: "contato@rsevero.com",           link: "mailto:contato@rsevero.com" },
    { tipo: "linkedin", texto: "linkedin.com/in/rsevero",    link: "https://www.linkedin.com/in/rsevero" },
    { tipo: "whatsapp", texto: "+55 11 98181-4481",                link: "https://wa.me/5511981814481" }
  ],
  secoes: [
    {
      titulo: "Resumen",
      texto: [
        "Arquitecto empresarial con más de 25 años en tecnología. Ayudo a las organizaciones a transformar la tecnología, y ahora la IA generativa, en resultados de negocio, con arquitectura estructurada, estándares abiertos y una gobernanza sólida.",
        "Desde 2012 lidero la operación de The Open Group en Brasil, Colombia y Perú, llevando TOGAF®, ArchiMate®, O-PAS™ y OSDU™ a la industria, el gobierno y la academia. Desde 2010 soy fundador y presidente de AEA Brasil, el capítulo brasileño de la Association of Enterprise Architects.",
        "En la docencia, enseñé Arquitectura Empresarial en la PUC-SP, en el programa de Gestión por Procesos (2011–2014), y hoy soy profesor de Arquitectura Empresarial en el posgrado de FIAP. Tengo las certificaciones TOGAF® y PMP."
      ]
    },
    {
      titulo: "Libros",
      itens: [
        { nome: "Da Arquitetura ao Prompt", detalhe: "En preparación (en portugués)", link: "" },
        { nome: "Eu, Robô: uma análise atual", detalhe: "En preparación (en portugués)", link: "" },
        { nome: "Editor VI: Guia do Usuário", detalhe: "2002 · Novatec Editora (en portugués)", link: "" }
      ]
    },
    {
      titulo: "Algunas conferencias",
      itens: [
        { nome: "Enterprise Architecture: how to initiate this journey", detalhe: "Londres · 2010", link: "" },
        { nome: "Taking Strategy to the Clouds", detalhe: "San Francisco · 2011", link: "" },
        { nome: "The Role of an Architect", detalhe: "Bradesco · São Paulo · 2026", link: "" }
      ]
    },
    {
      titulo: "También escribo",
      itens: [
        { nome: "O Universo e Tudo Mais", detalhe: "Blog de crónicas (en portugués)", link: "https://roberto-severo.github.io/Blog---O-Universo-e-Tudo-Mais/" }
      ]
    }
  ]
};
