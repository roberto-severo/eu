(function () {
  var d = window.DADOS || {};
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function $(id) { return document.getElementById(id); }
  var ICONES = {
    email: '<svg viewBox="0 0 24 24"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m3 6 9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.15-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.06.9.9-2.98-.2-.31a8.18 8.18 0 1 1 6.84 3.72Zm4.5-6.12c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.76 2.76 0 0 0-.86 2.05 4.8 4.8 0 0 0 1 2.55c.13.16 1.75 2.67 4.24 3.75.6.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/></svg>',
    site: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  // Ícones dos crachás (traço branco sobre círculo na cor do cordão)
  var ICONES_CRACHA = {
    codigo: '<path d="M3 5h18v14H3z"/><path d="m7 10 3 2-3 2M12 15h5"/>',
    banco: '<path d="M3 9 12 4l9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
    cartao: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    pagamento: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M8.5 6h7v4h-7zM9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01"/>',
    comunidade: '<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><path d="M6.5 20a5.5 5.5 0 0 1 11 0M1.5 18.5a3.6 3.6 0 0 1 5-3.3M22.5 18.5a3.6 3.6 0 0 0-5-3.3"/>',
    formatura: '<path d="M2 9.5 12 5l10 4.5L12 14z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9.5V15"/>',
    nuvem: '<path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.5 4.5 0 0 0 7 18z"/>',
    globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    aula: '<rect x="3" y="3.5" width="18" height="12" rx="1"/><path d="M12 15.5V20M8 20.5h8M6.5 12l3.5-3.5 3 2.5 4.5-4.5"/>'
  };

  document.title = d.nome || document.title;
  $("nome").textContent = d.nome || "";
  $("titulo").textContent = d.titulo || "";
  $("local").textContent = d.local || "";
  (d.bio || []).forEach(function (p) { $("bio").appendChild(el("p", null, p)); });

  if (d.fundo) $("fundo").style.backgroundImage = "url('" + d.fundo + "')";

  // Centraliza o box na área livre à esquerda do desenho (fundo com "cover" alinhado à direita)
  if (d.fundo && d.fundoLivre) {
    var bg = new Image();
    bg.onload = function () {
      function ajusta() {
        var w = window.innerWidth, h = window.innerHeight;
        var esc = Math.max(w / bg.naturalWidth, h / bg.naturalHeight);
        var zona = w - (1 - d.fundoLivre) * bg.naturalWidth * esc;
        zona = Math.max(zona, Math.min(w, 620)); // janelas muito altas: nunca espremer o box
        document.documentElement.style.setProperty("--zona", Math.round(zona) + "px");
      }
      ajusta(); window.addEventListener("resize", ajusta);
    };
    bg.src = d.fundo;
  }
  if (d.foto) { $("avatar").src = d.foto; $("avatar").alt = d.nome || ""; } else { $("avatar").remove(); }

  (d.contatos || []).forEach(function (c) {
    var li = el("li"), a = el("a");
    a.href = c.link;
    if (!/^mailto:/.test(c.link)) { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = '<span class="icone">' + (ICONES[c.tipo] || ICONES.site) + '</span>';
    a.appendChild(el("span", null, c.texto));
    li.appendChild(a); $("contatos").appendChild(li);
  });

  var idiomas = d.idiomas || (d.idioma ? [d.idioma] : []);
  idiomas.forEach(function (i) { var b = el("a", "idioma", i.texto); b.href = i.link; $("idiomas").appendChild(b); });
  if (!idiomas.length) $("idiomas").remove();
  if (d.curriculo) { $("curriculo").textContent = d.curriculo.texto; $("curriculo").href = d.curriculo.link; } else { $("curriculo").remove(); }
  if (d.botao) { $("botao").textContent = d.botao.texto; $("botao").href = d.botao.link; } else { $("botao").remove(); }

  (d.secoes || []).forEach(function (s) {
    var sec = el("section", "secao");
    sec.appendChild(el("h2", null, s.titulo));
    if (s.subtitulo) sec.appendChild(el("p", "secao-sub", s.subtitulo));
    (s.texto || []).forEach(function (t) { sec.appendChild(el("p", "secao-texto", t)); });
    if (s.crachas) {
      var grade = el("div", "crachas");
      s.crachas.forEach(function (c) {
        var k = el("figure", "cracha");
        k.style.setProperty("--cor", c.cor || "#1d1b18");
        k.appendChild(el("span", "cordao"));
        k.appendChild(el("span", "cracha-empresa", c.empresa));
        var ic = el("span", "cracha-icone");
        ic.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONES_CRACHA[c.icone] || ICONES_CRACHA.globo) + '</svg>';
        k.appendChild(ic);
        var cap = el("figcaption");
        cap.appendChild(el("span", "cracha-cargo", c.cargo));
        cap.appendChild(el("span", "cracha-periodo", c.periodo));
        k.appendChild(cap);
        grade.appendChild(k);
      });
      sec.appendChild(grade);
    }
    if (!s.itens) { $("secoes").appendChild(sec); return; }
    var ul = el("ul");
    (s.itens || []).forEach(function (i) {
      var li = el("li");
      var nome = i.link ? el("a", "item-nome", i.nome) : el("span", "item-nome", i.nome);
      if (i.link) { nome.href = i.link; nome.target = "_blank"; nome.rel = "noopener"; }
      li.appendChild(nome);
      if (i.detalhe) li.appendChild(el("span", "item-detalhe", i.detalhe));
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    $("secoes").appendChild(sec);
  });
})();
