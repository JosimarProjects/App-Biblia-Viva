const sharp = require('sharp');
const path = require('path');

const ICON_SRC = path.join(__dirname, 'src', 'icoen.png');
const OUT = path.join(__dirname, 'playstore');

// Colors
const DARK_BLUE = { r: 27, g: 58, b: 75 };
const GOLD = '#D4A843';
const LIGHT_BG = '#FFF8F0';

// ─── Helper: Create text on colored background ───
function svgText(text, x, y, size, color = '#FFFFFF', weight = '700', anchor = 'middle') {
  return `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${text}</text>`;
}

// ═══════════════════════════════════════════════════
// 1. ICON 512x512
// ═══════════════════════════════════════════════════
async function generateIcon512() {
  console.log('Generating icon-512.png...');
  await sharp(ICON_SRC)
    .resize(512, 512, { fit: 'cover' })
    .png()
    .toFile(path.join(OUT, 'graphics', 'icon-512.png'));
}

// ═══════════════════════════════════════════════════
// 2. FEATURE GRAPHIC 1024x500
// ═══════════════════════════════════════════════════
async function generateFeatureGraphic() {
  console.log('Generating feature-graphic.png...');

  const iconBuf = await sharp(ICON_SRC)
    .resize(280, 280, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const svg = `<svg width="1024" height="500" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" style="stop-color:#0D1F2D"/>
        <stop offset="40%" style="stop-color:#1B3A4B"/>
        <stop offset="100%" style="stop-color:#2C5F7A"/>
      </linearGradient>
      <radialGradient id="glow" cx="30%" cy="50%">
        <stop offset="0%" style="stop-color:#D4A843;stop-opacity:0.2"/>
        <stop offset="100%" style="stop-color:#1B3A4B;stop-opacity:0"/>
      </radialGradient>
      <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" style="stop-color:#D4A843;stop-opacity:0"/>
        <stop offset="50%" style="stop-color:#D4A843;stop-opacity:1"/>
        <stop offset="100%" style="stop-color:#D4A843;stop-opacity:0"/>
      </linearGradient>
    </defs>

    <rect width="1024" height="500" fill="url(#bg)"/>
    <rect width="1024" height="500" fill="url(#glow)"/>

    <!-- Decorative dots -->
    <circle cx="50" cy="80" r="2" fill="#D4A843" opacity="0.3"/>
    <circle cx="180" cy="40" r="1.5" fill="#D4A843" opacity="0.25"/>
    <circle cx="900" cy="100" r="2" fill="#D4A843" opacity="0.2"/>
    <circle cx="800" cy="420" r="1.5" fill="#D4A843" opacity="0.25"/>
    <circle cx="950" cy="300" r="2" fill="#D4A843" opacity="0.15"/>
    <circle cx="100" cy="450" r="1.5" fill="#D4A843" opacity="0.2"/>

    <!-- Gold decorative line -->
    <rect x="540" y="145" width="420" height="1.5" rx="1" fill="url(#goldLine)" opacity="0.4"/>

    <!-- Title text -->
    ${svgText('Bíblia', 750, 220, 58, '#FFFFFF', '800')}
    ${svgText('Palavra Viva', 750, 285, 48, '#D4A843', '700')}

    <!-- Decorative separator -->
    <line x1="680" y1="305" x2="820" y2="305" stroke="#D4A843" stroke-width="2" opacity="0.5"/>
    <circle cx="750" cy="305" r="4" fill="#D4A843" opacity="0.6"/>

    <!-- Subtitle -->
    ${svgText('A Palavra de Deus ao', 750, 345, 20, '#B8C9D4', '400')}
    ${svgText('alcance das suas mãos', 750, 372, 20, '#B8C9D4', '400')}

    <!-- Gold decorative line bottom -->
    <rect x="540" y="400" width="420" height="1.5" rx="1" fill="url(#goldLine)" opacity="0.3"/>

    <!-- Bottom verse -->
    ${svgText('"A Palavra de Deus é viva e eficaz" - Hebreus 4:12', 750, 440, 14, '#D4A843', '500', 'middle')}
  </svg>`;

  const svgBuf = Buffer.from(svg);
  const bgLayer = await sharp(svgBuf).resize(1024, 500).png().toBuffer();

  await sharp(bgLayer)
    .composite([{
      input: iconBuf,
      left: 100,
      top: 110,
    }])
    .png()
    .toFile(path.join(OUT, 'graphics', 'feature-graphic.png'));
}

// ═══════════════════════════════════════════════════
// 3. SCREENSHOTS (1080x1920) - Phone mockups
// ═══════════════════════════════════════════════════

function phoneFrameSvg(w, h, title, subtitle, features, accentColor = '#D4A843', screenContent) {
  const featureItems = features.map((f, i) => {
    const y = 920 + (i * 95);
    return `
      <rect x="120" y="${y}" width="840" height="78" rx="18" fill="white" opacity="0.08"/>
      <circle cx="175" cy="${y + 39}" r="22" fill="${accentColor}" opacity="0.2"/>
      <text x="175" y="${y + 46}" font-family="Arial" font-size="22" fill="${accentColor}" text-anchor="middle" font-weight="700">${f.icon}</text>
      <text x="215" y="${y + 35}" font-family="Arial" font-size="20" fill="white" font-weight="600">${f.title}</text>
      <text x="215" y="${y + 58}" font-family="Arial" font-size="15" fill="#B8C9D4" font-weight="400">${f.desc}</text>
    `;
  }).join('');

  return `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="screenBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" style="stop-color:#0D1F2D"/>
        <stop offset="30%" style="stop-color:#1B3A4B"/>
        <stop offset="100%" style="stop-color:#152D3A"/>
      </linearGradient>
      <radialGradient id="topGlow" cx="50%" cy="15%">
        <stop offset="0%" style="stop-color:${accentColor};stop-opacity:0.15"/>
        <stop offset="100%" style="stop-color:#1B3A4B;stop-opacity:0"/>
      </radialGradient>
      <linearGradient id="goldAccent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" style="stop-color:${accentColor};stop-opacity:0"/>
        <stop offset="50%" style="stop-color:${accentColor};stop-opacity:0.8"/>
        <stop offset="100%" style="stop-color:${accentColor};stop-opacity:0"/>
      </linearGradient>
    </defs>

    <rect width="${w}" height="${h}" fill="url(#screenBg)"/>
    <rect width="${w}" height="${h}" fill="url(#topGlow)"/>

    <!-- Top decorative elements -->
    <circle cx="100" cy="100" r="1.5" fill="${accentColor}" opacity="0.3"/>
    <circle cx="980" cy="150" r="2" fill="${accentColor}" opacity="0.2"/>
    <circle cx="200" cy="1800" r="1.5" fill="${accentColor}" opacity="0.15"/>
    <circle cx="880" cy="1700" r="2" fill="${accentColor}" opacity="0.2"/>

    <!-- Badge/label at top -->
    <rect x="340" y="100" width="400" height="45" rx="22" fill="${accentColor}" opacity="0.15"/>
    <text x="540" y="130" font-family="Arial" font-size="18" fill="${accentColor}" text-anchor="middle" font-weight="600">Bíblia Palavra Viva</text>

    <!-- Main title -->
    <text x="540" y="260" font-family="Arial" font-size="52" fill="white" text-anchor="middle" font-weight="800">${title}</text>

    <!-- Gold line separator -->
    <rect x="200" y="290" width="680" height="2" rx="1" fill="url(#goldAccent)"/>

    <!-- Subtitle -->
    <text x="540" y="340" font-family="Arial" font-size="22" fill="#B8C9D4" text-anchor="middle" font-weight="400">${subtitle}</text>

    ${screenContent || ''}

    <!-- Feature list -->
    ${featureItems}

    <!-- Bottom decorative -->
    <rect x="300" y="1780" width="480" height="1.5" rx="1" fill="url(#goldAccent)" opacity="0.3"/>
    <text x="540" y="1830" font-family="Arial" font-size="16" fill="#5A8FA8" text-anchor="middle" font-weight="400">Disponível para Android</text>
  </svg>`;
}

// Screenshot 1: HOME
function screenshot1_Home() {
  const content = `
    <!-- Phone mockup area -->
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="${GOLD}" stroke-width="1"/>

    <!-- Inside the mockup: greeting -->
    <text x="540" y="470" font-family="Arial" font-size="20" fill="#D4A843" text-anchor="middle" font-weight="500">☀ Bom dia</text>
    <text x="540" y="520" font-family="Arial" font-size="34" fill="white" text-anchor="middle" font-weight="800">Bíblia</text>
    <text x="540" y="560" font-family="Arial" font-size="34" fill="white" text-anchor="middle" font-weight="800">Palavra Viva</text>

    <!-- Continue reading card -->
    <rect x="280" y="600" width="520" height="70" rx="14" fill="white" opacity="0.08"/>
    <text x="310" y="628" font-family="Arial" font-size="13" fill="#B8C9D4" font-weight="500">CONTINUAR LENDO</text>
    <text x="310" y="652" font-family="Arial" font-size="18" fill="white" font-weight="700">Gênesis - Capítulo 1</text>
    <circle cx="760" cy="635" r="18" fill="#D4A843" opacity="0.3"/>
    <text x="760" y="641" font-family="Arial" font-size="16" fill="#D4A843" text-anchor="middle">→</text>

    <!-- Verse of the day card -->
    <rect x="280" y="690" width="520" height="140" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="690" width="5" height="140" rx="2" fill="#D4A843"/>
    <text x="310" y="725" font-family="Arial" font-size="32" fill="#D4A843" font-weight="300">"</text>
    <text x="310" y="755" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">O Senhor é meu pastor</text>
    <text x="310" y="778" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">e nada me faltará.</text>
    <text x="310" y="810" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">— Salmos 23:1</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Tela Inicial', 'Versículo do dia e acesso rápido', [
    { icon: '✦', title: 'Versículo do Dia', desc: 'Uma nova palavra de Deus todos os dias' },
    { icon: '◎', title: 'Continuar Lendo', desc: 'Retome de onde parou automaticamente' },
    { icon: '♡', title: 'Favoritar e Compartilhar', desc: 'Salve e envie versículos para amigos' },
    { icon: '☀', title: 'Saudação Personalizada', desc: 'Bom dia, Boa tarde ou Boa noite' },
  ], '#D4A843', content);
}

// Screenshot 2: BIBLE BOOKS
function screenshot2_Bible() {
  const content = `
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="#2C5F7A" stroke-width="1"/>

    <!-- Testament toggle -->
    <rect x="310" y="430" width="230" height="40" rx="20" fill="#D4A843"/>
    <text x="425" y="456" font-family="Arial" font-size="15" fill="white" text-anchor="middle" font-weight="700">Antigo Testamento</text>
    <rect x="550" y="430" width="230" height="40" rx="20" fill="white" opacity="0.1"/>
    <text x="665" y="456" font-family="Arial" font-size="15" fill="#B8C9D4" text-anchor="middle" font-weight="600">Novo Testamento</text>

    <!-- Section header -->
    <text x="310" y="510" font-family="Arial" font-size="14" fill="#D4A843" font-weight="600">PENTATEUCO</text>

    <!-- Book items -->
    <rect x="280" y="530" width="520" height="52" rx="12" fill="white" opacity="0.06"/>
    <text x="310" y="562" font-family="Arial" font-size="17" fill="white" font-weight="600">Gênesis</text>
    <text x="760" y="562" font-family="Arial" font-size="14" fill="#5A8FA8" text-anchor="end">50 cap.</text>

    <rect x="280" y="592" width="520" height="52" rx="12" fill="white" opacity="0.06"/>
    <text x="310" y="624" font-family="Arial" font-size="17" fill="white" font-weight="600">Êxodo</text>
    <text x="760" y="624" font-family="Arial" font-size="14" fill="#5A8FA8" text-anchor="end">40 cap.</text>

    <rect x="280" y="654" width="520" height="52" rx="12" fill="white" opacity="0.06"/>
    <text x="310" y="686" font-family="Arial" font-size="17" fill="white" font-weight="600">Levítico</text>
    <text x="760" y="686" font-family="Arial" font-size="14" fill="#5A8FA8" text-anchor="end">27 cap.</text>

    <rect x="280" y="716" width="520" height="52" rx="12" fill="white" opacity="0.06"/>
    <text x="310" y="748" font-family="Arial" font-size="17" fill="white" font-weight="600">Números</text>
    <text x="760" y="748" font-family="Arial" font-size="14" fill="#5A8FA8" text-anchor="end">36 cap.</text>

    <rect x="280" y="778" width="520" height="52" rx="12" fill="white" opacity="0.06"/>
    <text x="310" y="810" font-family="Arial" font-size="17" fill="white" font-weight="600">Deuteronômio</text>
    <text x="760" y="810" font-family="Arial" font-size="14" fill="#5A8FA8" text-anchor="end">34 cap.</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Bíblia Completa', 'Todos os 66 livros organizados', [
    { icon: '📖', title: '66 Livros Completos', desc: 'Antigo e Novo Testamento' },
    { icon: '📂', title: 'Organizado por Categoria', desc: 'Pentateuco, Históricos, Poéticos...' },
    { icon: '🔄', title: 'Múltiplas Versões', desc: 'NVI, ACF, RA e outras' },
    { icon: '📑', title: 'Navegação Fácil', desc: 'Livro → Capítulo → Versículos' },
  ], '#2C5F7A', content);
}

