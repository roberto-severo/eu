(function () {
  var d = window.DADOS || {};
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function $(id) { return document.getElementById(id); }

  document.title = d.nome || document.title;
  $("nome").textContent = d.nome || "";
  $("titulo").textContent = d.titulo || "";
  $("local").textContent = d.local || "";
  (d.bio || []).forEach(function (p) { $("bio").appendChild(el("p", null, p)); });

  // Foto: se o arquivo não existir, mostra as iniciais
  var foto = $("foto");
  $("iniciais").textContent = (d.nome || "").split(" ").map(function (s) { return s[0]; }).slice(0, 2).join("");
  if (d.foto) {
    var img = new Image();
    img.onload = function () { foto.style.backgroundImage = "url('" + d.foto + "')"; foto.classList.add("com-foto"); };
    img.src = d.foto;
  }

  if (d.botao) { $("botao").textContent = d.botao.texto; $("botao").href = d.botao.link; }

  (d.redes || []).forEach(function (r) {
    var li = el("li"), a = el("a", null, r.nome);
    a.href = r.link; a.target = "_blank"; a.rel = "noopener";
    li.appendChild(a); $("redes").appendChild(li);
  });

  (d.secoes || []).forEach(function (s) {
    var sec = el("section", "secao");
    sec.appendChild(el("h2", null, s.titulo));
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
