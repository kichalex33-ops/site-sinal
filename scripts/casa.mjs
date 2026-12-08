// A Casa do Criador de Mundos — hub de autor dentro do site do SINAL/RUÍDO.
// Rotas em /casa/. Cada cômodo tem tema próprio (atributo data-room no <body>).
// Ficam noindex e fora do sitemap até o domínio da Casa ser definido.
// Livros e links de compra vêm de src/data/books.json: nada de link inventado.
import { readFileSync } from "node:fs";

const books = JSON.parse(readFileSync(new URL("../src/data/books.json", import.meta.url), "utf8"));
const bySlug = Object.fromEntries(books.map((b) => [b.slug, b]));

const AMAZON_DUAS_IRMAS = "https://www.amazon.com.br/dp/B0HGMMSBSX";
const INSTAGRAM_SINAL = "https://www.instagram.com/sinal_ruido/";
const SINAL_SITE = "https://sinalruido.com.br";

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const FONTS = {
  casa: "family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Inter:wght@400;500;600",
  sinal: "family=Oswald:wght@500;700&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600",
  valandor: "family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Inter:wght@400;500;600",
  quarto: "family=Baloo+2:wght@500;700&family=Nunito:wght@400;600;700",
};

const ROOMS = [
  { id: "casa", href: "/casa/", label: "A Casa" },
  { id: "sinal", href: "/casa/sinal/", label: "Sinal" },
  { id: "valandor", href: "/casa/valandor/", label: "Valandor" },
  { id: "quarto", href: "/casa/quarto/", label: "Quarto" },
];

function shell({ room, title, description, body }) {
  const nav = ROOMS.map(
    (r) => `<a href="${r.href}" class="casa-nav__link casa-nav__link--${r.id}"${r.id === room ? ' aria-current="page"' : ""}>${r.label}</a>`
  ).join("");
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="noindex,follow" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="pt_BR" />
  <link rel="icon" href="/favicon/favicon.svg" type="image/svg+xml" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS[room]}&display=swap" />
  <link rel="stylesheet" href="/src/css/casa.css" />
</head>
<body data-room="${room}">
  <a href="#conteudo" class="casa-skip">Pular para o conteúdo</a>
  <header class="casa-header">
    <div class="casa-wrap casa-header__row">
      <a href="/casa/" class="casa-brand"><span class="casa-brand__name">Alex Jr. Kich</span><span class="casa-brand__sub">a casa do criador de mundos</span></a>
      <nav class="casa-nav" aria-label="Cômodos da casa">${nav}</nav>
    </div>
  </header>
  <main id="conteudo">
${body}
  </main>
  <footer class="casa-footer">
    <div class="casa-wrap casa-footer__row">
      <p>Alex Jr. Kich · escritor, artista e criador de mundos · Rio Grande do Sul</p>
      <p><a href="${SINAL_SITE}/">sinalruido.com.br</a> · <a href="${INSTAGRAM_SINAL}" target="_blank" rel="noopener">@sinal_ruido</a> · <a href="${SINAL_SITE}/imprensa/">Imprensa</a></p>
    </div>
  </footer>
</body>
</html>
`;
}

function cover(src, alt, w, h, cls = "") {
  return `<img class="${cls}" src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async" />`;
}

