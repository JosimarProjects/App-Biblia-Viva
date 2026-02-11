const sharp = require('sharp');
const path = require('path');

const ASSETS_DIR = path.join(__dirname, 'assets');

// Beautiful sunrise over mountains and water - peaceful morning scene
function sunriseSVG() {
  return `<svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#1B3A4B"/>
      <stop offset="30%" style="stop-color:#2C5F7A"/>
      <stop offset="55%" style="stop-color:#E8956F"/>
      <stop offset="70%" style="stop-color:#F0C27F"/>
      <stop offset="85%" style="stop-color:#F5DEB3"/>
      <stop offset="100%" style="stop-color:#FFF8F0"/>
    </linearGradient>
    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#D4A843;stop-opacity:0.4"/>
      <stop offset="100%" style="stop-color:#1B3A4B;stop-opacity:0.8"/>
    </linearGradient>
    <radialGradient id="sun" cx="50%" cy="65%" r="15%">
      <stop offset="0%" style="stop-color:#FFE4B5"/>
      <stop offset="40%" style="stop-color:#F0C27F;stop-opacity:0.8"/>
      <stop offset="100%" style="stop-color:#E8956F;stop-opacity:0"/>
    </radialGradient>
    <radialGradient id="sunGlow" cx="50%" cy="65%" r="30%">
      <stop offset="0%" style="stop-color:#FFE4B5;stop-opacity:0.5"/>
      <stop offset="100%" style="stop-color:#E8956F;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <rect width="800" height="400" fill="url(#sky)"/>

  <!-- Sun glow -->
  <rect width="800" height="400" fill="url(#sunGlow)"/>
  <rect width="800" height="400" fill="url(#sun)"/>

  <!-- Sun disc -->
  <circle cx="400" cy="245" r="40" fill="#FFE4B5" opacity="0.9"/>
  <circle cx="400" cy="245" r="35" fill="#FFF3D6"/>

  <!-- Sun rays -->
  <line x1="400" y1="185" x2="400" y2="170" stroke="#FFE4B5" stroke-width="2" opacity="0.5"/>
  <line x1="440" y1="195" x2="455" y2="183" stroke="#FFE4B5" stroke-width="2" opacity="0.4"/>
  <line x1="360" y1="195" x2="345" y2="183" stroke="#FFE4B5" stroke-width="2" opacity="0.4"/>
  <line x1="455" y1="220" x2="475" y2="215" stroke="#FFE4B5" stroke-width="2" opacity="0.3"/>
  <line x1="345" y1="220" x2="325" y2="215" stroke="#FFE4B5" stroke-width="2" opacity="0.3"/>

  <!-- Mountains far -->
  <path d="M0,300 L80,230 L160,270 L250,200 L320,250 L400,180 L480,250 L550,210 L640,260 L720,220 L800,270 L800,400 L0,400 Z"
        fill="#2C5F7A" opacity="0.5"/>

  <!-- Mountains near -->
  <path d="M0,320 L100,270 L180,300 L280,240 L380,290 L450,255 L540,285 L620,250 L700,280 L800,300 L800,400 L0,400 Z"
        fill="#1B3A4B" opacity="0.7"/>

  <!-- Water -->
  <rect x="0" y="310" width="800" height="90" fill="url(#water)"/>

  <!-- Water reflections -->
  <line x1="350" y1="325" x2="450" y2="325" stroke="#FFE4B5" stroke-width="1.5" opacity="0.4"/>
  <line x1="370" y1="340" x2="430" y2="340" stroke="#FFE4B5" stroke-width="1" opacity="0.3"/>
  <line x1="360" y1="355" x2="440" y2="355" stroke="#FFE4B5" stroke-width="1" opacity="0.2"/>
  <line x1="380" y1="370" x2="420" y2="370" stroke="#FFE4B5" stroke-width="0.8" opacity="0.15"/>

  <!-- Birds -->
  <path d="M300,120 Q305,115 310,120" fill="none" stroke="#1B3A4B" stroke-width="1.5" opacity="0.4"/>
  <path d="M320,110 Q326,104 332,110" fill="none" stroke="#1B3A4B" stroke-width="1.5" opacity="0.3"/>
  <path d="M340,125 Q344,121 348,125" fill="none" stroke="#1B3A4B" stroke-width="1" opacity="0.25"/>

  <!-- Grass/trees silhouette -->
  <path d="M0,310 C20,305 30,295 40,305 C50,310 55,295 65,300 C75,310 80,298 90,305 C100,310 105,300 110,305 L110,400 L0,400 Z"
        fill="#1B3A4B" opacity="0.9"/>
  <path d="M700,310 C720,305 730,290 740,300 C750,310 755,295 765,300 C775,308 780,296 790,302 L800,310 L800,400 L700,400 Z"
        fill="#1B3A4B" opacity="0.9"/>
</svg>`;
}