// Screenshot 3: READING
function screenshot3_Reading() {
  const content = `
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="#1B3A4B" stroke-width="1"/>

    <!-- Header -->
    <text x="540" y="445" font-family="Arial" font-size="20" fill="white" text-anchor="middle" font-weight="700">Gênesis 1</text>

    <!-- Range selector -->
    <rect x="310" y="462" width="180" height="35" rx="10" fill="#D4A843" opacity="0.15"/>
    <text x="400" y="485" font-family="Arial" font-size="14" fill="#D4A843" text-anchor="middle" font-weight="600">De: 1</text>
    <rect x="510" y="462" width="180" height="35" rx="10" fill="#D4A843" opacity="0.15"/>
    <text x="600" y="485" font-family="Arial" font-size="14" fill="#D4A843" text-anchor="middle" font-weight="600">Até: 5</text>
    <rect x="710" y="462" width="80" height="35" rx="10" fill="#D4A843"/>
    <text x="750" y="485" font-family="Arial" font-size="14" fill="white" text-anchor="middle" font-weight="700">Filtrar</text>

    <!-- Verse content -->
    <text x="300" y="535" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">1</text>
    <text x="325" y="535" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">No princípio, Deus criou os céus</text>
    <text x="325" y="558" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">e a terra.</text>

    <text x="300" y="600" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">2</text>
    <text x="325" y="600" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">Era a terra sem forma e vazia;</text>
    <text x="325" y="623" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">trevas cobriam a face do abismo.</text>

    <text x="300" y="665" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">3</text>
    <text x="325" y="665" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">Disse Deus: "Haja luz", e houve</text>
    <text x="325" y="688" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">luz.</text>

    <text x="300" y="730" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">4</text>
    <text x="325" y="730" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">Deus viu que a luz era boa, e</text>
    <text x="325" y="753" font-family="Arial" font-size="16" fill="#E8E8E8" font-style="italic">separou a luz das trevas.</text>

    <!-- Navigation buttons -->
    <rect x="300" y="790" width="200" height="45" rx="12" fill="#1B3A4B" stroke="#2C5F7A" stroke-width="1"/>
    <text x="400" y="818" font-family="Arial" font-size="15" fill="white" text-anchor="middle" font-weight="600">← Anterior</text>
    <rect x="520" y="790" width="200" height="45" rx="12" fill="#D4A843"/>
    <text x="620" y="818" font-family="Arial" font-size="15" fill="white" text-anchor="middle" font-weight="600">Próximo →</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Leitura Bíblica', 'Texto fluido com seleção de versículos', [
    { icon: '🎯', title: 'Seleção de Intervalo', desc: 'Escolha o versículo inicial e final' },
    { icon: '📝', title: 'Texto Fluido', desc: 'Leitura agradável com fonte ajustável' },
    { icon: '⬅', title: 'Navegação entre Capítulos', desc: 'Avance e volte facilmente' },
    { icon: '⭐', title: 'Toque para Favoritar', desc: 'Selecione e salve versículos' },
  ], '#1B3A4B', content);
}

// Screenshot 4: SEARCH
function screenshot4_Search() {
  const content = `
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="#D4A843" stroke-width="1"/>

    <!-- Search bar -->
    <rect x="280" y="430" width="520" height="50" rx="25" fill="white" opacity="0.1" stroke="#D4A843" stroke-width="1"/>
    <text x="320" y="462" font-family="Arial" font-size="16" fill="white" font-weight="400">amor</text>
    <circle cx="760" cy="455" r="20" fill="#D4A843"/>
    <text x="760" y="462" font-family="Arial" font-size="18" fill="white" text-anchor="middle">⌕</text>

    <!-- Results count -->
    <rect x="430" y="500" width="220" height="30" rx="15" fill="#D4A843" opacity="0.2"/>
    <text x="540" y="521" font-family="Arial" font-size="14" fill="#D4A843" text-anchor="middle" font-weight="600">248 resultados</text>

    <!-- Result cards -->
    <rect x="280" y="550" width="520" height="85" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="550" width="4" height="85" rx="2" fill="#D4A843"/>
    <text x="300" y="580" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">"Porque Deus tanto amou o mundo..."</text>
    <text x="300" y="620" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">João 3:16</text>

    <rect x="280" y="650" width="520" height="85" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="650" width="4" height="85" rx="2" fill="#D4A843"/>
    <text x="300" y="680" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">"O amor é paciente, o amor é..."</text>
    <text x="300" y="720" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">1 Coríntios 13:4</text>

    <rect x="280" y="750" width="520" height="85" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="750" width="4" height="85" rx="2" fill="#D4A843"/>
    <text x="300" y="780" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">"Nisto consiste o amor: não em..."</text>
    <text x="300" y="820" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">1 João 4:10</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Busca Inteligente', 'Encontre qualquer palavra na Bíblia', [
    { icon: '🔍', title: 'Busca Rápida', desc: 'Pesquise por qualquer palavra ou frase' },
    { icon: '✨', title: 'Destaque de Resultados', desc: 'Palavra buscada em destaque' },
    { icon: '📋', title: 'Referência Completa', desc: 'Livro, capítulo e versículo' },
    { icon: '♡', title: 'Favoritar dos Resultados', desc: 'Salve direto da busca' },
  ], '#D4A843', content);
}