// ---------------------------------------------------------------------
// / — A cozinha
// ---------------------------------------------------------------------
function casaHome() {
  const sinal = bySlug["sinal-ruido"];
  const body = `
    <section class="casa-hero">
      <div class="casa-wrap casa-hero__grid">
        <div>
          <p class="casa-kicker">Escritor, artista e criador de mundos</p>
          <h1 class="casa-hero__title">Entra. O chimarrão tá pronto.</h1>
          <p class="casa-lead">Vivo no Rio Grande do Sul. Desenho, componho e escrevo histórias em escalas muito diferentes: algumas olham para o céu, outras constroem mundos inteiros, outras cabem debaixo de uma cama.</p>
          <p class="casa-rule">O conceito pode ser enorme, mas o conflito precisa continuar humano.</p>
          <a class="casa-btn" href="#portas">Escolher uma porta ↓</a>
        </div>
        <figure class="casa-portrait">${cover("/autor/retrato.jpg", "Retrato de Alex Jr. Kich", 1149, 1368)}</figure>
      </div>
    </section>

    <section class="casa-section" id="portas" aria-labelledby="portas-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Três portas</p>
        <h2 id="portas-t" class="casa-h2">Cada cômodo é um mundo.</h2>
        <div class="casa-doors">
          <a class="casa-door casa-door--sinal" href="/casa/sinal/">
            <span class="casa-door__img">${cover(sinal.cover, "Capa de SINAL/RUÍDO", 1050, 1512)}</span>
            <span class="casa-door__body">
              <span class="casa-door__tag">A laje à noite · ficção científica</span>
              <span class="casa-door__title">SINAL/RUÍDO e as Crônicas Cosmológicas</span>
              <span class="casa-door__text">Um sinal real captado em 1977. Uma pergunta que nunca foi embora.</span>
              <span class="casa-door__status">2 livros à venda →</span>
            </span>
          </a>
          <a class="casa-door casa-door--valandor" href="/casa/valandor/">
            <span class="casa-door__img casa-door__img--river" aria-hidden="true"><span>V</span></span>
            <span class="casa-door__body">
              <span class="casa-door__tag">A porta do rio · fantasia</span>
              <span class="casa-door__title">Valandor</span>
              <span class="casa-door__text">Um mundo onde os rios lembram.</span>
              <span class="casa-door__status">Conheça o mundo antes do livro →</span>
            </span>
          </a>
          <a class="casa-door casa-door--quarto" href="/casa/quarto/">
            <span class="casa-door__img">${cover("/autor/duas-irmas-capa.jpg", "Capa de Duas Irmãs e Oito Patas: O Mapa Debaixo da Cama", 636, 900)}</span>
            <span class="casa-door__body">
              <span class="casa-door__tag">O quarto das meninas · infantil</span>
              <span class="casa-door__title">Duas Irmãs e Oito Patas</span>
              <span class="casa-door__text">Algumas aventuras começam debaixo da cama.</span>
              <span class="casa-door__status">Livro 1 à venda →</span>
            </span>
          </a>
        </div>
      </div>
    </section>

    <section class="casa-section casa-section--soft" aria-labelledby="comecar-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Por onde começar?</p>
        <h2 id="comecar-t" class="casa-h2">Depende do que tu quer sentir.</h2>
        <ul class="casa-picks">
          <li><a href="/casa/sinal/"><b>Um mistério que tira o sono.</b><span>Comece por SINAL/RUÍDO.</span></a></li>
          <li><a href="/casa/valandor/"><b>Um mundo inteiro para morar.</b><span>Entre em Valandor.</span></a></li>
          <li><a href="/casa/quarto/"><b>Uma história para ler com uma criança no colo.</b><span>Abra o quarto das meninas.</span></a></li>
        </ul>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="sobre-t">
      <div class="casa-wrap casa-prose">
        <p class="casa-kicker">Quem mora aqui</p>
        <h2 id="sobre-t" class="casa-h2">Gosto de histórias que começam pequenas.</h2>
        <p>Uma fotografia. Uma ausência. Uma criança que sabe alguma coisa que não deveria saber. Um sinal. Um rio. Um mapa esquecido debaixo da cama.</p>
        <p>A partir daí, a história pode crescer o quanto precisar. Pode chegar a Netuno, atravessar o tempo ou inventar um mundo inteiro. Mas alguém precisa continuar no centro, tentando entender o que está acontecendo.</p>
        <p>Desenho desde muito antes de escrever meu primeiro livro. Também componho. Talvez seja tudo parte da mesma coisa: transformar algo que existe na cabeça em alguma coisa que outra pessoa possa ver, ouvir ou imaginar.</p>
        <p class="casa-rule">A escala muda. A pessoa no centro, não.</p>
      </div>
    </section>

    <section class="casa-section casa-section--letter" aria-labelledby="cartas-t">
      <div class="casa-wrap casa-letter">
        <p class="casa-kicker">Cartas do Rio</p>
        <h2 id="cartas-t" class="casa-h2">O que não cabe nos livros chega por carta.</h2>
        <p>Mitos que a Laika está esquecendo, tábuas da Kamila, mapas novos e bastidores das Crônicas. Uma carta de vez em quando, sem pressa.</p>
        <p class="casa-soon">Em breve. Enquanto isso, o sinal segue no <a href="${INSTAGRAM_SINAL}" target="_blank" rel="noopener">@sinal_ruido</a>.</p>
      </div>
    </section>`;
  return shell({
    room: "casa",
    title: "Alex Jr. Kich · A Casa do Criador de Mundos",
    description: "Os livros e os mundos de Alex Jr. Kich: SINAL/RUÍDO e as Crônicas Cosmológicas, Valandor e Duas Irmãs e Oito Patas.",
    body,
  });
}