// Olive tree landscape - peaceful Mediterranean feel
function oliveLandscapeSVG() {
  return `<svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="peacefulSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:0.6"/>
      <stop offset="50%" style="stop-color:#B8D4E3"/>
      <stop offset="100%" style="stop-color:#E8D5B7"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#C4A96A"/>
      <stop offset="100%" style="stop-color:#A08050"/>
    </linearGradient>
  </defs>

  <rect width="800" height="400" fill="url(#peacefulSky)"/>

  <!-- Soft clouds -->
  <ellipse cx="200" cy="80" rx="80" ry="25" fill="white" opacity="0.5"/>
  <ellipse cx="250" cy="75" rx="60" ry="20" fill="white" opacity="0.4"/>
  <ellipse cx="600" cy="100" rx="90" ry="22" fill="white" opacity="0.4"/>
  <ellipse cx="650" cy="95" rx="50" ry="18" fill="white" opacity="0.3"/>

  <!-- Rolling hills -->
  <path d="M0,280 Q200,220 400,260 Q600,300 800,240 L800,400 L0,400 Z" fill="#8B9E6B" opacity="0.6"/>
  <path d="M0,310 Q150,270 350,290 Q550,310 800,280 L800,400 L0,400 Z" fill="#7A8E5B" opacity="0.7"/>
  <path d="M0,340 Q200,310 400,330 Q600,350 800,320 L800,400 L0,400 Z" fill="url(#ground)" opacity="0.5"/>

  <!-- Olive tree 1 (main) -->
  <rect x="340" y="200" width="20" height="100" rx="5" fill="#6B5B3E" opacity="0.9"/>
  <path d="M280,220 Q310,190 350,200" stroke="#6B5B3E" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path d="M420,210 Q390,185 350,200" stroke="#6B5B3E" stroke-width="8" fill="none" stroke-linecap="round"/>
  <ellipse cx="350" cy="170" rx="90" ry="60" fill="#6B8E3A" opacity="0.8"/>
  <ellipse cx="330" cy="155" rx="50" ry="40" fill="#7BA23F" opacity="0.7"/>
  <ellipse cx="370" cy="160" rx="55" ry="45" fill="#5C7A2E" opacity="0.6"/>
  <ellipse cx="280" cy="200" rx="35" ry="30" fill="#6B8E3A" opacity="0.7"/>
  <ellipse cx="420" cy="195" rx="35" ry="28" fill="#6B8E3A" opacity="0.7"/>

  <!-- Olive tree 2 (smaller, background) -->
  <rect x="600" y="240" width="12" height="60" rx="3" fill="#6B5B3E" opacity="0.6"/>
  <ellipse cx="606" cy="220" rx="45" ry="35" fill="#6B8E3A" opacity="0.5"/>
  <ellipse cx="615" cy="215" rx="30" ry="25" fill="#7BA23F" opacity="0.4"/>

  <!-- Olive tree 3 (far left) -->
  <rect x="100" y="260" width="10" height="50" rx="3" fill="#6B5B3E" opacity="0.5"/>
  <ellipse cx="105" cy="245" rx="35" ry="28" fill="#6B8E3A" opacity="0.4"/>

  <!-- Path/road -->
  <path d="M350,400 Q360,340 380,300 Q400,280 450,265" stroke="#C4A96A" stroke-width="25" fill="none" opacity="0.4" stroke-linecap="round"/>
  <path d="M350,400 Q360,340 380,300 Q400,280 450,265" stroke="#D4BA7A" stroke-width="15" fill="none" opacity="0.3" stroke-linecap="round"/>

  <!-- Sunlight rays from upper right -->
  <line x1="700" y1="0" x2="400" y2="200" stroke="#FFE4B5" stroke-width="30" opacity="0.06"/>
  <line x1="750" y1="0" x2="450" y2="200" stroke="#FFE4B5" stroke-width="20" opacity="0.05"/>
  <line x1="650" y1="0" x2="350" y2="200" stroke="#FFE4B5" stroke-width="25" opacity="0.04"/>
</svg>`;
}

