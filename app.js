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

  // O HTML já traz o texto pronto (para buscadores e IAs); aqui ele é limpo e montado de novo
  ["bio", "destaque", "contatos", "secoes"].forEach(function (id) { $(id).textContent = ""; });

  document.title = d.nome || document.title;
  $("nome").textContent = d.nome || "";
  $("titulo").textContent = d.titulo || "";
  $("local").textContent = d.local || "";
  (d.bio || []).forEach(function (p) { $("bio").appendChild(el("p", null, p)); });
  if (d.destaque) {
    $("destaque").appendChild(el("small", null, d.destaque.rotulo));
    $("destaque").appendChild(el("strong", null, d.destaque.titulo));
    $("destaque").appendChild(el("p", null, d.destaque.texto));
  } else { $("destaque").remove(); }

  // Botão "o que o Roberto pode agregar": pede o site da empresa e abre a IA escolhida com o pedido pronto
  if (d.agregar) (function (g) {
    var IAS = [["ChatGPT", "https://chatgpt.com/?hints=search&q="], ["Claude", "https://claude.ai/new?q="], ["Grok", "https://grok.com/?q="]];
    var box = $("agregar");
    var abre = el("button", "agregar-botao", g.chamada); abre.type = "button";
    abre.setAttribute("aria-expanded", "false"); abre.setAttribute("aria-controls", "agregar-form");
    var form = el("form", "agregar-form"); form.id = "agregar-form"; form.hidden = true; form.noValidate = true;
    var rot = el("label", null, g.pergunta); rot.htmlFor = "agregar-site";
    var campo = el("input"); campo.id = "agregar-site"; campo.type = "text"; campo.inputMode = "url"; campo.autocomplete = "url";
    campo.autocapitalize = "none"; campo.spellcheck = false; campo.placeholder = g.exemplo; campo.maxLength = 200;
    campo.setAttribute("aria-describedby", "agregar-erro");
    var erro = el("p", "agregar-erro"); erro.id = "agregar-erro"; erro.setAttribute("role", "alert");
    var linha = el("div", "agregar-ias"); linha.appendChild(el("span", null, g.analisar));

    // Só aceita um endereço de site de verdade; devolve "" se não for
    function site() {
      var t = campo.value.trim();
      if (!t || /\s/.test(t)) return "";
      try {
        var u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t);
        if (u.username || !/^([a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i.test(u.hostname)) return "";
        return u.origin + (u.pathname === "/" ? "" : u.pathname);
      } catch (e) { return ""; }
    }
    function pedido(s) {
      return g.prompt.join("\n").replace("{EMPRESA}", function () { return s; }).replace("{PAGINA}", g.pagina).replace("{CV}", g.cv);
    }
    var links = IAS.map(function (ia, i) {
      var a = el("a", "agregar-ia" + (i ? "" : " principal"), ia[0]);
      a.href = ia[1]; a.target = "_blank"; a.rel = "noopener";
      a.addEventListener("click", function (ev) {
        var s = site();
        erro.textContent = s ? "" : g.erro;
        campo.setAttribute("aria-invalid", s ? "false" : "true");
        if (!s) { ev.preventDefault(); campo.focus(); return; }
        a.href = ia[1] + encodeURIComponent(pedido(s));
      });
      linha.appendChild(a); return a;
    });
    campo.addEventListener("input", function () { erro.textContent = ""; campo.removeAttribute("aria-invalid"); });
    form.addEventListener("submit", function (ev) { ev.preventDefault(); links[0].click(); });
    abre.addEventListener("click", function () {
      form.hidden = !form.hidden;
      abre.setAttribute("aria-expanded", String(!form.hidden));
      if (!form.hidden) campo.focus();
    });
    [rot, campo, erro, linha, el("p", "agregar-aviso", g.aviso)].forEach(function (x) { form.appendChild(x); });
    box.appendChild(abre); box.appendChild(form);
  })(d.agregar); else $("agregar").remove();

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
    (s.texto || []).forEach(function (t) { sec.appendChild(el("p", "secao-texto", t)); });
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