// ---------------------------------------------------------------------
// /sinal — a laje à noite
// ---------------------------------------------------------------------
const CRONICAS_TAGLINES = {
  "os-deuses-nao-tem-filhos": "Se alguém criou você, isso lhe dá o direito de decidir quem você deve ser?",
  "a-ultima-testemunha": "Algumas coisas só acontecem se alguém estiver olhando.",
  "amanha-nao-existe": "O que sobra do livre-arbítrio quando uma máquina entrega as respostas antes das perguntas?",
  "o-universo-nao-responde": "Um sinal vindo de além de Netuno traz uma única frase: “Não respondam à luz.”",
  "o-arquivo-dos-mortos": "Se tudo sobre uma pessoa puder ser guardado, ela continua existindo?",
  "antes-de-nascermos": "Crianças desenham o mesmo lugar e dizem que estiveram lá antes de nascer.",
  "o-ceu-esta-errado": "As estrelas começam a desaparecer. Depois, os registros dizem que elas nunca estiveram ali.",
  "o-retangulo-negro": "Ilse Moura continua lembrando dos filhos enquanto o mundo esquece que eles existiram.",
  "nao-tem-a-palavra": "A última falante de uma língua conhece uma palavra que abre uma porta por 1,7 segundo.",
  "o-ultimo-sinal": "Tudo converge para uma frase que atravessou as histórias desde o começo, quase escondida.",
};

// Livros que o autor confirmou à venda (dez/2026). Link só aparece se existir em books.json.
const ON_SALE = ["sinal-ruido", "os-deuses-nao-tem-filhos"];
// Próximo lançamento: aparece na vitrine com selo "Em breve", sem botão de compra.
const COMING = ["a-ultima-testemunha"];

function buyButtons(b) {
  if (COMING.includes(b.slug)) return `<p class="casa-soon">Em breve.</p>`;
  const links = [];
  if (b.purchaseUrl) links.push([b.purchaseUrl, b.slug === "sinal-ruido" ? "Kindle · Amazon BR" : "Amazon BR"]);
  if (b.purchaseUrlUiclap) links.push([b.purchaseUrlUiclap, "Impresso · UICLAP"]);
  if (b.purchaseUrlEn) links.push([b.purchaseUrlEn, "English · Amazon"]);
  if (!links.length) return `<p class="casa-soon">Link de compra em breve.</p>`;
  return `<div class="casa-buy">${links
    .map(([u, l], i) => `<a class="casa-btn${i ? " casa-btn--ghost" : ""}" href="${u}" target="_blank" rel="noopener">${l} ↗</a>`)
    .join("")}</div>`;
}