// Night sky with stars - for evening devotional
function nightSkySVG() {
  return `<svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#0A0A2E"/>
      <stop offset="40%" style="stop-color:#1A1A4E"/>
      <stop offset="100%" style="stop-color:#2A2A5E"/>
    </linearGradient>
    <radialGradient id="moonGlow" cx="70%" cy="25%">
      <stop offset="0%" style="stop-color:#E8E8FF;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#0A0A2E;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <rect width="800" height="400" fill="url(#nightSky)"/>
  <rect width="800" height="400" fill="url(#moonGlow)"/>

  <!-- Moon -->
  <circle cx="560" cy="100" r="35" fill="#F0E8D0"/>
  <circle cx="575" cy="90" r="30" fill="url(#nightSky)" opacity="0.5"/>

  <!-- Stars -->
  <circle cx="100" cy="50" r="2" fill="#FFF" opacity="0.9"/>
  <circle cx="200" cy="80" r="1.5" fill="#FFF" opacity="0.7"/>
  <circle cx="300" cy="30" r="2.5" fill="#FFE4B5" opacity="0.8"/>
  <circle cx="450" cy="60" r="1.5" fill="#FFF" opacity="0.6"/>
  <circle cx="650" cy="180" r="2" fill="#FFF" opacity="0.8"/>
  <circle cx="700" cy="50" r="1.5" fill="#FFF" opacity="0.7"/>
  <circle cx="150" cy="150" r="1" fill="#FFF" opacity="0.5"/>
  <circle cx="350" cy="120" r="1.5" fill="#FFE4B5" opacity="0.6"/>
  <circle cx="500" cy="140" r="2" fill="#FFF" opacity="0.7"/>
  <circle cx="250" cy="170" r="1" fill="#FFF" opacity="0.4"/>
  <circle cx="50" cy="120" r="1.5" fill="#FFF" opacity="0.6"/>
  <circle cx="750" cy="130" r="2" fill="#FFE4B5" opacity="0.7"/>
  <circle cx="420" cy="200" r="1" fill="#FFF" opacity="0.5"/>
  <circle cx="680" cy="230" r="1.5" fill="#FFF" opacity="0.4"/>
  <circle cx="80" cy="210" r="1" fill="#FFE4B5" opacity="0.5"/>

  <!-- Twinkle stars (cross shape) -->
  <g transform="translate(300,30)" opacity="0.8">
    <line x1="-5" y1="0" x2="5" y2="0" stroke="#FFE4B5" stroke-width="1"/>
    <line x1="0" y1="-5" x2="0" y2="5" stroke="#FFE4B5" stroke-width="1"/>
  </g>
  <g transform="translate(650,180)" opacity="0.7">
    <line x1="-4" y1="0" x2="4" y2="0" stroke="#FFF" stroke-width="0.8"/>
    <line x1="0" y1="-4" x2="0" y2="4" stroke="#FFF" stroke-width="0.8"/>
  </g>

  <!-- Mountains/cityscape silhouette -->
  <path d="M0,350 L50,310 L100,330 L150,300 L200,340 L250,290 L300,320 L350,280 L400,310 L450,270 L500,300 L550,285 L600,315 L650,295 L700,320 L750,305 L800,330 L800,400 L0,400 Z"
        fill="#0F0F3E"/>

  <!-- Small cross silhouette on hilltop -->
  <rect x="347" y="260" width="6" height="25" fill="#0F0F3E"/>
  <rect x="340" y="268" width="20" height="6" fill="#0F0F3E"/>
</svg>`;
}

