// Grava no HTML o mesmo texto que o app.js monta, para quem lê sem JavaScript (buscadores e IAs)
// Uso: node gerar-html.js (rode depois de mudar qualquer dados*.js)
const fs=require('fs');const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
for(const [h,j] of [['index.html','dados.js'],['index_en.html','dados-en.js'],['index_es.html','dados-es.js']]){
 const window={};new Function('window',fs.readFileSync(__dirname+'/'+j,'utf8'))(window);const d=window.DADOS;let s=fs.readFileSync(__dirname+'/'+h,'utf8');
 const put=(id,html)=>{const r=new RegExp(`(<(\\w+)[^>]*id="${id}"[^>]*>)[\\s\\S]*?(</\\2>)`);if(!r.test(s))throw id;s=s.replace(r,(m,a,b,c)=>a+html+c)};
 put('local',e(d.local));put('nome',e(d.nome));put('titulo',e(d.titulo));put('bio',d.bio.map(p=>`<p>${e(p)}</p>`).join(''));
 if(d.destaque)put('destaque',`<small>${e(d.destaque.rotulo)}</small><strong>${e(d.destaque.titulo)}</strong><p>${e(d.destaque.texto)}</p>`);
 put('contatos',d.contatos.map(c=>`<li><a href="${e(c.link)}">${e(c.texto)}</a></li>`).join(''));
 put('curriculo',e(d.curriculo.texto));s=s.replace(/id="curriculo"( href="[^"]*")?>/,`id="curriculo" href="${d.curriculo.link}">`);
 put('secoes',d.secoes.map(x=>`<section class="secao"><h2>${e(x.titulo)}</h2>`+(x.texto||[]).map(t=>`<p class="secao-texto">${e(t)}</p>`).join('')+(x.itens?'<ul>'+x.itens.map(i=>`<li>${i.link?`<a class="item-nome" href="${e(i.link)}">`:'<span class="item-nome">'}${e(i.nome)}</${i.link?'a':'span'}> <span class="item-detalhe">${e(i.detalhe||'')}</span></li>`).join('')+'</ul>':'')+'</section>').join('\n    '));
 s=s.replace(/<noscript>.*<\/noscript>\n/,'');fs.writeFileSync(__dirname+'/'+h,s)}