function casaSinal() {
  const sale = [...ON_SALE, ...COMING].map((s) => bySlug[s]).filter(Boolean);
  const saleCards = sale
    .map(
      (b) => `
          <article class="casa-book">
            ${cover(b.cover, `Capa de ${b.title}`, b.slug === "sinal-ruido" ? 1050 : 900, b.slug === "sinal-ruido" ? 1512 : 1436)}
            <div class="casa-book__body">
              <p class="casa-book__tag">${b.slug === "sinal-ruido" ? "Obra de origem" : `Crônicas Cosmológicas · ${b.numeral}`}${COMING.includes(b.slug) ? " · em breve" : ""}</p>
              <h3 class="casa-book__title">${esc(b.title)}</h3>
              <p>${esc(b.slug === "sinal-ruido" ? "E se o sinal mais importante já tivesse chegado?" : CRONICAS_TAGLINES[b.slug] || b.description)}</p>
              ${buyButtons(b)}
            </div>
          </article>`
    )
    .join("");
  const list = books
    .filter((b) => b.kind === "Crônicas Cosmológicas")
    .map(
      (b) =>
        `<li><span class="casa-num">${b.numeral}</span><div><b>${esc(b.title)}</b><span>${esc(CRONICAS_TAGLINES[b.slug] || b.description)}</span></div>${ON_SALE.includes(b.slug) ? '<em class="casa-pill">à venda</em>' : ""}</li>`
    )
    .join("");
  const body = `
    <section class="casa-hero casa-hero--sinal">
      <div class="casa-wrap">
        <p class="casa-kicker">A laje à noite</p>
        <h1 class="casa-hero__title">Nem todo sinal quer ser ouvido.</h1>
        <p class="casa-lead">Em 15 de agosto de 1977, um radiotelescópio em Ohio captou, durante 72 segundos, um sinal forte demais para ser ruído. Nunca mais se repetiu. SINAL/RUÍDO começa nesse episódio real. As Crônicas Cosmológicas continuam de onde ele para.</p>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="venda-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Já à venda</p>
        <h2 id="venda-t" class="casa-h2">Duas portas abertas. Uma quase.</h2>
        <div class="casa-books">${saleCards}
        </div>
      </div>
    </section>

    <section class="casa-section casa-section--soft" aria-labelledby="ordem-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Por onde começar?</p>
        <h2 id="ordem-t" class="casa-h2">Não precisa conhecer tudo para entrar.</h2>
        <ol class="casa-steps">
          <li><b>SINAL/RUÍDO é a origem.</b> Quem gosta de investigação, ciência e mistério com os pés no chão começa por ele.</li>
          <li><b>Cada Crônica se sustenta sozinha.</b> Protagonistas, épocas e conflitos próprios. Dá para entrar por qualquer uma.</li>
          <li><b>Por baixo de todas existe o Arquivo.</b> Nenhum volume explica o Arquivo inteiro. De propósito.</li>
        </ol>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="dez-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Crônicas Cosmológicas</p>
        <h2 id="dez-t" class="casa-h2">Dez histórias. Um Arquivo. Nenhuma resposta completa.</h2>
        <ul class="casa-chronicles">${list}</ul>
        <div class="casa-buy casa-buy--center">
          <a class="casa-btn" href="${SINAL_SITE}/livro/amostra/">Ler 3 capítulos grátis de SINAL/RUÍDO →</a>
          <a class="casa-btn casa-btn--ghost" href="${SINAL_SITE}/arquivo/">Visitar o arquivo de casos reais ↗</a>
        </div>
      </div>
    </section>`;
  return shell({
    room: "sinal",
    title: "SINAL/RUÍDO e as Crônicas Cosmológicas · Alex Jr. Kich",
    description: "SINAL/RUÍDO e Os Deuses Não Têm Filhos já estão à venda. A Última Testemunha vem aí. Por onde começar as Crônicas Cosmológicas.",
    body,
  });
}