// Dove and olive branch - peace and Holy Spirit
function doveSVG() {
  return `<svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="holyLight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#F5E6B8"/>
      <stop offset="40%" style="stop-color:#FFF8F0"/>
      <stop offset="100%" style="stop-color:#E8D5B7"/>
    </linearGradient>
    <radialGradient id="centerLight" cx="50%" cy="45%">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.6"/>
      <stop offset="100%" style="stop-color:#FFF8F0;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <rect width="800" height="400" fill="url(#holyLight)"/>
  <rect width="800" height="400" fill="url(#centerLight)"/>

  <!-- Light rays from center -->
  <g opacity="0.12">
    <line x1="400" y1="150" x2="200" y2="0" stroke="#D4A843" stroke-width="40"/>
    <line x1="400" y1="150" x2="600" y2="0" stroke="#D4A843" stroke-width="40"/>
    <line x1="400" y1="150" x2="100" y2="100" stroke="#D4A843" stroke-width="30"/>
    <line x1="400" y1="150" x2="700" y2="100" stroke="#D4A843" stroke-width="30"/>
    <line x1="400" y1="150" x2="400" y2="0" stroke="#D4A843" stroke-width="35"/>
  </g>

  <!-- Dove body -->
  <g transform="translate(400,180) scale(1.3)">
    <!-- Body -->
    <ellipse cx="0" cy="0" rx="40" ry="25" fill="white" opacity="0.95"/>

    <!-- Head -->
    <circle cx="35" cy="-15" r="15" fill="white" opacity="0.95"/>

    <!-- Eye -->
    <circle cx="40" cy="-17" r="2.5" fill="#1B3A4B"/>

    <!-- Beak -->
    <path d="M50,-15 L60,-12 L50,-10" fill="#D4A843"/>

    <!-- Left wing (spread) -->
    <path d="M-10,-10 Q-60,-70 -100,-80 Q-80,-50 -60,-40 Q-40,-30 -10,-10"
          fill="white" opacity="0.9"/>
    <path d="M-10,-5 Q-70,-60 -110,-65 Q-90,-40 -65,-30 Q-40,-20 -10,-5"
          fill="#F0E8E0" opacity="0.7"/>

    <!-- Right wing (spread) -->
    <path d="M10,-10 Q60,-70 100,-80 Q80,-50 60,-40 Q40,-30 10,-10"
          fill="white" opacity="0.9"/>
    <path d="M10,-5 Q70,-60 110,-65 Q90,-40 65,-30 Q40,-20 10,-5"
          fill="#F0E8E0" opacity="0.7"/>

    <!-- Tail -->
    <path d="M-30,10 Q-50,20 -60,35 Q-40,25 -30,10" fill="white" opacity="0.85"/>
    <path d="M-35,12 Q-55,25 -65,40 Q-45,28 -35,12" fill="#F0E8E0" opacity="0.6"/>

    <!-- Olive branch in beak -->
    <path d="M58,-11 Q70,-5 85,5" stroke="#6B8E3A" stroke-width="2" fill="none"/>
    <ellipse cx="72" cy="-6" rx="6" ry="3.5" fill="#7BA23F" transform="rotate(-20,72,-6)"/>
    <ellipse cx="80" cy="-1" rx="6" ry="3.5" fill="#6B8E3A" transform="rotate(-10,80,-1)"/>
    <ellipse cx="86" cy="5" rx="5" ry="3" fill="#7BA23F" transform="rotate(5,86,5)"/>
  </g>

  <!-- Subtle golden particles -->
  <circle cx="300" cy="120" r="2" fill="#D4A843" opacity="0.3"/>
  <circle cx="500" cy="100" r="1.5" fill="#D4A843" opacity="0.25"/>
  <circle cx="350" cy="250" r="2" fill="#D4A843" opacity="0.2"/>
  <circle cx="450" cy="270" r="1.5" fill="#D4A843" opacity="0.25"/>
  <circle cx="280" cy="200" r="1" fill="#D4A843" opacity="0.2"/>
  <circle cx="520" cy="220" r="1.5" fill="#D4A843" opacity="0.3"/>
</svg>`;
}

