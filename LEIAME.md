# Site do Eu

Página pessoal e profissional do Roberto, publicada em rsevero.com/eu.

## Arquivos

- `index.html` + `dados.js`: versão em português. Todo o conteúdo (nome, bio, contatos, livros, palestras) fica em `dados.js`.
- `index_en.html` + `dados-en.js`: versão em inglês, com o conteúdo em `dados-en.js`.
- `index_es.html` + `dados-es.js`: versão em espanhol, com o conteúdo em `dados-es.js`. Cada versão tem botões no topo que levam às outras duas.
- `cv_pt.html`, `cv_en.html` e `cv_es.html`: currículo resumido em português, inglês e espanhol, para enviar a contratantes. Cada um é um arquivo único (foto embutida), com botões para as outras línguas e para salvar em PDF.
- `app.js`: monta a página a partir dos dados.
- `gerar-html.js`: grava nos três `index*.html` o mesmo texto dos `dados*.js`, para quem lê a página sem JavaScript (buscadores e IAs). Rode `node gerar-html.js` depois de mudar qualquer `dados*.js`.
- `estilo.css`: o visual.
- `foto.jpg`: sua foto. Se não existir, a página mostra as iniciais.

## Botão "Veja o que o Roberto pode agregar à sua empresa"

O visitante digita o site da empresa e escolhe a IA (ChatGPT, Claude ou Grok), que abre com o pedido pronto. Os textos e o pedido ficam em `agregar`, dentro de cada `dados*.js`. No pedido, `{EMPRESA}`, `{PAGINA}` e `{CV}` são trocados pelos endereços. O site não guarda o que foi digitado.

## Publicar

Suba todos os arquivos para a pasta `/eu` da hospedagem. Todos ficam no mesmo diretório, sem subpastas. Não há banco de dados, e os caminhos são relativos, então funciona em qualquer pasta. Para ver no computador, basta abrir o `index.html` no navegador.

## Imagens

- `fundo.jpg`: imagem de fundo (roda-gigante, escolhida pelo Roberto).
- `foto.jpg`: foto de rosto (quadrada). A atual é uma silhueta provisória.

## Cache

O `index.html`, o `index_en.html` e o `index_es.html` chamam `estilo.css`, `app.js` e `dados*.js` com `?v=0.35` no final. A cada versão nova esse número muda, para o navegador não usar arquivos antigos guardados.
