const $ = id => document.getElementById(id);
const musica = $('musica');

// ===== ESCOLHA AQUI (os arquivos ficam na mesma pasta) =====
const FOTO = 'foto/5f437c979f8bc4f243389b8e010c7200.jpeg';
const MUSICA = 'som/videoplayback.mp3';
const FRASE = 'Uma flor para outra';
const SUSPENSE = ['Calma…', '3', '2', '1'];
const RECADO = 'Até que gosto de você, antibiótico. Feliz natal.';

$('foto').src = FOTO;
$('foto').onerror = () => $('foto').hidden = true;
musica.src = MUSICA;

$('abrir').addEventListener('click', () => {
  // A música começa no clique, como o navegador exige
  musica.volume = 0;
  musica.play().then(() => {
    $('som').hidden = false;
    const subir = setInterval(() => {
      musica.volume = Math.min(1, musica.volume + 0.05);
      if (musica.volume === 1) clearInterval(subir);
    }, 150);
  }).catch(() => {}); // sem música escolhida

  $('capa').classList.add('saindo');
  explodir();
  setTimeout(suspense, 1500);
}, { once: true });

$('som').onclick = () => {
  if (musica.paused) musica.play();
  else musica.pause();
  $('som').textContent = musica.paused ? 'Tocar música' : 'Pausar música';
};

function criar(tipo, atributos) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tipo);
  for (const [nome, valor] of Object.entries(atributos)) el.setAttribute(nome, valor);
  $('jardim').appendChild(el);
  return el;
}

// Cada flor: haste que cresce e camadas de pétalas que abrem
function plantar() {
  const flores = [
    // x, y, tamanho, cores (de fora para dentro)
    [55, 105, 32, ['#c9697a', '#b04a5e', '#8f2f45']],
    [110, 160, 24, ['#f1d3cf', '#e8b4b8', '#d98c96']],
    [345, 100, 34, ['#e8b4b8', '#d98c96', '#c9697a']],
    [290, 165, 23, ['#f6ead8', '#efd9b4', '#d9a85c']]
  ];
  flores.forEach(([x, y, r, cores], i) => {
    const grupo = criar('g', { class: 'balanco', style: `animation-delay:-${i * 0.9}s` });
    const por = (tipo, atributos) => grupo.appendChild(criar(tipo, atributos));
    por('path', {
      d: `M200 217 Q ${x} 212 ${x} ${y}`, class: 'haste', pathLength: 1,
      style: `animation-delay:${i * 0.25}s`
    });
    const miolo = por('g', { transform: `translate(${x} ${y})` });
    cores.forEach((cor, camada) => {
      const t = r * (1 - camada * 0.27);
      for (let p = 0; p < 6; p++) {
        const giro = criar('g', { transform: `rotate(${p * 60 + camada * 30})` });
        giro.appendChild(criar('path', {
          d: `M0 0 C ${-t} ${-t * .4}, ${-t * .7} ${-t * 1.3}, 0 ${-t} C ${t * .7} ${-t * 1.3}, ${t} ${-t * .4}, 0 0`,
          fill: cor, class: 'petala',
          style: `animation-delay:${1 + i * 0.25 + camada * 0.3}s`
        }));
        miolo.appendChild(giro);
      }
    });
    por('circle', { cx: x, cy: y, r: r * 0.13, fill: '#e3b765' });
  });
}

function soltarPetala() {
  const petala = document.createElement('i');
  petala.className = 'queda';
  petala.style.left = Math.random() * 100 + 'vw';
  petala.style.opacity = 0.4 + Math.random() * 0.5;
  petala.style.animationDuration = 7 + Math.random() * 6 + 's';
  petala.onanimationend = () => petala.remove();
  $('petalas').appendChild(petala);
}

// A frase aparece letra por letra
function escrever() {
  $('frase').setAttribute('aria-label', FRASE);
  let i = 0;
  for (const parte of FRASE.split(/(\s+)/)) {
    if (!parte.trim()) {
      i += parte.length;
      $('frase').appendChild(document.createTextNode(parte));
      continue;
    }
    const palavra = document.createElement('span');
    palavra.className = 'palavra';
    for (const letra of parte) {
      const span = document.createElement('span');
      span.textContent = letra;
      span.style.animationDelay = 1.2 + i * 0.09 + 's';
      i++;
      palavra.appendChild(span);
    }
    $('frase').appendChild(palavra);
  }
}

// Explosão de corações e pétalas a partir do centro
function explodir() {
  for (let i = 0; i < 36; i++) {
    const item = document.createElement('b');
    const angulo = Math.random() * Math.PI * 2;
    const distancia = 120 + Math.random() * 280;
    item.className = 'estouro';
    item.textContent = '✿';
    item.style.setProperty('--x', Math.cos(angulo) * distancia + 'px');
    item.style.setProperty('--y', Math.sin(angulo) * distancia + 'px');
    item.style.color = ['#e8b4b8', '#c9697a', '#e3b765'][i % 3];
    item.style.fontSize = 14 + Math.random() * 22 + 'px';
    item.onanimationend = () => item.remove();
    $('petalas').appendChild(item);
  }
}

const esperar = ms => new Promise(ok => setTimeout(ok, ms));

async function suspense() {
  $('capa').hidden = true;
  $('suspense').hidden = false;
  for (const texto of SUSPENSE) {
    const aviso = $('aviso');
    aviso.textContent = texto;
    aviso.className = '';
    void aviso.offsetWidth; // reinicia a animação
    aviso.className = texto.length < 3 ? 'numero' : 'texto';
    await esperar(texto.length < 3 ? 1000 : 2000);
  }
  $('suspense').hidden = true;
  $('cartao').hidden = false;
  explodir();
  plantar();
  escrever();
  setInterval(soltarPetala, 400);
}

$('mais').onclick = () => {
  $('mais').hidden = true;
  $('recado').textContent = RECADO;
  $('recado').hidden = false;
  explodir();
  $('recado').scrollIntoView({ behavior: 'smooth', block: 'center' });
};