// Family reading Bible together - silhouette style
function familySVG() {
  return `<svg width="800" height="400" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="warmSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" style="stop-color:#F5DEB3"/>
      <stop offset="50%" style="stop-color:#F0C27F"/>
      <stop offset="100%" style="stop-color:#E8956F"/>
    </linearGradient>
    <radialGradient id="warmGlow" cx="50%" cy="60%">
      <stop offset="0%" style="stop-color:#FFE4B5;stop-opacity:0.6"/>
      <stop offset="100%" style="stop-color:#F0C27F;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <rect width="800" height="400" fill="url(#warmSky)"/>
  <rect width="800" height="400" fill="url(#warmGlow)"/>

  <!-- Warm light from above -->
  <ellipse cx="400" cy="0" rx="300" ry="150" fill="#FFE4B5" opacity="0.15"/>

  <!-- Ground -->
  <path d="M0,350 Q400,330 800,350 L800,400 L0,400 Z" fill="#C4A96A" opacity="0.3"/>

  <!-- Family silhouettes -->
  <g fill="#1B3A4B" opacity="0.85">
    <!-- Father (left) -->
    <circle cx="310" cy="200" r="22"/>
    <path d="M290,225 Q290,260 285,310 Q310,320 335,310 Q330,260 330,225 Z"/>
    <!-- Arm reaching to book -->
    <path d="M330,240 Q355,250 370,265" stroke="#1B3A4B" stroke-width="12" fill="none" stroke-linecap="round"/>

    <!-- Mother (right) -->
    <circle cx="490" cy="195" r="20"/>
    <!-- Hair -->
    <path d="M470,195 Q470,170 490,165 Q510,170 510,195" fill="#1B3A4B"/>
    <path d="M508,185 Q515,200 510,220" fill="#1B3A4B"/>
    <path d="M472,225 Q470,260 468,310 Q490,320 512,310 Q510,260 508,225 Z"/>
    <!-- Arm reaching to book -->
    <path d="M472,240 Q448,250 432,265" stroke="#1B3A4B" stroke-width="11" fill="none" stroke-linecap="round"/>

    <!-- Child (center, smaller) -->
    <circle cx="400" cy="225" r="16"/>
    <path d="M386,243 Q385,275 383,310 Q400,318 417,310 Q415,275 414,243 Z"/>

    <!-- Open book between them -->
    <path d="M370,270 L400,260 L430,270 L430,300 L400,310 L370,300 Z" fill="#F5E6B8" opacity="0.9"/>
    <line x1="400" y1="260" x2="400" y2="310" stroke="#D4A843" stroke-width="2"/>
    <!-- Page lines -->
    <line x1="376" y1="278" x2="396" y2="272" stroke="#D4A843" stroke-width="1" opacity="0.4"/>
    <line x1="376" y1="288" x2="396" y2="282" stroke="#D4A843" stroke-width="1" opacity="0.4"/>
    <line x1="404" y1="272" x2="424" y2="278" stroke="#D4A843" stroke-width="1" opacity="0.4"/>
    <line x1="404" y1="282" x2="424" y2="288" stroke="#D4A843" stroke-width="1" opacity="0.4"/>
  </g>

  <!-- Light emanating from the book -->
  <g opacity="0.15">
    <line x1="400" y1="270" x2="400" y2="150" stroke="#FFE4B5" stroke-width="60"/>
    <line x1="400" y1="270" x2="300" y2="180" stroke="#FFE4B5" stroke-width="30"/>
    <line x1="400" y1="270" x2="500" y2="180" stroke="#FFE4B5" stroke-width="30"/>
  </g>
</svg>`;
}

