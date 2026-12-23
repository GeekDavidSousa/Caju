const $ = s => document.querySelector(s);
const C = CONFIG, ecra = $("#ecra"), player = $("#player");
const audio = new Audio(C.musica.ficheiro);
audio.loop = true;
let i = 0;

const el = (tag, texto = "", classe = "") => Object.assign(document.createElement(tag), { textContent: texto, className: classe });
const botao = (texto, fn) => { const b = el("button", texto, "opcao"); b.onclick = () => fn(b); return b; };
const baralhar = lista => [...lista].sort(() => Math.random() - 0.5);
const mostrar = (titulo, ...filhos) => ecra.replaceChildren(el("h1", titulo), ...filhos);
// 0 = sol no alto, 1 = sol posto
const sol = valor => document.body.style.setProperty("--sol", valor);

function inicio() {
  mostrar(C.titulo, botao("Começar", () => {
    audio.play().catch(() => {});
    player.hidden = false;
    escolher();
  }));
}

function escolher() {
  mostrar("Escolhe a tua personagem", ...C.personagens.map(p =>
    botao(`${p.emoji} ${p.nome}`, () => { ficha(p); pergunta(); })));
}

function ficha(p) {
  const linhas = Object.entries(p.stats).map(([nome, valor]) => {
    const linha = el("div", "", "stat"), barra = el("i");
    barra.style.setProperty("--v", valor);
    linha.append(el("span", nome), barra, el("b", valor));
    return linha;
  });
  $("#ficha").replaceChildren(el("strong", `${p.emoji} ${p.nome}`), ...linhas);
  $("#ficha").hidden = false;
}

function pergunta() {
  const q = C.perguntas[i];
  let faltam = q.o.length;
  sol(i / C.perguntas.length);
  $("#progresso").textContent = `${i + 1} / ${C.perguntas.length}`;
  mostrar(q.p, ...baralhar(q.o).map(texto => botao(texto, b => {
    if (q.todas) {
      b.disabled = true;
      if (--faltam === 0) setTimeout(avancar, 600);
    } else if (texto === q.o[0]) avancar();
    else troll();
  })));
}

function avancar() {
  i++;
  i < C.perguntas.length ? pergunta() : final();
}

function troll() {
  const t = $("#troll");
  t.textContent = C.trolls[Math.floor(Math.random() * C.trolls.length)];
  t.hidden = false;
  ecra.inert = true;
  setTimeout(() => {
    t.hidden = true;
    ecra.inert = false;
    i = 0; // volta à pergunta 1
    pergunta();
  }, 2800);
}

function final() {
  sol(1);
  $("#progresso").textContent = "";
  $("#ficha").hidden = true;
  mostrar("Sobreviveste!", el("p", C.mensagem));
  const fundo = $("#fotos");
  fundo.append(...C.fotos.map(src => {
    const img = Object.assign(el("img"), { src, alt: "" });
    img.onerror = () => img.remove();
    return img;
  }));
  let n = 0;
  const trocar = () => [...fundo.children].forEach((img, k, todas) =>
    img.classList.toggle("ativa", k === n % todas.length));
  trocar();
  setInterval(() => { n++; trocar(); }, 3500);
  document.body.classList.add("fim");
}

$("#faixa").textContent = C.musica.titulo;
$("#artista").textContent = C.musica.artista;
$("#capa").style.backgroundImage = `url("${C.musica.capa}"), linear-gradient(135deg, #ffc15e, #e8503a)`;
player.onclick = () => audio.paused ? audio.play() : audio.pause();
audio.onplay = () => player.classList.add("toca");
audio.onpause = () => player.classList.remove("toca");
inicio();
