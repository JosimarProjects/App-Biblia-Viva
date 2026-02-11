const sharp = require('sharp');
const path = require('path');

function angelSVG() {
  return `<svg width="800" height="500" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="heavenBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#1B3A4B"/>
      <stop offset="25%" style="stop-color:#2C5F7A"/>
      <stop offset="50%" style="stop-color:#5A8FA8"/>
      <stop offset="75%" style="stop-color:#D4A843;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#FFF8F0;stop-opacity:0.15"/>
    </linearGradient>
    <radialGradient id="divineLight" cx="50%" cy="35%">
      <stop offset="0%" style="stop-color:#FFE4B5;stop-opacity:0.7"/>
      <stop offset="30%" style="stop-color:#F0D78C;stop-opacity:0.4"/>
      <stop offset="60%" style="stop-color:#D4A843;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#2C5F7A;stop-opacity:0"/>
    </radialGradient>
    <linearGradient id="goldBook" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" style="stop-color:#F5E6B8"/>
      <stop offset="50%" style="stop-color:#D4A843"/>
      <stop offset="100%" style="stop-color:#B8922F"/>
    </linearGradient>
    <linearGradient id="robe" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#FFFFFF"/>
      <stop offset="100%" style="stop-color:#E0D8D0"/>
    </linearGradient>
    <linearGradient id="robeShadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#F0EDE8"/>
      <stop offset="100%" style="stop-color:#D0C8BE"/>
    </linearGradient>
    <linearGradient id="wingGrad" x1="0" y1="0" x2="0.5" y2="1">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.95"/>
      <stop offset="50%" style="stop-color:#F5EFE0;stop-opacity:0.9"/>
      <stop offset="100%" style="stop-color:#E8DCC8;stop-opacity:0.85"/>
    </linearGradient>
    <linearGradient id="wingInner" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" style="stop-color:#FFF8F0;stop-opacity:0.8"/>
      <stop offset="100%" style="stop-color:#E0D5C0;stop-opacity:0.6"/>
    </linearGradient>
    <linearGradient id="haloGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#F0D78C"/>
      <stop offset="100%" style="stop-color:#D4A843"/>
    </linearGradient>
    <filter id="softGlow">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <filter id="haloGlow">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Heaven background -->
  <rect width="800" height="500" fill="url(#heavenBg)"/>
  <rect width="800" height="500" fill="url(#divineLight)"/>

  <!-- Divine rays from above -->
  <g opacity="0.12">
    <polygon points="400,0 350,500 450,500" fill="#FFE4B5"/>
    <polygon points="400,0 250,500 350,500" fill="#FFE4B5"/>
    <polygon points="400,0 450,500 550,500" fill="#FFE4B5"/>
    <polygon points="400,0 150,500 250,500" fill="#F0D78C"/>
    <polygon points="400,0 550,500 650,500" fill="#F0D78C"/>
  </g>

  <!-- Clouds background -->
  <ellipse cx="100" cy="420" rx="150" ry="50" fill="white" opacity="0.15"/>
  <ellipse cx="300" cy="440" rx="180" ry="55" fill="white" opacity="0.12"/>
  <ellipse cx="550" cy="430" rx="160" ry="50" fill="white" opacity="0.14"/>
  <ellipse cx="720" cy="445" rx="130" ry="45" fill="white" opacity="0.12"/>

  <!-- Upper clouds -->
  <ellipse cx="150" cy="60" rx="100" ry="30" fill="white" opacity="0.08"/>
  <ellipse cx="650" cy="70" rx="120" ry="28" fill="white" opacity="0.07"/>

  <!-- Golden particles floating -->
  <circle cx="200" cy="100" r="2.5" fill="#D4A843" opacity="0.5"/>
  <circle cx="600" cy="130" r="2" fill="#D4A843" opacity="0.4"/>
  <circle cx="350" cy="80" r="1.5" fill="#F0D78C" opacity="0.5"/>
  <circle cx="500" cy="60" r="2" fill="#D4A843" opacity="0.3"/>
  <circle cx="150" cy="200" r="1.5" fill="#F0D78C" opacity="0.4"/>
  <circle cx="650" cy="250" r="2" fill="#D4A843" opacity="0.35"/>
  <circle cx="250" cy="300" r="1.5" fill="#F0D78C" opacity="0.3"/>
  <circle cx="550" cy="350" r="1.5" fill="#D4A843" opacity="0.25"/>
  <circle cx="450" cy="150" r="2" fill="#FFE4B5" opacity="0.4"/>
  <circle cx="300" cy="180" r="1" fill="#D4A843" opacity="0.3"/>

  <!-- ANGEL -->
  <g transform="translate(400,260)">

    <!-- Left wing (large, spread) -->
    <g filter="softGlow">
      <!-- Outer feathers -->
      <path d="M-30,-50 C-80,-130 -200,-180 -280,-160
               C-260,-130 -230,-100 -200,-80
               C-170,-60 -120,-40 -30,-20 Z"
            fill="url(#wingGrad)"/>
      <!-- Middle feathers -->
      <path d="M-25,-40 C-70,-110 -180,-150 -250,-130
               C-230,-105 -200,-80 -170,-60
               C-140,-40 -100,-25 -25,-10 Z"
            fill="url(#wingInner)"/>
      <!-- Inner feathers -->
      <path d="M-20,-30 C-55,-85 -140,-115 -200,-100
               C-185,-80 -160,-60 -130,-45
               C-100,-30 -60,-18 -20,-5 Z"
            fill="white" opacity="0.7"/>
      <!-- Feather lines -->
      <path d="M-100,-120 C-90,-90 -70,-65 -35,-35" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <path d="M-150,-130 C-130,-100 -100,-70 -40,-40" stroke="white" stroke-width="0.8" fill="none" opacity="0.3"/>
      <path d="M-200,-130 C-170,-100 -130,-70 -45,-40" stroke="white" stroke-width="0.8" fill="none" opacity="0.25"/>
    </g>

    <!-- Right wing (large, spread) -->
    <g filter="softGlow">
      <path d="M30,-50 C80,-130 200,-180 280,-160
               C260,-130 230,-100 200,-80
               C170,-60 120,-40 30,-20 Z"
            fill="url(#wingGrad)"/>
      <path d="M25,-40 C70,-110 180,-150 250,-130
               C230,-105 200,-80 170,-60
               C140,-40 100,-25 25,-10 Z"
            fill="url(#wingInner)"/>
      <path d="M20,-30 C55,-85 140,-115 200,-100
               C185,-80 160,-60 130,-45
               C100,-30 60,-18 20,-5 Z"
            fill="white" opacity="0.7"/>
      <path d="M100,-120 C90,-90 70,-65 35,-35" stroke="white" stroke-width="1" fill="none" opacity="0.4"/>
      <path d="M150,-130 C130,-100 100,-70 40,-40" stroke="white" stroke-width="0.8" fill="none" opacity="0.3"/>
      <path d="M200,-130 C170,-100 130,-70 45,-40" stroke="white" stroke-width="0.8" fill="none" opacity="0.25"/>
    </g>

    <!-- Halo -->
    <g filter="haloGlow">
      <ellipse cx="0" cy="-105" rx="35" ry="10" fill="none"
               stroke="url(#haloGrad)" stroke-width="4" opacity="0.8"/>
      <ellipse cx="0" cy="-105" rx="35" ry="10" fill="none"
               stroke="#FFE4B5" stroke-width="1.5" opacity="0.5"/>
    </g>

    <!-- Head -->
    <circle cx="0" cy="-75" r="25" fill="#F5DEB3"/>
    <circle cx="0" cy="-75" r="24" fill="#FADCB0"/>
    <!-- Hair -->
    <path d="M-22,-82 C-22,-105 -10,-108 0,-108 C10,-108 22,-105 22,-82
            C20,-90 10,-95 0,-95 C-10,-95 -20,-90 -22,-82 Z"
          fill="#C4945A" opacity="0.8"/>
    <path d="M-20,-80 C-23,-100 -8,-106 0,-106 C8,-106 23,-100 20,-80"
          fill="#B8863E" opacity="0.5"/>
    <!-- Eyes (closed, peaceful) -->
    <path d="M-10,-72 C-8,-74 -5,-74 -3,-72" stroke="#6B5B3E" stroke-width="1.5" fill="none"/>
    <path d="M3,-72 C5,-74 8,-74 10,-72" stroke="#6B5B3E" stroke-width="1.5" fill="none"/>
    <!-- Gentle smile -->
    <path d="M-5,-63 C-3,-61 3,-61 5,-63" stroke="#B8863E" stroke-width="1" fill="none"/>

    <!-- Body/robe -->
    <path d="M-22,-50 C-25,-20 -30,30 -40,100
            C-20,105 20,105 40,100
            C30,30 25,-20 22,-50 Z"
          fill="url(#robe)"/>
    <!-- Robe shadow fold -->
    <path d="M-5,-40 C-8,0 -10,40 -15,100" stroke="#D0C8BE" stroke-width="2" fill="none" opacity="0.4"/>
    <path d="M8,-35 C10,10 12,50 15,100" stroke="#D0C8BE" stroke-width="1.5" fill="none" opacity="0.3"/>
    <!-- Belt/sash -->
    <path d="M-22,-10 C-10,-6 10,-6 22,-10" stroke="#D4A843" stroke-width="3" fill="none"/>
    <circle cx="0" cy="-8" r="4" fill="#D4A843"/>

    <!-- Arms extending forward holding book -->
    <!-- Left arm -->
    <path d="M-22,-35 C-35,-20 -35,5 -25,15" stroke="#F5DEB3" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M-22,-35 C-35,-20 -35,5 -25,15" stroke="#FADCB0" stroke-width="8" fill="none" stroke-linecap="round"/>
    <!-- Right arm -->
    <path d="M22,-35 C35,-20 35,5 25,15" stroke="#F5DEB3" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M22,-35 C35,-20 35,5 25,15" stroke="#FADCB0" stroke-width="8" fill="none" stroke-linecap="round"/>

    <!-- THE BOOK being offered (golden Bible) -->
    <g transform="translate(0,20)">
      <!-- Book glow -->
      <ellipse cx="0" cy="5" rx="45" ry="20" fill="#D4A843" opacity="0.15"/>
      <!-- Book shadow -->
      <rect x="-28" y="-3" width="56" height="38" rx="3" fill="#B8922F"/>
      <!-- Book cover -->
      <rect x="-30" y="-5" width="56" height="38" rx="4" fill="url(#goldBook)"/>
      <!-- Book spine -->
      <rect x="-30" y="-5" width="6" height="38" rx="2" fill="#B8922F"/>
      <!-- Cross on cover -->
      <rect x="3" y="2" width="4" height="22" rx="1" fill="#FFF8F0" opacity="0.7"/>
      <rect x="-4" y="8" width="18" height="4" rx="1" fill="#FFF8F0" opacity="0.7"/>
      <!-- Gold border -->
      <rect x="-24" y="-1" width="48" height="30" rx="2" fill="none"
            stroke="#F0D78C" stroke-width="1" opacity="0.5"/>
      <!-- Page edges -->
      <line x1="-22" y1="33" x2="24" y2="33" stroke="#FFF8F0" stroke-width="2"/>
    </g>

    <!-- Light emanating from the book -->
    <g opacity="0.2">
      <line x1="0" y1="45" x2="-40" y2="120" stroke="#FFE4B5" stroke-width="15"/>
      <line x1="0" y1="45" x2="40" y2="120" stroke="#FFE4B5" stroke-width="15"/>
      <line x1="0" y1="45" x2="0" y2="130" stroke="#FFE4B5" stroke-width="20"/>
      <line x1="0" y1="45" x2="-70" y2="110" stroke="#FFE4B5" stroke-width="10"/>
      <line x1="0" y1="45" x2="70" y2="110" stroke="#FFE4B5" stroke-width="10"/>
    </g>

    <!-- Robe bottom flowing -->
    <path d="M-40,100 C-45,115 -35,125 -30,130
            C-20,120 -10,125 0,130
            C10,125 20,120 30,130
            C35,125 45,115 40,100 Z"
          fill="url(#robeShadow)" opacity="0.8"/>
  </g>

  <!-- Bottom clouds (angel standing on clouds) -->
  <ellipse cx="400" cy="410" rx="200" ry="60" fill="white" opacity="0.2"/>
  <ellipse cx="350" cy="420" rx="150" ry="45" fill="white" opacity="0.15"/>
  <ellipse cx="460" cy="415" rx="160" ry="50" fill="white" opacity="0.18"/>
  <ellipse cx="280" cy="430" rx="120" ry="40" fill="white" opacity="0.1"/>
  <ellipse cx="530" cy="425" rx="130" ry="42" fill="white" opacity="0.12"/>
</svg>`;
}

async function generate() {
  console.log('Generating angel banner...');
  await sharp(Buffer.from(angelSVG()))
    .resize(800, 500)
    .png()
    .toFile(path.join(__dirname, 'assets', 'banner-angel.png'));
  console.log('Done!');
}

generate().catch(console.error);