// Beautiful splash screen
function splashSVG() {
  return `<svg width="1242" height="2688" viewBox="0 0 1242 2688" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="splashBg" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0%" style="stop-color:#0F2634"/>
      <stop offset="50%" style="stop-color:#1B3A4B"/>
      <stop offset="100%" style="stop-color:#0F2634"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" style="stop-color:#F0D78C"/>
      <stop offset="50%" style="stop-color:#D4A843"/>
      <stop offset="100%" style="stop-color:#B8922F"/>
    </linearGradient>
    <radialGradient id="centerGlow" cx="50%" cy="42%">
      <stop offset="0%" style="stop-color:#D4A843;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#1B3A4B;stop-opacity:0"/>
    </radialGradient>
  </defs>

  <rect width="1242" height="2688" fill="url(#splashBg)"/>
  <rect width="1242" height="2688" fill="url(#centerGlow)"/>

  <!-- Decorative circle -->
  <circle cx="621" cy="1100" r="280" fill="none" stroke="#D4A843" stroke-width="1.5" opacity="0.15"/>
  <circle cx="621" cy="1100" r="250" fill="none" stroke="#D4A843" stroke-width="1" opacity="0.1"/>
  <circle cx="621" cy="1100" r="320" fill="none" stroke="#D4A843" stroke-width="0.8" opacity="0.08"/>

  <!-- Cross -->
  <rect x="595" y="900" width="52" height="280" rx="8" fill="url(#goldGrad)"/>
  <rect x="530" y="960" width="182" height="52" rx="8" fill="url(#goldGrad)"/>
  <!-- Cross highlights -->
  <rect x="601" y="906" width="12" height="268" rx="5" fill="#F5E6B8" opacity="0.35"/>
  <rect x="536" y="966" width="170" height="12" rx="5" fill="#F5E6B8" opacity="0.35"/>

  <!-- Light rays -->
  <line x1="621" y1="880" x2="621" y2="820" stroke="#D4A843" stroke-width="3" opacity="0.4"/>
  <line x1="590" y1="890" x2="560" y2="840" stroke="#D4A843" stroke-width="2" opacity="0.25"/>
  <line x1="652" y1="890" x2="682" y2="840" stroke="#D4A843" stroke-width="2" opacity="0.25"/>

  <!-- Open book below -->
  <g transform="translate(621,1280)">
    <path d="M-15,10 C-15,10 -25,-55 -140,-70 C-140,-70 -140,-70 -140,10 C-140,10 -25,28 -15,80 Z"
          fill="#F5E6B8" opacity="0.85"/>
    <path d="M15,10 C15,10 25,-55 140,-70 C140,-70 140,-70 140,10 C140,10 25,28 15,80 Z"
          fill="#EDD9A3" opacity="0.85"/>
    <path d="M-15,10 L0,-5 L15,10 L0,85 Z" fill="#D4A843"/>
    <line x1="-115" y1="-35" x2="-30" y2="-20" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="-120" y1="-12" x2="-30" y2="3" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="-120" y1="10" x2="-30" y2="25" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="115" y1="-35" x2="30" y2="-20" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="120" y1="-12" x2="30" y2="3" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
    <line x1="120" y1="10" x2="30" y2="25" stroke="#C9983A" stroke-width="2" opacity="0.3"/>
  </g>

  <!-- App name -->
  <text x="621" y="1500" text-anchor="middle" fill="#F5E6B8" font-size="60" font-weight="800" font-family="Arial,sans-serif" letter-spacing="3">BÍBLIA</text>
  <text x="621" y="1570" text-anchor="middle" fill="#D4A843" font-size="42" font-weight="300" font-family="Arial,sans-serif" letter-spacing="8">PALAVRA VIVA</text>

  <!-- Decorative dots -->
  <circle cx="621" cy="1630" r="4" fill="#D4A843" opacity="0.5"/>
  <circle cx="600" cy="1640" r="2.5" fill="#D4A843" opacity="0.3"/>
  <circle cx="642" cy="1640" r="2.5" fill="#D4A843" opacity="0.3"/>

  <!-- Small particles -->
  <circle cx="400" cy="950" r="2" fill="#D4A843" opacity="0.2"/>
  <circle cx="842" cy="1050" r="2" fill="#D4A843" opacity="0.2"/>
  <circle cx="350" cy="1200" r="1.5" fill="#D4A843" opacity="0.15"/>
  <circle cx="892" cy="1300" r="1.5" fill="#D4A843" opacity="0.15"/>
</svg>`;
}

async function generate() {
  console.log('Generating sunrise banner...');
  await sharp(Buffer.from(sunriseSVG()))
    .resize(800, 400)
    .png()
    .toFile(path.join(ASSETS_DIR, 'banner-sunrise.png'));

  console.log('Generating olive landscape...');
  await sharp(Buffer.from(oliveLandscapeSVG()))
    .resize(800, 400)
    .png()
    .toFile(path.join(ASSETS_DIR, 'banner-olive.png'));

  console.log('Generating night sky...');
  await sharp(Buffer.from(nightSkySVG()))
    .resize(800, 400)
    .png()
    .toFile(path.join(ASSETS_DIR, 'banner-night.png'));

  console.log('Generating dove...');
  await sharp(Buffer.from(doveSVG()))
    .resize(800, 400)
    .png()
    .toFile(path.join(ASSETS_DIR, 'banner-dove.png'));

  console.log('Generating family reading...');
  await sharp(Buffer.from(familySVG()))
    .resize(800, 400)
    .png()
    .toFile(path.join(ASSETS_DIR, 'banner-family.png'));

  console.log('Generating splash screen...');
  await sharp(Buffer.from(splashSVG()))
    .resize(1242, 2688)
    .png()
    .toFile(path.join(ASSETS_DIR, 'splash-icon.png'));

  console.log('All images generated!');
}

generate().catch(console.error);
