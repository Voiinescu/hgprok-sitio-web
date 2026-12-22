/* Los clientes del mostrador. Los iris (.ojos) siguen lo que mueves; .boca y .ceja cambian con la cara; .parpado parpadea. */
document.documentElement.classList.add('js');
(() => {
  /* Un par de ojos: blanco recortado por el párpado, iris con brillo, pestaña y pliegue */
  const ojos = (id, o) => {
    const { y = 206, iris = '#5A3418', piel, sombra, linea = '#2A1A14', alto = 1, pestana = 0 } = o;
    const almendra = x => `M${x - 19} ${y + 2}C${x - 12} ${y - 11 * alto} ${x + 10} ${y - 13 * alto} ${x + 19} ${y + 1}C${x + 11} ${y + 11 * alto} ${x - 11} ${y + 12 * alto} ${x - 19} ${y + 2}z`;
    const arriba = x => `M${x - 20} ${y + 3}C${x - 12} ${y - 12 * alto} ${x + 10} ${y - 14 * alto} ${x + 20} ${y + 1}`;
    const uno = x => `<circle cx="${x}" cy="${y - 1}" r="10.500" fill="${iris}"/><circle cx="${x}" cy="${y - 1}" r="10.500" fill="none" stroke="#1B100B" stroke-opacity=".55" stroke-width="2"/><circle cx="${x}" cy="${y - 1}" r="5.200" fill="#120B08"/><circle cx="${x - 3.6}" cy="${y - 5}" r="3" fill="#fff"/><circle cx="${x + 3.6}" cy="${y + 3}" r="1.400" fill="#fff" opacity=".7"/>`;
    return `<clipPath id="${id}-ojo"><path d="${almendra(187)}${almendra(253)}"/></clipPath>
      <path d="${almendra(187)}${almendra(253)}" fill="#FFFDF8"/>
      <g clip-path="url(#${id}-ojo)"><g class="ojos">${uno(187)}${uno(253)}</g>
        <path d="M160 ${y - 20}h120v${14}C250 ${y - 7} 190 ${y - 7} 160 ${y - 5}z" fill="#3A2018" opacity=".16"/>
        <path class="parpado" d="M160 ${y - 20}h120v36h-120z" fill="${piel}"/></g>
      <path d="${arriba(187)}${arriba(253)}" fill="none" stroke="${linea}" stroke-width="4" stroke-linecap="round"/>
      <path d="M170 ${y - 11}C178 ${y - 18} 194 ${y - 19} 203 ${y - 11}M237 ${y - 12}C246 ${y - 19} 262 ${y - 18} 270 ${y - 10}" fill="none" stroke="${sombra}" stroke-width="2.500" stroke-linecap="round"/>
      <path d="M173 ${y + 10}C181 ${y + 15} 193 ${y + 15} 201 ${y + 9}M239 ${y + 9}C247 ${y + 15} 259 ${y + 15} 267 ${y + 10}" fill="none" stroke="${sombra}" stroke-width="2" stroke-linecap="round" opacity=".75"/>
      ${pestana ? `<path d="M168 ${y + 3}l-7-6M172 ${y - 4}l-6-7M272 ${y + 1}l7-6M268 ${y - 5}l6-7" stroke="${linea}" stroke-width="3" stroke-linecap="round"/>` : ''}`;
  };
  const CARA = 'M147 188C146 132 178 102 220 102C262 102 294 132 293 188C293 232 285 260 266 282C251 300 236 309 220 309C204 309 189 300 174 282C155 260 147 232 147 188z';
  const luz = (id, claro, medio, oscuro) => `<linearGradient id="${id}-piel" x1="0" y1="0" x2="1" y2=".35"><stop offset=".1" stop-color="${claro}"/><stop offset=".58" stop-color="${medio}"/><stop offset="1" stop-color="${oscuro}"/></linearGradient>
    <radialGradient id="${id}-rubor"><stop stop-color="#E0523F" stop-opacity=".34"/><stop offset="1" stop-color="#E0523F" stop-opacity="0"/></radialGradient>`;
  const rubor = (id, y = 246) => `<ellipse cx="170" cy="${y}" rx="25" ry="18" fill="url(#${id}-rubor)"/><ellipse cx="270" cy="${y}" rx="25" ry="18" fill="url(#${id}-rubor)"/>`;

  window.PERSONAS = [
    { nombre: 'Doña Marta', tono: 'clienta', svg: `
<svg viewBox="0 0 440 520">
  <defs>${luz('ma', '#EDBB94', '#DDA077', '#BE7C55')}
    <linearGradient id="ma-pelo" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#F3F4F6"/><stop offset=".55" stop-color="#CBD0D7"/><stop offset="1" stop-color="#969EA9"/></linearGradient>
    <linearGradient id="ma-saco" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#9A5A86"/><stop offset=".6" stop-color="#7E416B"/><stop offset="1" stop-color="#5E2C4E"/></linearGradient>
  </defs>
  <g><ellipse cx="222" cy="50" rx="45" ry="40" fill="url(#ma-pelo)"/><path d="M186 58c4-26 28-40 52-32M192 74c2-26 26-42 56-32M206 84c4-20 26-34 54-24M182 44c8-20 26-30 44-31" fill="none" stroke="#8E96A1" stroke-width="2.500" stroke-linecap="round" opacity=".8"/><path d="M186 82c20-12 52-12 72 0l-4 10c-18-8-46-8-64 0z" fill="#B4477B"/></g>
  <path d="M130 206c-10-74 28-126 90-126s100 52 90 126c-2 26-10 44-20 54H150c-10-10-18-28-20-54z" fill="url(#ma-pelo)"/>
  <path d="M184 282h72v62c0 34-72 34-72 0z" fill="#C98A61"/><path d="M184 296c18 22 54 22 72 0v18c-18 20-54 18-72-4z" fill="#8F5433" opacity=".5"/>
  <g transform="matrix(1 0 0 1.12 0 -62.4)">
  <path d="M16 520c0-104 40-142 122-160l46-18c14 22 58 22 72 0l46 18c82 18 122 56 122 160z" fill="url(#ma-saco)"/>
  <path d="M170 332h100l16 24-46 164h-40l-46-164z" fill="#FFF6E6"/><path d="M184 318h72v26c0 34-72 34-72 0z" fill="#B87850"/><path d="M252 356l34 0-46 164h-22c20-50 32-104 34-164z" fill="#E5D3B8" opacity=".8"/>
  <path d="M176 340c-12 4-24 12-30 22 16 16 40 24 60 26l14-16 14 16c20-2 44-10 60-26-6-10-18-18-30-22-14 28-74 28-88 0z" fill="#fff"/><path d="M150 364c16 12 36 18 54 20M290 364c-16 12-36 18-54 20" fill="none" stroke="#D9C6AA" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>
  <path d="M154 362c10 60 26 110 46 158M286 362c-10 60-26 110-46 158" fill="none" stroke="#4D2140" stroke-width="5" stroke-linecap="round"/>
  <path d="M90 392c-12 34-16 80-14 128M350 392c12 34 16 80 14 128" fill="none" stroke="#4D2140" stroke-width="4" stroke-linecap="round" opacity=".65"/>
  <path d="M112 392c-6 40-6 84-2 128M134 384c-2 46 6 96 18 136M328 392c6 40 6 84 2 128M306 384c2 46-6 96-18 136M52 432c-6 28-8 58-8 88M388 432c6 28 8 58 8 88" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="5" stroke-dasharray="9 7"/>
  <g fill="#F2D27A" stroke="#A8781F" stroke-width="2"><circle cx="182" cy="446" r="7"/><circle cx="196" cy="492" r="7"/></g>
  <path d="M168 352c14 44 90 44 104 0" fill="none" stroke="#A98F6B" stroke-opacity=".4" stroke-width="12"/><path d="M168 350c14 44 90 44 104 0" fill="none" stroke="#FFFDF7" stroke-width="11" stroke-dasharray=".1 12.500" stroke-linecap="round"/><path d="M167 348c14 44 90 44 104 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray=".1 12.500" stroke-linecap="round"/>
  </g>
  <path d="M148 200c-16-6-22 8-18 24 3 14 12 22 22 18zM292 200c16-6 22 8 18 24-3 14-12 22-22 18z" fill="#CB8D65"/>
  <path d="${CARA}" fill="url(#ma-piel)"/>
  <path d="M262 122c24 16 31 40 31 66 0 44-8 72-27 94-15 18-30 27-46 27 34-22 52-62 54-106 1-32-2-58-12-81z" fill="#A8633F" opacity=".22"/>
  ${rubor('ma', 250)}
  <path d="M188 146c18-6 46-6 64 0M194 158c16-4 38-4 52 0" fill="none" stroke="#B57148" stroke-width="2.500" stroke-linecap="round" opacity=".55"/>
  <path d="M157 214l-8-5M157 221l-9 1M283 214l8-5M283 221l9 1M172 230c8 6 20 6 28 1M240 231c8 5 20 5 28-1" fill="none" stroke="#A9643E" stroke-width="2.500" stroke-linecap="round" opacity=".6"/>
  <path d="M196 246c-10 8-16 18-17 28M244 246c10 8 16 18 17 28" fill="none" stroke="#A9643E" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="M224 196c4 18 10 32 14 42 2 9-8 13-18 13 6-14 6-34 4-55z" fill="#A9623D" opacity=".34"/><path d="M203 243c4 9 12 10 17 9 6 1 13 0 17-9" fill="none" stroke="#91502F" stroke-width="3.500" stroke-linecap="round"/><path d="M214 212c-1 10-2 18-3 24" stroke="#FFE3CB" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  ${ojos('ma', { iris: '#6B4423', piel: '#DDA077', sombra: '#A9643E', alto: .86 })}
  <path class="ceja ceja-i" d="M166 180c10-9 28-11 40-4" fill="none" stroke="#A7AEB8" stroke-width="6.500" stroke-linecap="round"/><path class="ceja ceja-d" d="M234 176c12-7 30-5 40 4" fill="none" stroke="#A7AEB8" stroke-width="6.500" stroke-linecap="round"/>
  <g class="boca seria"><path d="M194 274c10-4 18-5 26-2 8-3 16-2 26 2-8 9-18 11-26 11s-18-2-26-11z" fill="#B9505A"/><path d="M194 274c16 3 36 3 52 0" fill="none" stroke="#7A2A33" stroke-width="3" stroke-linecap="round"/></g>
  <g class="boca feliz"><path d="M186 268c20 5 48 5 68 0-4 21-18 29-34 29s-30-8-34-29z" fill="#7A2430"/><path d="M190 270c18 4 42 4 60 0l-4 9c-16 4-36 4-52 0z" fill="#fff"/><path d="M186 268c20 5 48 5 68 0" fill="none" stroke="#A8434D" stroke-width="4" stroke-linecap="round"/><path d="M204 291c10-5 22-5 32 0-9 6-23 6-32 0z" fill="#D9636C"/></g>
  <g class="boca duda"><path d="M196 281c10-9 22-7 28-5s14 1 20-5c1 8-4 14-14 15s-22-6-34-5z" fill="#B9505A"/><path d="M196 281c10-7 20-5 28-4s14 0 20-6" fill="none" stroke="#7A2A33" stroke-width="3" stroke-linecap="round"/></g>
  <path d="M142 214c-8-64 18-112 78-114 58 2 86 50 78 114-6-24-14-42-28-56-12-12-28-22-42-34-14 18-34 28-52 38-18 12-28 28-34 52z" fill="url(#ma-pelo)"/>
  <path d="M228 122c-18 22-44 26-64 44M226 114c-26 14-54 26-70 62M232 122c16 16 38 24 50 44M236 112c26 14 46 32 54 66M210 104c-26 6-50 24-60 54" fill="none" stroke="#8E96A1" stroke-width="2.500" stroke-linecap="round" opacity=".75"/>
  <path d="M196 106c-20 6-36 20-42 38" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <g fill="#DDF1F7" fill-opacity=".22" stroke="#8C2F4F" stroke-width="5.500"><path d="M158 206c0-20 12-27 30-27s28 8 28 26-12 31-29 31-29-12-29-30z"/><path d="M224 205c0-18 10-26 28-26s30 7 30 27-12 30-29 30-29-13-29-31z"/></g>
  <path d="M216 201c3-3 6-3 8 0M158 200l-14-3M282 200l14-3" fill="none" stroke="#8C2F4F" stroke-width="5" stroke-linecap="round"/><path d="M167 200c2-7 6-11 12-13M233 199c2-7 6-10 12-12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".85"/>
  <g><circle cx="139" cy="248" r="7" fill="#F0C75A"/><circle cx="139" cy="261" r="8" fill="#FFFDF7" stroke="#CDBB98" stroke-width="1.500"/><circle cx="301" cy="248" r="7" fill="#D9A93A"/><circle cx="301" cy="261" r="8" fill="#F3EBDB" stroke="#CDBB98" stroke-width="1.500"/></g>
</svg>` },

    { nombre: 'Don Jairo', tono: 'cliente', svg: `
<svg viewBox="0 0 440 520">
  <defs>${luz('ja', '#C98A5E', '#AE6E45', '#83492A')}
    <linearGradient id="ja-copa" x1="0" y1="0" x2="1" y2=".2"><stop stop-color="#6B5444"/><stop offset=".55" stop-color="#4B382C"/><stop offset="1" stop-color="#2F221A"/></linearGradient>
    <linearGradient id="ja-ruana" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#C9B79C"/><stop offset=".55" stop-color="#AC9778"/><stop offset="1" stop-color="#84704F"/></linearGradient>
    <clipPath id="ja-tela"><path d="M4 520c4-92 34-138 128-168l50-14 38 66 38-66 50 14c94 30 124 76 128 168z"/></clipPath>
  </defs>
  <path d="M146 140h148v66c0 12-4 22-8 30H154c-4-8-8-18-8-30z" fill="#4A4442"/>
  <path d="M182 282h76v66c0 36-76 36-76 0z" fill="#9A5E39"/><path d="M182 296c20 24 56 24 76 0v20c-20 22-56 18-76-4z" fill="#5C2F18" opacity=".5"/>
  <g transform="matrix(1 0 0 1.12 0 -62.4)">
  <path d="M166 344l54 68 54-68-18-16c-12 24-60 24-72 0z" fill="#EDF1F6"/><path d="M182 326l-24 20 40 54 22-26zM258 326l24 20-40 54-22-26z" fill="#fff"/><path d="M282 346l-40 54-22-26 10-8 38-28z" fill="#CBD5E1" opacity=".8"/><circle cx="220" cy="396" r="4" fill="#B9C3CF"/>
  <path d="M4 520c4-92 34-138 128-168l50-14 38 66 38-66 50 14c94 30 124 76 128 168z" fill="url(#ja-ruana)"/>
  <g clip-path="url(#ja-tela)">
    <path d="M-10 470C80 430 360 430 450 470v18C360 448 80 448-10 488z" fill="#5B4330"/><path d="M-10 496C80 456 360 456 450 496v8C360 464 80 464-10 504z" fill="#F0E6D2"/><path d="M-10 512C80 472 360 472 450 512v20H-10z" fill="#7B5C41"/>
    <path d="M182 338l38 66 38-66 16 5-54 92-54-92z" fill="#5B4330"/>
    <path d="M60 400c-16 36-24 78-26 120M112 376c-12 44-16 96-14 144M168 372c-6 50-4 100 4 148M328 376c12 44 16 96 14 144M380 400c16 36 24 78 26 120M272 372c6 50 4 100-4 148" fill="none" stroke="#5B4330" stroke-width="4" stroke-linecap="round" opacity=".3"/>
    <path d="M84 388c-16 40-24 88-24 132M140 370c-10 46-12 100-8 150M300 370c10 46 12 100 8 150M356 388c16 40 24 88 24 132" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 8" opacity=".35"/>
    <path d="M308 352c94 30 124 76 128 168h-90c10-60-4-122-38-168z" fill="#4A3622" opacity=".2"/>
  </g>
  </g>
  <path d="M150 196c-18-8-26 8-22 26 4 16 14 26 26 20zM290 196c18-8 26 8 22 26-4 16-14 26-26 20z" fill="#A5673F"/><path d="M136 208c8 0 12 8 10 20M304 208c-8 0-12 8-10 20" fill="none" stroke="#6E3C20" stroke-width="3" stroke-linecap="round"/>
  <path d="M147 188C146 132 178 102 220 102C262 102 294 132 293 188C294 228 290 256 274 280C258 300 238 311 220 311C202 311 182 300 166 280C150 256 146 228 147 188z" fill="url(#ja-piel)"/>
  <path d="M262 122c24 16 31 40 31 66 1 42-3 68-19 92-16 20-36 31-54 31 36-24 54-64 56-108 1-32-4-58-14-81z" fill="#5E2F17" opacity=".26"/>
  <path d="M152 236c4 40 32 74 68 74s64-34 68-74c-8 18-16 24-30 24-14-12-62-12-76 0-14 0-22-6-30-24z" fill="#5D4B43" opacity=".26"/>
  ${rubor('ja', 240)}
  <path d="M146 150h148c0 14 0 24-2 36-30-22-114-22-144 0-2-12-2-22-2-36z" fill="#3C1D0E" opacity=".34"/>
  <path d="M157 214l-9-6M157 221l-10 0M157 228l-8 5M283 214l9-6M283 221l10 0M283 228l8 5M172 230c8 6 20 6 28 1M240 231c8 5 20 5 28-1M190 244c-8 6-14 14-17 24M250 244c8 6 14 14 17 24" fill="none" stroke="#6E3A1D" stroke-width="3" stroke-linecap="round" opacity=".6"/>
  <path d="M225 194c4 18 14 32 18 42 2 11-10 15-22 15 6-14 8-34 4-57z" fill="#6B371B" opacity=".38"/><path d="M199 241c3 11 14 12 21 10 7 2 18 1 21-10" fill="none" stroke="#5C2D14" stroke-width="4" stroke-linecap="round"/><path d="M214 208c-1 11-3 20-5 27" stroke="#EDB48A" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  ${ojos('ja', { iris: '#3E2413', piel: '#A9693F', sombra: '#6E3A1D', alto: .82 })}
  <path class="ceja ceja-i" d="M162 182c12-11 32-12 45-3l-1 7c-14-6-30-5-42 2z" fill="#3B332F"/><path class="ceja ceja-d" d="M233 179c13-9 33-8 45 3l-2 6c-12-7-28-8-42-2z" fill="#3B332F"/>
  <g class="boca seria"><path d="M196 281c14 4 34 4 48 0-6 8-14 10-24 10s-18-2-24-10z" fill="#9A4A3C"/></g>
  <g class="boca feliz"><path d="M184 272c22 8 50 8 72 0-4 20-19 28-36 28s-32-8-36-28z" fill="#5E1A1C"/><path d="M190 275c18 6 42 6 60 0l-5 9c-15 4-35 4-50 0z" fill="#fff"/><path d="M204 295c10-5 22-5 32 0-9 5-23 5-32 0z" fill="#C5594F"/></g>
  <g class="boca duda"><path d="M198 288c10-8 20-7 26-5s14 0 20-6c1 9-5 14-14 15s-20-5-32-4z" fill="#9A4A3C"/></g>
  <path d="M220 256c-10-8-26-6-36 4-7 7-14 12-22 14 10 9 24 10 36 6 9-3 17-6 22-6s13 3 22 6c12 4 26 3 36-6-8-2-15-7-22-14-10-10-26-12-36-4z" fill="#453A35"/><path d="M212 262c-10-2-20 2-28 10M206 270c-8 0-16 4-24 7M228 262c10-2 20 2 28 10M234 270c8 0 16 4 24 7M218 262v8" fill="none" stroke="#A79A90" stroke-width="2.500" stroke-linecap="round" opacity=".8"/>
  <path d="M134 150C126 84 142 34 176 30c18-2 28 12 44 12s26-14 44-12c34 4 50 54 42 120-40-20-132-20-172 0z" fill="url(#ja-copa)"/>
  <path d="M220 42c-4 20-4 34 0 48M184 34c-10 14-12 30-8 48M256 34c10 14 12 30 8 48" fill="none" stroke="#231811" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M160 48c-10 16-14 34-14 54" fill="none" stroke="#A58A74" stroke-width="6" stroke-linecap="round" opacity=".6"/>
  <path d="M131 122c44-20 134-20 178 0l-2 30c-44-20-130-20-174 0z" fill="#1E1612"/><path d="M292 118l18-14 4 22-6 16z" fill="#B8402F"/><path d="M300 112l16-22 2 28z" fill="#E0A83B"/>
  <path d="M42 152c10-14 48-6 92-14 52-10 120-10 172 0 44 8 82 0 92 14 6 12-10 24-34 26-44-16-88-22-144-22s-100 6-144 22c-24-2-40-14-34-26z" fill="url(#ja-copa)"/><path d="M50 156c30 8 62-2 98-8 46-7 98-7 144 0 36 6 68 16 98 8" fill="none" stroke="#8C715C" stroke-width="4" stroke-linecap="round" opacity=".7"/>
</svg>` },

    { nombre: 'Yuli', tono: 'clienta', svg: `
<svg viewBox="0 0 440 520">
  <defs>${luz('yu', '#F6CBA6', '#EBB288', '#CC8A60')}
    <linearGradient id="yu-pelo" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="#5A3626"/><stop offset=".5" stop-color="#3A2018"/><stop offset="1" stop-color="#22110C"/></linearGradient>
    <linearGradient id="yu-jean" x1="0" y1="0" x2="1" y2=".3"><stop stop-color="#6D9BD1"/><stop offset=".55" stop-color="#4A78B0"/><stop offset="1" stop-color="#305684"/></linearGradient>
  </defs>
  <path d="M124 196c-4-80 36-124 98-124s102 44 98 124c-2 40 12 62 22 96 10 36 2 78-20 104H112c-24-26-30-68-18-104 12-34 32-56 30-96z" fill="url(#yu-pelo)"/>
  <path d="M112 300c-12 32-8 62 4 86M134 280c-14 36-12 76 0 108M326 300c12 32 8 62-4 86M306 280c14 36 12 76 0 108" fill="none" stroke="#8A5A3F" stroke-width="4" stroke-linecap="round" opacity=".45"/>
  <path d="M188 280h64v64c0 34-64 34-64 0z" fill="#D9996F"/><path d="M188 294c16 22 48 22 64 0v20c-16 18-48 16-64-4z" fill="#9C5A35" opacity=".45"/>
  <g transform="matrix(1 0 0 1.12 0 -62.4)">
  <path d="M20 520c0-100 40-138 118-156l50-18c14 20 50 20 64 0l50 18c78 18 118 56 118 156z" fill="#FDFBF6"/>
  <g fill="none" stroke="#D8412F" stroke-width="9"><path d="M150 408c44 14 96 14 140 0M146 440c46 14 102 14 148 0M144 472c48 14 104 14 152 0M144 504c48 14 104 14 152 0"/></g>
  <path d="M20 520c0-100 40-138 118-156l36-13c-4 60 0 114 16 169zM420 520c0-100-40-138-118-156l-36-13c4 60 0 114-16 169z" fill="url(#yu-jean)"/>
  <path d="M174 351l-34 13-22 44 40 14 10 40c-2-38 0-76 6-111zM266 351l34 13 22 44-40 14-10 40c2-38 0-76-6-111z" fill="#7FAADB"/><path d="M300 364l22 44-40 14-10 40c2-38 0-76-6-111z" fill="#456F9F"/>
  <g fill="none" stroke="#F2C879" stroke-width="2.500" stroke-dasharray="7 5" stroke-linecap="round"><path d="M136 372l-14 34 38 13M304 372l14 34-38 13M176 464c2 20 6 38 11 56M264 464c-2 20-6 38-11 56M62 440h66v44l-33 14-33-14zM312 440h66v44l-33 14-33-14z"/></g>
  <path d="M70 404c-16 34-22 76-22 116M370 404c16 34 22 76 22 116" fill="none" stroke="#24456C" stroke-width="4" stroke-linecap="round" opacity=".55"/><circle cx="95" cy="454" r="5" fill="#E3B45C"/><circle cx="345" cy="454" r="5" fill="#C99537"/>
  <path d="M166 340c-14 30-10 62 14 76M274 340c14 30 10 62-14 76" fill="none" stroke="#B02A1D" stroke-width="13" stroke-linecap="round"/><path d="M162 344c-10 24-8 48 6 62" fill="none" stroke="#F0705F" stroke-width="4" stroke-linecap="round"/><g><rect x="160" y="394" width="38" height="50" rx="17" fill="#D8412F" transform="rotate(-14 179 419)"/><rect x="242" y="394" width="38" height="50" rx="17" fill="#B02A1D" transform="rotate(14 261 419)"/><rect x="169" y="402" width="18" height="33" rx="9" fill="#2A2F35" transform="rotate(-14 179 419)"/><rect x="253" y="402" width="18" height="33" rx="9" fill="#1B1F24" transform="rotate(14 261 419)"/></g>
  </g>
  <path d="M148 200c-14-6-20 8-16 22 3 13 11 20 20 17zM292 200c14-6 20 8 16 22-3 13-11 20-20 17z" fill="#DDA077"/>
  <path d="M149 188C148 132 180 104 220 104C260 104 292 132 291 188C291 230 281 258 262 280C248 298 234 307 220 307C206 307 192 298 178 280C159 258 149 230 149 188z" fill="url(#yu-piel)"/>
  <path d="M262 124c22 16 29 38 29 64 0 42-10 70-29 92-14 18-28 27-42 27 32-22 50-62 52-104 1-32-1-56-10-79z" fill="#B96C42" opacity=".2"/>
  ${rubor('yu', 244)}
  <path d="M224 200c3 16 8 28 11 36 2 8-6 12-15 12 5-12 6-30 4-48z" fill="#B96C42" opacity=".3"/><path d="M206 240c3 8 10 9 14 8 5 1 11 0 14-8" fill="none" stroke="#A35B35" stroke-width="3.200" stroke-linecap="round"/><path d="M215 212c0 9-1 16-2 22" stroke="#FFEBDA" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <g fill="#B96C42" opacity=".45"><circle cx="176" cy="234" r="1.800"/><circle cx="184" cy="239" r="1.800"/><circle cx="192" cy="233" r="1.800"/><circle cx="248" cy="233" r="1.800"/><circle cx="256" cy="239" r="1.800"/><circle cx="264" cy="234" r="1.800"/></g>
  ${ojos('yu', { iris: '#6A3D1C', piel: '#EBB288', sombra: '#BC7850', alto: 1.08, pestana: 1 })}
  <path class="ceja ceja-i" d="M164 182c12-11 30-13 42-6l-1 6c-13-4-28-3-41 0z" fill="#3A2018"/><path class="ceja ceja-d" d="M234 176c12-7 30-5 42 6-13-3-28-4-41 0z" fill="#3A2018"/>
  <g class="boca seria"><path d="M196 271c9-5 17-7 24-3 7-4 15-2 24 3-7 11-15 14-24 14s-17-3-24-14z" fill="#CF5660"/><path d="M196 271c15 4 33 4 48 0" fill="none" stroke="#8B2C38" stroke-width="2.800" stroke-linecap="round"/><path d="M212 279c5 2 11 2 16 0" stroke="#F09AA0" stroke-width="3" stroke-linecap="round" fill="none"/></g>
  <g class="boca feliz"><path d="M186 264c20 6 48 6 68 0-4 23-18 31-34 31s-30-8-34-31z" fill="#7A2430"/><path d="M190 266c18 5 42 5 60 0l-5 11c-15 4-35 4-50 0z" fill="#fff"/><path d="M186 264c20 6 48 6 68 0" fill="none" stroke="#CF5660" stroke-width="4.500" stroke-linecap="round"/><path d="M203 289c10-6 24-6 34 0-9 7-25 7-34 0z" fill="#E2747B"/></g>
  <g class="boca duda"><path d="M198 279c9-9 20-8 26-6s13 1 19-5c1 9-4 15-13 16s-20-6-32-5z" fill="#CF5660"/><path d="M198 279c9-7 19-6 26-5s13 0 19-6" fill="none" stroke="#8B2C38" stroke-width="2.800" stroke-linecap="round"/></g>
  <path d="M140 226c-14-72 12-138 82-140 68 0 96 60 80 142-4-34-12-58-30-78-10-10-18-20-24-32-22 26-56 32-76 50-18 16-26 32-32 58z" fill="url(#yu-pelo)"/>
  <path d="M246 116c-22 24-56 30-76 48-14 13-22 26-26 42M240 104c-34 14-74 24-92 74M252 116c8 18 24 32 32 50 6 14 10 26 12 40M256 104c22 16 36 40 40 72M214 90c-34 6-60 26-68 60" fill="none" stroke="#8A5A3F" stroke-width="3" stroke-linecap="round" opacity=".55"/><path d="M194 96c-20 8-34 22-40 42" fill="none" stroke="#B98765" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  <path d="M136 206c-8 44-30 62-34 104 14-26 34-40 44-72zM304 206c8 44 30 62 34 104-14-26-34-40-44-72z" fill="url(#yu-pelo)"/>
  <g fill="none" stroke="#E3B045" stroke-width="4.500"><circle cx="142" cy="256" r="12"/><circle cx="298" cy="256" r="12"/></g>
</svg>` },
  ];
})();