// Screenshot 5: FAVORITES
function screenshot5_Favorites() {
  const content = `
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="#E74C3C" stroke-width="1"/>

    <!-- Favorites header -->
    <text x="540" y="450" font-family="Arial" font-size="16" fill="#E74C3C" text-anchor="middle" font-weight="600">♥ 12 versículos salvos</text>

    <!-- Favorite cards -->
    <rect x="280" y="475" width="520" height="100" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="475" width="5" height="100" rx="2" fill="#E74C3C"/>
    <text x="310" y="505" font-family="Arial" font-size="28" fill="#E74C3C" font-weight="300">"</text>
    <text x="310" y="530" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">O Senhor é meu pastor e nada me faltará.</text>
    <text x="310" y="560" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">Salmos 23:1</text>

    <rect x="280" y="590" width="520" height="100" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="590" width="5" height="100" rx="2" fill="#E74C3C"/>
    <text x="310" y="620" font-family="Arial" font-size="28" fill="#E74C3C" font-weight="300">"</text>
    <text x="310" y="645" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">Porque Deus tanto amou o mundo que deu</text>
    <text x="310" y="668" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">o seu Filho Unigênito...</text>
    <text x="310" y="678" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">João 3:16</text>

    <rect x="280" y="705" width="520" height="100" rx="14" fill="white" opacity="0.06"/>
    <rect x="280" y="705" width="5" height="100" rx="2" fill="#E74C3C"/>
    <text x="310" y="735" font-family="Arial" font-size="28" fill="#E74C3C" font-weight="300">"</text>
    <text x="310" y="760" font-family="Arial" font-size="15" fill="#E8E8E8" font-style="italic">Tudo posso naquele que me fortalece.</text>
    <text x="310" y="790" font-family="Arial" font-size="14" fill="#D4A843" font-weight="700">Filipenses 4:13</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Meus Favoritos', 'Versículos salvos no seu coração', [
    { icon: '❤', title: 'Seus Versículos Salvos', desc: 'Acesse seus favoritos a qualquer momento' },
    { icon: '📤', title: 'Compartilhar', desc: 'Envie para amigos e redes sociais' },
    { icon: '🗑', title: 'Gerenciar', desc: 'Remova versículos que não precisa mais' },
    { icon: '💾', title: 'Salvo Localmente', desc: 'Funciona mesmo sem internet' },
  ], '#E74C3C', content);
}

// Screenshot 6: VERSE OF DAY + SETTINGS
function screenshot6_Features() {
  const content = `
    <rect x="240" y="400" width="600" height="460" rx="30" fill="white" opacity="0.05" stroke="#5A8FA8" stroke-width="1"/>

    <!-- Theme toggle mockup -->
    <rect x="300" y="435" width="240" height="110" rx="16" fill="white" opacity="0.06"/>
    <text x="420" y="470" font-family="Arial" font-size="15" fill="white" text-anchor="middle" font-weight="600">Tema Claro</text>
    <circle cx="420" cy="515" r="22" fill="#FFF8F0"/>
    <text x="420" y="522" font-family="Arial" font-size="18" fill="#1B3A4B" text-anchor="middle">☀</text>

    <rect x="560" y="435" width="240" height="110" rx="16" fill="white" opacity="0.06" stroke="#D4A843" stroke-width="1"/>
    <text x="680" y="470" font-family="Arial" font-size="15" fill="white" text-anchor="middle" font-weight="600">Tema Escuro</text>
    <circle cx="680" cy="515" r="22" fill="#1A1A2E"/>
    <text x="680" y="522" font-family="Arial" font-size="18" fill="#D4A843" text-anchor="middle">🌙</text>

    <!-- Font size mockup -->
    <rect x="300" y="565" width="500" height="65" rx="14" fill="white" opacity="0.06"/>
    <text x="330" y="600" font-family="Arial" font-size="16" fill="white" font-weight="600">Tamanho da Fonte</text>
    <rect x="570" y="577" width="45" height="38" rx="10" fill="white" opacity="0.1"/>
    <text x="593" y="602" font-family="Arial" font-size="13" fill="white" text-anchor="middle">Aa</text>
    <rect x="625" y="577" width="45" height="38" rx="10" fill="#D4A843"/>
    <text x="648" y="602" font-family="Arial" font-size="16" fill="white" text-anchor="middle">Aa</text>
    <rect x="680" y="577" width="45" height="38" rx="10" fill="white" opacity="0.1"/>
    <text x="703" y="602" font-family="Arial" font-size="20" fill="white" text-anchor="middle">Aa</text>
    <rect x="735" y="577" width="45" height="38" rx="10" fill="white" opacity="0.1"/>
    <text x="758" y="602" font-family="Arial" font-size="24" fill="white" text-anchor="middle">Aa</text>

    <!-- Version selector -->
    <rect x="300" y="650" width="500" height="65" rx="14" fill="white" opacity="0.06"/>
    <text x="330" y="690" font-family="Arial" font-size="16" fill="white" font-weight="600">Versão da Bíblia</text>
    <rect x="650" y="662" width="130" height="38" rx="10" fill="#D4A843" opacity="0.2"/>
    <text x="715" y="687" font-family="Arial" font-size="16" fill="#D4A843" text-anchor="middle" font-weight="700">NVI</text>

    <!-- Inspirational banner -->
    <rect x="300" y="740" width="500" height="100" rx="16" fill="#1B3A4B" stroke="#D4A843" stroke-width="0.5"/>
    <text x="540" y="780" font-family="Arial" font-size="16" fill="white" text-anchor="middle" font-style="italic" font-weight="600">"A Palavra de Deus é viva e eficaz"</text>
    <text x="540" y="815" font-family="Arial" font-size="14" fill="#D4A843" text-anchor="middle" font-weight="700">Hebreus 4:12</text>
  `;

  return phoneFrameSvg(1080, 1920, 'Personalize', 'Ajuste o app do seu jeito', [
    { icon: '🎨', title: 'Tema Claro e Escuro', desc: 'Leitura confortável em qualquer ambiente' },
    { icon: 'Aa', title: 'Tamanho da Fonte', desc: '4 tamanhos para sua preferência' },
    { icon: '📚', title: 'Versões da Bíblia', desc: 'NVI, ACF, RA e outras disponíveis' },
    { icon: '🖼', title: 'Imagens Inspiradoras', desc: 'Banners que edificam sua fé' },
  ], '#5A8FA8', content);
}

// ═══════════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════════
async function main() {
  console.log('=== Generating Play Store Assets ===\n');

  await generateIcon512();
  await generateFeatureGraphic();

  const screenshots = [
    { name: '01-home.png', fn: screenshot1_Home },
    { name: '02-biblia.png', fn: screenshot2_Bible },
    { name: '03-leitura.png', fn: screenshot3_Reading },
    { name: '04-busca.png', fn: screenshot4_Search },
    { name: '05-favoritos.png', fn: screenshot5_Favorites },
    { name: '06-personalize.png', fn: screenshot6_Features },
  ];

  for (const s of screenshots) {
    console.log(`Generating ${s.name}...`);
    const svg = s.fn();
    await sharp(Buffer.from(svg))
      .resize(1080, 1920)
      .png({ quality: 95 })
      .toFile(path.join(OUT, 'screenshots', s.name));
  }

  console.log('\n=== All Play Store assets generated! ===');
  console.log(`\nFiles in: ${OUT}`);
  console.log('- graphics/icon-512.png (512x512)');
  console.log('- graphics/feature-graphic.png (1024x500)');
  console.log('- screenshots/01-home.png (1080x1920)');
  console.log('- screenshots/02-biblia.png (1080x1920)');
  console.log('- screenshots/03-leitura.png (1080x1920)');
  console.log('- screenshots/04-busca.png (1080x1920)');
  console.log('- screenshots/05-favoritos.png (1080x1920)');
  console.log('- screenshots/06-personalize.png (1080x1920)');
}

main().catch(console.error);