// ---------------------------------------------------------------------
// /valandor — a porta do rio (mostra o mundo, nunca o manuscrito)
// ---------------------------------------------------------------------
function casaValandor() {
  const body = `
    <section class="casa-hero casa-hero--valandor">
      <svg class="casa-river" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true"><path d="M0 90 C 200 40, 380 140, 600 90 S 1000 40, 1200 90 L1200 160 L0 160 Z"/><path class="casa-river__2" d="M0 110 C 220 70, 400 150, 620 110 S 1000 70, 1200 115 L1200 160 L0 160 Z"/></svg>
      <div class="casa-wrap">
        <p class="casa-kicker">A porta do rio · fantasia</p>
        <h1 class="casa-hero__title">Valandor</h1>
        <p class="casa-lead">Um mundo onde os rios lembram. Começou como uma história e cresceu até ganhar povos, mapas, passado, mitologia e regras próprias.</p>
        <p class="casa-soon">Os livros ainda não estão à venda. O mundo já pode ser visitado.</p>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="dom-t">
      <div class="casa-wrap casa-prose">
        <p class="casa-kicker">O Dom</p>
        <h2 id="dom-t" class="casa-h2">Mesmo podendo, deveria?</h2>
        <p>No centro está Kayla, que carrega o Dom. Ela tem o talento raro de dizer a coisa errada em meio segundo, e mais energia do que a casa comporta.</p>
        <p>Mas possuir um poder não responde à pergunta mais difícil. Um rio capaz de guardar memórias é uma ideia. Vira história quando uma menina descobre que esse rio guarda alguma coisa sobre a própria família.</p>
        <p class="casa-rule">Na família de Kayla, todos confundem proteção com silêncio.</p>
      </div>
    </section>

    <section class="casa-section casa-section--soft" aria-labelledby="fieis-t">
      <div class="casa-wrap">
        <p class="casa-kicker">Os Fiéis</p>
        <h2 id="fieis-t" class="casa-h2">Em Valandor, alguns cães ganham nome. E voz.</h2>
        <p class="casa-intro">Os Fiéis que caminham entre as pessoas levam um pano colorido no pescoço. Quem ganhou nome há pouco tempo ainda não entende bem as próprias transformações.</p>
        <div class="casa-cards">
          <article class="casa-card"><h3>Pân</h3><p class="casa-card__tag">Pandora · a falastrona</p><p>Debochada, fala demais e faz piada de tudo. No perigo, fala menos e age mais.</p><p class="casa-card__note">Ela existe de verdade: corpo branco, cabeça preta e uma orelha que cai mais que a outra.</p></article>
          <article class="casa-card"><h3>Laika</h3><p class="casa-card__tag">a dourada · a mestra</p><p>Guarda portas sem andar entre as pessoas. Está esquecendo as histórias antigas, por isso conta todas para a Kayla enquanto ainda lembra.</p></article>
          <article class="casa-card"><h3>Max</h3><p class="casa-card__tag">o que diz “Pandora”</p><p>Cocker inglês de pelo ruão-laranja. É o único que chama a Pân pelo nome inteiro.</p></article>
        </div>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="mitos-t">
      <div class="casa-wrap">
        <p class="casa-kicker">O que a dourada ainda lembra</p>
        <h2 id="mitos-t" class="casa-h2">Mitos de Valandor</h2>
        <p class="casa-intro">Deuses, povos distantes e a estrela. Histórias que não estão nos livros, contadas como a Laika contaria.</p>
        <div class="casa-cards">
          <article class="casa-card casa-card--soon"><p class="casa-card__tag">Mito I</p><h3>Em breve</h3><p>O primeiro mito chega com a primeira Carta do Rio.</p></article>
          <article class="casa-card casa-card--soon"><p class="casa-card__tag">O mapa</p><h3>Em breve</h3><p>O mapa de Valandor, desenhado à mão, para explorar lugar por lugar.</p></article>
          <article class="casa-card casa-card--soon"><p class="casa-card__tag">As tábuas da Kamila</p><h3>Em breve</h3><p>Kamila mede tudo e anota com palavras simples. Algumas tábuas vão aparecer aqui.</p></article>
        </div>
      </div>
    </section>

    <section class="casa-section casa-section--soft" aria-labelledby="trilogia-t">
      <div class="casa-wrap">
        <p class="casa-kicker">A trilogia</p>
        <h2 id="trilogia-t" class="casa-h2">Uma única história em três livros.</h2>
        <ol class="casa-trilogy">
          <li><span class="casa-num">I</span><b>O Que o Rio Esqueceu</b><span>O que ninguém contou a ela ficou guardado em algum lugar. E o rio Orasûn lembra.</span></li>
          <li><span class="casa-num">II</span><b>O Que a Água Carrega</b><span>A água não apenas guarda. Ela leva.</span></li>
          <li><span class="casa-num">III</span><b>O Que o Nome Preserva</b><span>Se memórias podem falhar, o que ainda mantém alguém sendo quem é? Talvez o nome.</span></li>
        </ol>
        <p class="casa-soon">Em breve.</p>
      </div>
    </section>`;
  return shell({
    room: "valandor",
    title: "Valandor · um mundo onde os rios lembram · Alex Jr. Kich",
    description: "Conheça o mundo de Valandor: o Dom, os Fiéis, os mitos que a Laika ainda lembra e a trilogia de Alex Jr. Kich.",
    body,
  });
}

// ---------------------------------------------------------------------
// /quarto — Duas Irmãs e Oito Patas
// ---------------------------------------------------------------------
function casaQuarto() {
  const ficha = (slug, name) =>
    `<figure class="casa-ficha">${cover(`/autor/ficha-${slug}.jpg`, `Ilustração de ${name}`, 560, 700)}<figcaption>${name}</figcaption></figure>`;
  const body = `
    <section class="casa-hero casa-hero--quarto">
      <div class="casa-wrap casa-hero__grid">
        <div>
          <p class="casa-kicker">O quarto das meninas · literatura infantil</p>
          <h1 class="casa-hero__title">Algumas aventuras começam debaixo da cama.</h1>
          <p class="casa-lead">Duas irmãs. Dois cães. Oito patas. Uma série escrita para as minhas filhas, Kayla e Kamila, com os nossos cães, Max e Pandora.</p>
          <div class="casa-buy"><a class="casa-btn" href="${AMAZON_DUAS_IRMAS}" target="_blank" rel="noopener">Comprar o Livro 1 · Amazon BR ↗</a></div>
        </div>
        <figure class="casa-portrait casa-portrait--book">${cover("/autor/duas-irmas-capa.jpg", "Capa de O Mapa Debaixo da Cama", 636, 900)}</figure>
      </div>
    </section>

    <section class="casa-section" aria-labelledby="l1-t">
      <div class="casa-wrap casa-split">
        <div class="casa-prose">
          <p class="casa-kicker">Livro 1</p>
          <h2 id="l1-t" class="casa-h2">O Mapa Debaixo da Cama</h2>
          <p>Um mapa aparece debaixo da cama. Para Kayla, isso basta. Não é papel velho. É uma pista.</p>
          <p>A casa muda de tamanho. O quintal ganha territórios. Max e Pandora entram na investigação. Kamila, ainda bebê, participa do jeito dela.</p>
          <p>No fim da trilha, o tesouro não é ouro. É uma lembrança da infância do pai, guardada durante anos esperando alguém encontrá-la.</p>
        </div>
        <figure class="casa-illus">${cover("/autor/ilustracao-cama.jpg", "Ilustração do livro: o quarto e a cama", 625, 1000)}</figure>
      </div>
    </section>

    <section class="casa-section casa-section--soft" aria-labelledby="turma-t">
      <div class="casa-wrap">
        <p class="casa-kicker">A turma</p>
        <h2 id="turma-t" class="casa-h2">Quem mora nesta história</h2>
        <div class="casa-fichas">${ficha("kayla", "Kayla")}${ficha("kamila", "Kamila")}${ficha("pandora", "Pandora")}${ficha("max", "Max")}</div>
        <p class="casa-intro">A série cresce junto com as meninas. Cada livro acompanha uma nova fase. O Livro 2 já está em produção.</p>
      </div>
    </section>`;
  return shell({
    room: "quarto",
    title: "Duas Irmãs e Oito Patas · Alex Jr. Kich",
    description: "Série infantil de Alex Jr. Kich com duas irmãs e dois cães. Livro 1: O Mapa Debaixo da Cama, à venda na Amazon.",
    body,
  });
}

export function casaPages() {
  return [
    ["/casa", casaHome()],
    ["/casa/sinal", casaSinal()],
    ["/casa/valandor", casaValandor()],
    ["/casa/quarto", casaQuarto()],
  ];
}
