import { useState, useEffect, useRef, useMemo } from 'react'
import mascot from './image.png'
import backstory1 from './image copy.png'
import backstory2 from './image copy 2.png'
import './App.css'

const CONTRACT_ADDRESS = '3nCyvzcBDLDu8AKmEthpXNJzAebmZ4qGX6XGTyE5pump'

const marqueeItems = [
  '$NCHUD TO THE MOON',
  'SOCIALLY UNACCEPTABLE',
  'BUILT DIFFERENT',
  'NO ROADMAP NEEDED',
  'ZERO UTILITY MAX VIBES',
  'CHUDMAXXING',
  'DEGEN SZN',
  'PUMP IT',
]

/* ====== SHARED GRADIENT DEFS — metallic gun shading ====== */
const GunDefs = () => (
  <defs>
    <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#d4d4d4" />
      <stop offset="30%" stopColor="#a0a0a0" />
      <stop offset="60%" stopColor="#6a6a6a" />
      <stop offset="100%" stopColor="#3a3a3a" />
    </linearGradient>
    <linearGradient id="darkSteel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#8a8a8a" />
      <stop offset="40%" stopColor="#4a4a4a" />
      <stop offset="100%" stopColor="#1a1a1a" />
    </linearGradient>
    <linearGradient id="barrel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#999" />
      <stop offset="50%" stopColor="#555" />
      <stop offset="100%" stopColor="#333" />
    </linearGradient>
    <linearGradient id="grip" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#2a2a2a" />
      <stop offset="50%" stopColor="#444" />
      <stop offset="100%" stopColor="#222" />
    </linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#8B6914" />
      <stop offset="30%" stopColor="#6B4F12" />
      <stop offset="70%" stopColor="#5A3E10" />
      <stop offset="100%" stopColor="#3D2B0A" />
    </linearGradient>
    <linearGradient id="mag" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#777" />
      <stop offset="50%" stopColor="#444" />
      <stop offset="100%" stopColor="#222" />
    </linearGradient>
    <linearGradient id="highlight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#fff" stopOpacity="0.25" />
      <stop offset="100%" stopColor="#fff" stopOpacity="0" />
    </linearGradient>
  </defs>
)

/* ====== SVG ICONS — realistic shaded weapons ====== */

const GlockSVG = () => (
  <svg viewBox="0 0 520 400" className="floating-icon-svg">
    <GunDefs />
    {/* Slide */}
    <path d="M95 105 C95 95, 100 88, 110 88 L450 88 C455 88, 460 90, 462 94 L480 108 C482 110, 484 114, 484 118 L484 145 C484 148, 482 150, 480 152 L110 152 C102 152, 95 148, 95 140 Z" fill="url(#darkSteel)" />
    {/* Slide top highlight */}
    <path d="M110 88 L450 88 C455 88, 460 90, 462 94 L480 108 L480 98 L110 98 Z" fill="url(#highlight)" />
    {/* Barrel */}
    <path d="M484 100 L510 100 C514 100, 516 103, 516 106 L516 130 C516 134, 514 136, 510 136 L484 136 Z" fill="url(#barrel)" />
    <ellipse cx="516" cy="118" rx="4" ry="10" fill="#111" opacity="0.6" />
    {/* Ejection port */}
    <rect x="310" y="92" width="55" height="18" rx="2" fill="#111" opacity="0.3" />
    {/* Rear sight */}
    <path d="M125 88 L125 70 L133 68 L133 78 L147 78 L147 68 L155 70 L155 88" fill="#1a1a1a" />
    {/* Front sight */}
    <path d="M460 88 L460 72 C460 70, 462 68, 465 68 L468 68 C470 68, 472 70, 472 72 L472 88" fill="#1a1a1a" />
    {/* Serrations rear */}
    <g opacity="0.25">{[0,1,2,3,4,5,6,7].map(i => <rect key={`sr${i}`} x={112+i*7} y="94" width="3" height="52" rx="1" fill="#111" />)}</g>
    {/* Serrations front */}
    <g opacity="0.25">{[0,1,2,3,4].map(i => <rect key={`sf${i}`} x={420+i*7} y="94" width="3" height="52" rx="1" fill="#111" />)}</g>
    {/* Frame */}
    <path d="M110 152 L440 152 L440 175 L340 175 L340 162 L110 162 Z" fill="url(#darkSteel)" />
    {/* Picatinny rail */}
    <g opacity="0.5">{[0,1,2,3].map(i => <rect key={`r${i}`} x={260+i*18} y="162" width="10" height="6" rx="1" fill="#555" />)}</g>
    {/* Trigger guard */}
    <path d="M240 175 L240 222 C240 234, 250 242, 262 242 L318 242 C330 242, 340 234, 340 222 L340 175" fill="none" stroke="url(#darkSteel)" strokeWidth="9" strokeLinecap="round" />
    {/* Trigger */}
    <path d="M288 178 C286 178, 284 182, 283 186 L278 222 C278 228, 282 230, 288 230 L296 230 C302 230, 304 228, 304 222 L298 186 C297 182, 295 178, 292 178 Z" fill="#2a2a2a" />
    {/* Frame lower */}
    <path d="M110 162 L240 162 L240 175 L195 175 L195 182 L110 182 Z" fill="url(#darkSteel)" />
    {/* Beavertail */}
    <path d="M95 140 L95 152 L110 162 L110 152 Z" fill="#3a3a3a" />
    {/* Grip */}
    <path d="M110 182 L195 182 L195 175 L200 175 L210 342 C212 356, 206 364, 196 366 L120 370 C108 370, 100 360, 98 346 L110 182 Z" fill="url(#grip)" />
    {/* Grip stippling */}
    <g opacity="0.12">{[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i => <line key={`gt${i}`} x1="116" y1={200+i*11} x2="188" y2={200+i*11} stroke="#888" strokeWidth="2" strokeDasharray="3 3" />)}</g>
    {/* Finger grooves */}
    <g opacity="0.2">
      <path d="M196 212 C208 216, 208 232, 196 236" fill="none" stroke="#666" strokeWidth="3" />
      <path d="M198 246 C210 250, 210 266, 198 270" fill="none" stroke="#666" strokeWidth="3" />
      <path d="M200 280 C212 284, 212 300, 200 304" fill="none" stroke="#666" strokeWidth="3" />
    </g>
    {/* Mag baseplate */}
    <path d="M100 366 L196 366 L196 380 C196 384, 194 386, 190 386 L106 386 C102 386, 100 384, 100 380 Z" fill="#1a1a1a" />
    {/* Mag release / slide lock / takedown */}
    <circle cx="228" cy="172" r="6" fill="#555" opacity="0.35" />
    <path d="M215 148 L237 148 L242 152 L215 152 Z" fill="#666" opacity="0.35" />
    <rect x="200" y="155" width="10" height="13" rx="2" fill="#555" opacity="0.3" />
  </svg>
)

const AK47SVG = () => (
  <svg viewBox="0 0 900 320" className="floating-icon-svg">
    <GunDefs />
    {/* Stock */}
    <path d="M10 125 C5 125, 2 128, 2 133 L2 170 C2 176, 6 180, 12 180 L100 180 C106 180, 112 178, 116 174 L170 148 L170 125 L100 125 Z" fill="url(#wood)" />
    <path d="M12 180 L2 222 C0 230, 4 236, 12 238 L50 238 C58 236, 62 230, 60 222 L50 180 Z" fill="url(#wood)" opacity="0.9" />
    {/* Stock highlight */}
    <path d="M10 125 L100 125 L116 140 L10 140 Z" fill="url(#highlight)" opacity="0.3" />
    <circle cx="90" cy="152" r="4" fill="#3D2B0A" opacity="0.4" />
    {/* Receiver */}
    <path d="M170 100 C170 92, 175 88, 182 88 L600 88 C608 88, 612 92, 612 100 L612 145 C612 148, 610 152, 606 155 L182 155 C175 155, 170 150, 170 145 Z" fill="url(#darkSteel)" />
    {/* Receiver highlight */}
    <path d="M182 88 L600 88 C608 88, 612 92, 612 100 L612 95 L182 95 Z" fill="url(#highlight)" />
    {/* Rivets */}
    <g opacity="0.25">{[200,240,380,500,560].map(x => <circle key={`rv${x}`} cx={x} cy="120" r="3.5" fill="#888" />)}</g>
    {/* Dust cover */}
    <path d="M290 88 L580 88 L580 100 L290 100 Z" fill="#555" opacity="0.2" />
    <g opacity="0.1">{[0,1,2,3,4,5,6,7,8,9].map(i => <rect key={`dc${i}`} x={300+i*28} y="90" width="2" height="8" fill="#333" />)}</g>
    {/* Gas tube */}
    <path d="M612 92 L760 80 C764 79, 766 82, 766 86 L766 96 C766 100, 764 102, 760 102 L612 110 Z" fill="url(#steel)" opacity="0.7" />
    <rect x="755" y="76" width="16" height="34" rx="2" fill="url(#darkSteel)" opacity="0.6" />
    {/* Barrel */}
    <path d="M612 108 L810 98 C814 97, 816 100, 816 104 L816 114 C816 118, 814 120, 810 120 L612 130 Z" fill="url(#barrel)" />
    <path d="M612 108 L810 98 L810 103 L612 113 Z" fill="url(#highlight)" opacity="0.3" />
    <path d="M620 132 L800 122" fill="none" stroke="#555" strokeWidth="2" opacity="0.2" />
    {/* Front sight block */}
    <path d="M790 98 L790 58 C790 54, 793 52, 796 50 L800 50 C804 52, 806 54, 806 58 L806 98" fill="url(#darkSteel)" />
    <rect x="784" y="98" width="28" height="26" rx="3" fill="url(#darkSteel)" />
    <path d="M796 58 L798 46 L800 46 L802 58" fill="#aaa" opacity="0.5" />
    <path d="M786 124 L786 138 L794 138 L794 124" fill="#333" opacity="0.3" />
    {/* Muzzle brake */}
    <path d="M816 96 L846 88 C850 86, 852 90, 852 94 L852 120 C852 124, 850 126, 846 126 L816 122 Z" fill="url(#steel)" />
    <g opacity="0.3"><path d="M824 88 L824 97" stroke="#222" strokeWidth="3" /><path d="M832 88 L832 95" stroke="#222" strokeWidth="3" /><path d="M840 88 L840 93" stroke="#222" strokeWidth="3" /></g>
    {/* Rear sight */}
    <path d="M300 88 L300 66 L307 64 L307 74 L315 74 L315 64 L322 66 L322 88" fill="#1a1a1a" />
    <rect x="296" y="82" width="30" height="8" rx="2" fill="#444" opacity="0.5" />
    {/* Handguards (wood) */}
    <path d="M612 100 L755 90 C758 89, 760 92, 760 96 L760 102 C760 106, 758 108, 755 108 L612 116 Z" fill="url(#wood)" opacity="0.75" />
    <path d="M612 126 L755 116 C758 114, 760 118, 760 122 L760 132 C760 136, 758 138, 755 138 L612 148 Z" fill="url(#wood)" opacity="0.75" />
    <g opacity="0.15"><ellipse cx="660" cy="132" rx="8" ry="3" fill="#3D2B0A" /><ellipse cx="690" cy="130" rx="8" ry="3" fill="#3D2B0A" /><ellipse cx="720" cy="128" rx="8" ry="3" fill="#3D2B0A" /></g>
    {/* Banana mag */}
    <path d="M440 155 L470 155 L478 232 C480 250, 474 260, 464 264 L446 266 C436 262, 430 250, 432 232 L440 155 Z" fill="url(#mag)" />
    <g opacity="0.12">{[0,1,2,3,4,5,6].map(i => <path key={`mr${i}`} d={`M443 ${168+i*13} L468 ${168+i*13}`} stroke="#999" strokeWidth="2" />)}</g>
    <rect x="472" y="152" width="10" height="8" rx="2" fill="#555" opacity="0.35" />
    {/* Trigger guard */}
    <path d="M370 155 L370 188 C370 198, 378 206, 392 206 L424 206 C436 206, 440 198, 440 188 L440 155" fill="none" stroke="url(#darkSteel)" strokeWidth="7" strokeLinecap="round" />
    <path d="M402 160 C400 160, 398 164, 397 168 L394 196 C394 200, 396 202, 400 202 L408 202 C412 202, 414 200, 414 196 L410 168 C409 164, 407 160, 405 160 Z" fill="#2a2a2a" />
    {/* Pistol grip */}
    <path d="M260 155 L370 155 L370 162 L350 162 L336 264 C334 278, 326 284, 316 286 L276 286 C266 284, 260 276, 262 262 L282 162 L260 162 Z" fill="url(#grip)" />
    <g opacity="0.1">{[0,1,2,3,4,5,6,7,8].map(i => <line key={`gx${i}`} x1="274" y1={178+i*12} x2="336" y2={178+i*12} stroke="#888" strokeWidth="2" />)}</g>
    {/* Selector */}
    <path d="M230 108 L230 100 L258 90 L262 96 L238 108 Z" fill="#666" opacity="0.45" />
    <circle cx="165" cy="148" r="5" fill="none" stroke="#666" strokeWidth="2" opacity="0.25" />
  </svg>
)

const UziSVG = () => (
  <svg viewBox="0 0 520 420" className="floating-icon-svg">
    <GunDefs />
    {/* Receiver */}
    <path d="M60 95 C55 95, 52 100, 52 105 L52 150 C52 155, 55 158, 60 158 L65 158 L65 170 L400 170 L400 158 L405 158 C410 158, 413 155, 413 150 L413 105 C413 100, 410 95, 405 95 Z" fill="url(#darkSteel)" />
    <path d="M60 95 L405 95 L405 105 L60 105 Z" fill="url(#highlight)" opacity="0.3" />
    {/* Top cover */}
    <path d="M80 95 L385 95 L385 106 L80 106 Z" fill="#555" opacity="0.15" />
    {/* Barrel jacket */}
    <path d="M413 102 L496 102 C500 102, 502 106, 502 110 L502 130 C502 134, 500 138, 496 138 L413 138 Z" fill="url(#steel)" />
    <g opacity="0.25">{[0,1,2,3,4,5].map(i => <ellipse key={`bp${i}`} cx={425+i*12} cy="120" rx="3" ry="6" fill="#222" />)}</g>
    <path d="M496 108 L518 108 L518 132 L496 132 Z" fill="url(#barrel)" />
    <ellipse cx="518" cy="120" rx="3" ry="8" fill="#111" opacity="0.5" />
    {/* Front sight — hooded */}
    <path d="M395 95 L395 76 C395 72, 398 70, 402 70 L408 70 C412 70, 415 72, 415 76 L415 95" fill="url(#darkSteel)" />
    <rect x="404" y="74" width="2" height="6" fill="#ccc" opacity="0.5" />
    {/* Rear sight */}
    <path d="M90 95 L90 78 L96 76 L96 86 L110 86 L110 76 L116 78 L116 95" fill="#1a1a1a" />
    {/* Cocking handle */}
    <path d="M200 95 L200 82 C200 78, 204 76, 210 76 L230 76 C236 76, 240 78, 240 82 L240 95" fill="url(#steel)" />
    <rect x="208" y="74" width="24" height="6" rx="3" fill="#888" opacity="0.5" />
    <rect x="300" y="98" width="30" height="18" rx="2" fill="#111" opacity="0.2" />
    {/* Trigger guard */}
    <path d="M160 170 L160 228 C160 242, 172 252, 192 252 L268 252 C288 252, 296 242, 296 228 L296 170" fill="none" stroke="url(#darkSteel)" strokeWidth="8" strokeLinecap="round" />
    <path d="M222 175 C220 175, 218 178, 217 182 L214 234 C214 238, 216 242, 220 242 L232 242 C236 242, 238 238, 238 234 L234 182 C233 178, 231 175, 228 175 Z" fill="#2a2a2a" />
    {/* Grip / mag well */}
    <path d="M65 170 L160 170 L160 176 L130 176 L130 364 C130 378, 122 386, 112 388 L82 388 C72 386, 65 378, 65 364 Z" fill="url(#grip)" />
    <g opacity="0.08">{[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i => <g key={`gc${i}`}><line x1="74" y1={192+i*11} x2="122" y2={192+i*11} stroke="#888" strokeWidth="2" /><line x1={74+(i%4)*12} y1={192+i*11} x2={74+(i%4)*12} y2={192+(i+1)*11} stroke="#888" strokeWidth="1" /></g>)}</g>
    <path d="M72 388 L124 388 L124 400 C124 404, 122 406, 118 406 L78 406 C74 406, 72 404, 72 400 Z" fill="#1a1a1a" />
    {/* Folding stock */}
    <path d="M52 100 L30 100 C22 100, 16 106, 16 114 L16 130 C16 138, 22 142, 30 142 L52 142" fill="none" stroke="url(#steel)" strokeWidth="5" strokeLinecap="round" />
    <path d="M16 114 L16 232 C16 242, 22 248, 32 248 L42 248 C50 248, 54 242, 54 232 L54 158" fill="none" stroke="url(#steel)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="52" cy="120" r="6" fill="none" stroke="#888" strokeWidth="3" opacity="0.4" />
    <path d="M26 240 L48 240 L48 254 C48 258, 44 260, 40 260 L34 260 C30 260, 26 258, 26 254 Z" fill="#333" opacity="0.5" />
    <path d="M360 148 L380 148 L384 152 L380 158 L360 158 L356 154 Z" fill="#666" opacity="0.3" />
  </svg>
)

const DracoSVG = () => (
  <svg viewBox="0 0 720 310" className="floating-icon-svg">
    <GunDefs />
    {/* Receiver */}
    <path d="M80 90 C75 90, 72 95, 72 100 L72 148 C72 154, 76 158, 82 158 L510 158 L510 100 C510 94, 506 90, 500 90 Z" fill="url(#darkSteel)" />
    <path d="M82 90 L500 90 L500 100 L82 100 Z" fill="url(#highlight)" opacity="0.25" />
    <g opacity="0.25">{[120,180,350,440].map(x => <circle key={`rv${x}`} cx={x} cy="125" r="3.5" fill="#888" />)}</g>
    <path d="M200 90 L480 90 L480 100 L200 100 Z" fill="#555" opacity="0.15" />
    <g opacity="0.1">{[0,1,2,3,4,5,6,7,8].map(i => <rect key={`dd${i}`} x={210+i*30} y="91" width="2" height="8" fill="#333" />)}</g>
    {/* Gas tube */}
    <path d="M510 94 L620 86 C624 85, 626 88, 626 92 L626 102 C626 106, 624 108, 620 108 L510 114 Z" fill="url(#steel)" opacity="0.7" />
    <rect x="616" y="82" width="14" height="32" rx="2" fill="url(#darkSteel)" opacity="0.6" />
    {/* Short barrel */}
    <path d="M510 112 L660 104 C664 103, 666 106, 666 110 L666 118 C666 122, 664 124, 660 124 L510 132 Z" fill="url(#barrel)" />
    <path d="M510 112 L660 104 L660 108 L510 116 Z" fill="url(#highlight)" opacity="0.25" />
    {/* Handguards */}
    <path d="M510 106 L616 98 C618 97, 620 100, 620 103 L620 108 C620 112, 618 114, 616 114 L510 120 Z" fill="url(#wood)" opacity="0.7" />
    <path d="M510 128 L616 120 C618 119, 620 122, 620 126 L620 136 C620 140, 618 142, 616 142 L510 150 Z" fill="url(#wood)" opacity="0.7" />
    <g opacity="0.15"><ellipse cx="545" cy="135" rx="8" ry="3" fill="#3D2B0A" /><ellipse cx="570" cy="133" rx="8" ry="3" fill="#3D2B0A" /><ellipse cx="595" cy="131" rx="8" ry="3" fill="#3D2B0A" /></g>
    {/* Front sight */}
    <path d="M648 104 L648 66 C648 62, 650 58, 654 56 L658 56 C662 58, 664 62, 664 66 L664 104" fill="url(#darkSteel)" />
    <rect x="644" y="104" width="24" height="24" rx="3" fill="url(#darkSteel)" />
    <path d="M656 66 L656 53 L658 50 L660 53 L660 66" fill="#ccc" opacity="0.5" />
    {/* Muzzle brake */}
    <path d="M666 100 L698 92 C702 90, 706 94, 706 98 L706 124 C706 128, 702 130, 698 130 L666 126 Z" fill="url(#steel)" />
    <g opacity="0.35"><path d="M676 92 L676 100" stroke="#222" strokeWidth="3" /><path d="M684 92 L684 98" stroke="#222" strokeWidth="3" /><path d="M692 92 L692 96" stroke="#222" strokeWidth="3" /></g>
    {/* Rear sight */}
    <path d="M220 90 L220 70 L226 66 L226 78 L236 78 L236 66 L242 70 L242 90" fill="#1a1a1a" />
    <rect x="216" y="84" width="30" height="8" rx="2" fill="#444" opacity="0.45" />
    {/* Banana mag */}
    <path d="M350 158 L378 158 L386 242 C388 258, 382 266, 374 270 L356 272 C348 268, 342 258, 344 242 L350 158 Z" fill="url(#mag)" />
    <g opacity="0.12">{[0,1,2,3,4,5].map(i => <path key={`dm${i}`} d={`M353 ${172+i*15} L376 ${172+i*15}`} stroke="#999" strokeWidth="2" />)}</g>
    <rect x="380" y="155" width="10" height="8" rx="2" fill="#666" opacity="0.35" />
    {/* Trigger guard */}
    <path d="M280 158 L280 194 C280 206, 290 214, 304 214 L336 214 C348 214, 352 206, 352 194 L352 158" fill="none" stroke="url(#darkSteel)" strokeWidth="7" strokeLinecap="round" />
    <path d="M314 162 C312 162, 310 165, 309 169 L306 202 C306 206, 308 208, 312 208 L320 208 C324 208, 326 206, 326 202 L322 169 C321 165, 319 162, 316 162 Z" fill="#2a2a2a" />
    {/* Pistol grip */}
    <path d="M160 158 L280 158 L280 166 L260 166 L248 272 C246 286, 238 292, 228 294 L190 294 C180 292, 174 284, 176 270 L194 166 L160 166 Z" fill="url(#grip)" />
    <g opacity="0.1">{[0,1,2,3,4,5,6,7,8].map(i => <line key={`dg${i}`} x1="186" y1={180+i*12} x2="244" y2={180+i*12} stroke="#888" strokeWidth="2" />)}</g>
    {/* Selector */}
    <path d="M140 110 L140 102 L168 92 L172 98 L148 110 Z" fill="#666" opacity="0.45" />
    {/* Rear trunnion (no stock) */}
    <path d="M72 96 L82 96 L82 150 L72 150 Z" fill="url(#steel)" opacity="0.5" />
    <path d="M72 108 L56 108 C52 108, 50 112, 50 116 L50 132 C50 136, 52 140, 56 140 L72 140 Z" fill="#555" opacity="0.35" />
    <circle cx="65" cy="148" r="5" fill="none" stroke="#777" strokeWidth="2" opacity="0.3" />
  </svg>
)

/* ====== BLUNT SVG — lit blunt with glowing ember + smoke ====== */
const BluntSVG = () => (
  <svg viewBox="0 0 200 80" className="floating-icon-svg floating-blunt">
    <defs>
      <linearGradient id="bluntWrap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8B6914" />
        <stop offset="30%" stopColor="#6B4F12" />
        <stop offset="70%" stopColor="#4A3610" />
        <stop offset="100%" stopColor="#3D2B0A" />
      </linearGradient>
      <linearGradient id="ember" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ff4500" />
        <stop offset="40%" stopColor="#ff6600" />
        <stop offset="80%" stopColor="#ffaa00" />
        <stop offset="100%" stopColor="#ffcc00" />
      </linearGradient>
      <radialGradient id="emberGlow" cx="0.5" cy="0.5" r="0.6">
        <stop offset="0%" stopColor="#ff6600" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ff4500" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="ash" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#888" />
        <stop offset="100%" stopColor="#aaa" />
      </linearGradient>
    </defs>
    {/* Smoke wisps */}
    <g opacity="0.3">
      <path d="M172 30 C175 22, 180 18, 176 8 C174 2, 178 -4, 182 -10" fill="none" stroke="#ccc" strokeWidth="3" strokeLinecap="round">
        <animate attributeName="d" dur="3s" repeatCount="indefinite"
          values="M172 30 C175 22, 180 18, 176 8 C174 2, 178 -4, 182 -10;
                  M172 30 C178 20, 174 14, 180 6 C184 0, 178 -6, 176 -14;
                  M172 30 C175 22, 180 18, 176 8 C174 2, 178 -4, 182 -10" />
      </path>
      <path d="M168 32 C165 24, 170 16, 166 6 C164 -2, 168 -8, 164 -16" fill="none" stroke="#ddd" strokeWidth="2" strokeLinecap="round">
        <animate attributeName="d" dur="4s" repeatCount="indefinite"
          values="M168 32 C165 24, 170 16, 166 6 C164 -2, 168 -8, 164 -16;
                  M168 32 C172 22, 166 12, 170 4 C172 -4, 166 -10, 170 -18;
                  M168 32 C165 24, 170 16, 166 6 C164 -2, 168 -8, 164 -16" />
      </path>
    </g>
    {/* Blunt body — thick cigar wrap */}
    <path d="M20 32 C20 26, 24 22, 30 22 L148 24 C152 24, 156 28, 156 34 L156 46 C156 52, 152 56, 148 56 L30 58 C24 58, 20 54, 20 48 Z" fill="url(#bluntWrap)" />
    {/* Wrap seam — spiral line */}
    <g opacity="0.2" fill="none" stroke="#2a1a05" strokeWidth="1.5">
      <path d="M36 22 L30 58" /><path d="M52 23 L46 57" /><path d="M68 23 L62 57" />
      <path d="M84 24 L78 56" /><path d="M100 24 L94 56" /><path d="M116 24 L110 56" />
      <path d="M132 24 L126 55" /><path d="M148 25 L142 55" />
    </g>
    {/* Highlight on top */}
    <path d="M30 22 L148 24 C152 24, 156 28, 156 32 L156 30 C156 26, 152 22, 148 22 L30 20 C24 20, 20 24, 20 30 L20 32 C20 26, 24 22, 30 22 Z" fill="#fff" opacity="0.08" />
    {/* Ash tip */}
    <path d="M148 24 L162 25 C166 26, 168 30, 168 34 L168 46 C168 50, 166 54, 162 55 L148 56 Z" fill="url(#ash)" />
    {/* Ash cracks */}
    <g opacity="0.3" fill="none" stroke="#666" strokeWidth="0.8">
      <path d="M152 28 L158 38 L154 48" /><path d="M160 30 L156 42 L162 50" />
    </g>
    {/* Ember / cherry */}
    <path d="M162 25 L174 28 C178 30, 180 34, 180 40 C180 46, 178 50, 174 52 L162 55 Z" fill="url(#ember)" />
    {/* Ember glow */}
    <ellipse cx="172" cy="40" rx="16" ry="20" fill="url(#emberGlow)">
      <animate attributeName="rx" dur="1.5s" repeatCount="indefinite" values="16;18;16" />
      <animate attributeName="opacity" dur="1.5s" repeatCount="indefinite" values="1;0.7;1" />
    </ellipse>
    {/* Mouthpiece end */}
    <ellipse cx="20" cy="40" rx="4" ry="16" fill="#3D2B0A" />
  </svg>
)

/* ====== HELLCAT SVG — Dodge Charger Hellcat side profile ====== */
const HellcatSVG = () => (
  <svg viewBox="0 0 480 200" className="floating-icon-svg floating-hellcat">
    <defs>
      <linearGradient id="carpaint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#333" />
        <stop offset="35%" stopColor="#1a1a1a" />
        <stop offset="70%" stopColor="#111" />
        <stop offset="100%" stopColor="#050505" />
      </linearGradient>
      <linearGradient id="carHighlight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="windowTint" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#222" />
        <stop offset="100%" stopColor="#0a0a0a" />
      </linearGradient>
      <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ddd" />
        <stop offset="50%" stopColor="#888" />
        <stop offset="100%" stopColor="#555" />
      </linearGradient>
      <radialGradient id="headlightGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#ffffcc" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#ffff00" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="taillightGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0%" stopColor="#ff0000" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#ff3300" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#ff0000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="tire" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#333" />
        <stop offset="50%" stopColor="#1a1a1a" />
        <stop offset="100%" stopColor="#111" />
      </linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ccc" />
        <stop offset="30%" stopColor="#999" />
        <stop offset="60%" stopColor="#666" />
        <stop offset="100%" stopColor="#444" />
      </linearGradient>
    </defs>
    {/* Body — muscle car profile */}
    <path d="
      M30 130
      L30 118 C30 114, 32 112, 36 110
      L60 108
      L80 106
      L115 104
      C120 104, 125 100, 128 96
      L158 72 C162 68, 168 64, 175 62
      L280 58 C288 58, 296 60, 300 64
      L330 90 C334 94, 338 98, 340 100
      L410 102
      L430 104 C438 105, 444 108, 448 112
      L450 118 L450 130
      L420 132 L400 132
      L380 130
      L140 130
      L120 132
      L90 132
      Z
    " fill="url(#carpaint)" />
    {/* Roof highlight */}
    <path d="
      M160 72 C164 68, 170 64, 176 62
      L280 58 C288 58, 296 60, 300 64
      L328 88 L160 88 Z
    " fill="url(#carHighlight)" />
    {/* Windshield */}
    <path d="
      M162 86 L190 64 C194 62, 200 60, 206 60
      L240 58 L242 86 Z
    " fill="url(#windowTint)" stroke="#555" strokeWidth="1.5" />
    {/* Side windows */}
    <path d="
      M246 58 L280 58 C286 58, 292 60, 296 64
      L324 86 L246 86 Z
    " fill="url(#windowTint)" stroke="#555" strokeWidth="1.5" />
    {/* B-pillar */}
    <rect x="242" y="58" width="5" height="30" fill="#111" />
    {/* Window trim chrome */}
    <path d="M162 86 L328 86" fill="none" stroke="url(#chrome)" strokeWidth="2" />
    {/* Body line — aggressive crease */}
    <path d="M60 108 L440 104" fill="none" stroke="#333" strokeWidth="1.5" opacity="0.5" />
    {/* Lower body line */}
    <path d="M70 118 L430 116" fill="none" stroke="#222" strokeWidth="1" opacity="0.4" />
    {/* Hood scoop / power bulge */}
    <path d="M140 100 L200 98 L200 94 C200 92, 196 90, 190 90 L150 90 C144 90, 140 92, 140 94 Z" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
    {/* Air intake grille */}
    <path d="M150 92 L188 92" fill="none" stroke="#444" strokeWidth="1.5" opacity="0.5" />
    {/* Front fascia */}
    <path d="M36 110 L60 108 L60 126 L36 126 Z" fill="#111" />
    {/* Headlights — split design */}
    <rect x="42" y="108" width="16" height="6" rx="2" fill="#fff" opacity="0.9" />
    <rect x="42" y="116" width="16" height="4" rx="1" fill="#fff" opacity="0.5" />
    {/* Headlight glow */}
    <ellipse cx="50" cy="112" rx="14" ry="10" fill="url(#headlightGlow)" opacity="0.5">
      <animate attributeName="opacity" dur="2s" repeatCount="indefinite" values="0.5;0.7;0.5" />
    </ellipse>
    {/* Front grille — Charger crosshair */}
    <rect x="62" y="108" width="50" height="18" rx="2" fill="#0a0a0a" stroke="#333" strokeWidth="1" />
    <line x1="87" y1="108" x2="87" y2="126" stroke="#444" strokeWidth="1.5" />
    <line x1="62" y1="117" x2="112" y2="117" stroke="#444" strokeWidth="1.5" />
    {/* Splitter */}
    <path d="M30 128 L120 128 L120 132 L28 132 Z" fill="#222" />
    {/* Rear fascia */}
    <path d="M410 102 L448 112 L450 130 L410 130 Z" fill="#111" />
    {/* Taillights — full width Charger style */}
    <rect x="418" y="106" width="24" height="5" rx="2" fill="#cc0000" />
    <rect x="418" y="114" width="24" height="4" rx="1" fill="#990000" />
    {/* Taillight glow */}
    <ellipse cx="432" cy="110" rx="16" ry="8" fill="url(#taillightGlow)" opacity="0.4">
      <animate attributeName="opacity" dur="1.5s" repeatCount="indefinite" values="0.4;0.6;0.4" />
    </ellipse>
    {/* Rear diffuser */}
    <path d="M400 128 L452 128 L452 132 L398 132 Z" fill="#222" />
    {/* Exhaust tips */}
    <ellipse cx="412" cy="132" rx="5" ry="3" fill="#555" stroke="#777" strokeWidth="1" />
    <ellipse cx="426" cy="132" rx="5" ry="3" fill="#555" stroke="#777" strokeWidth="1" />
    {/* Spoiler */}
    <path d="M400 100 L440 100 L442 98 L444 100 L444 103 L398 103 Z" fill="#1a1a1a" stroke="#333" strokeWidth="0.8" />
    {/* Door handle */}
    <rect x="250" y="96" width="18" height="3" rx="1.5" fill="url(#chrome)" opacity="0.4" />
    {/* Side skirt */}
    <path d="M90 128 L390 128 L390 132 L88 132 Z" fill="#151515" />
    {/* Hellcat badge fender */}
    <circle cx="350" cy="106" r="4" fill="none" stroke="#888" strokeWidth="1" opacity="0.3" />
    {/* SRT badge */}
    <rect x="360" y="104" width="14" height="5" rx="1" fill="none" stroke="#cc0000" strokeWidth="0.8" opacity="0.4" />
    {/* === FRONT WHEEL === */}
    <circle cx="110" cy="140" r="26" fill="url(#tire)" />
    <circle cx="110" cy="140" r="24" fill="#111" stroke="#333" strokeWidth="1" />
    {/* Front rim — 5-spoke */}
    <circle cx="110" cy="140" r="16" fill="url(#rim)" />
    <circle cx="110" cy="140" r="15" fill="none" stroke="#555" strokeWidth="1" />
    <g fill="#333">
      {[0,1,2,3,4].map(i => {
        const a = (i * 72 - 90) * Math.PI / 180
        return <path key={`fs${i}`} d={`M110 140 L${110 + Math.cos(a)*14} ${140 + Math.sin(a)*14} L${110 + Math.cos(a+0.25)*6} ${140 + Math.sin(a+0.25)*6} Z`} />
      })}
    </g>
    <circle cx="110" cy="140" r="5" fill="#555" stroke="#777" strokeWidth="1" />
    <circle cx="110" cy="140" r="2" fill="#888" />
    {/* Brake caliper */}
    <rect x="100" y="134" width="8" height="12" rx="2" fill="#cc0000" opacity="0.5" />
    {/* === REAR WHEEL === */}
    <circle cx="380" cy="140" r="26" fill="url(#tire)" />
    <circle cx="380" cy="140" r="24" fill="#111" stroke="#333" strokeWidth="1" />
    {/* Rear rim — 5-spoke */}
    <circle cx="380" cy="140" r="16" fill="url(#rim)" />
    <circle cx="380" cy="140" r="15" fill="none" stroke="#555" strokeWidth="1" />
    <g fill="#333">
      {[0,1,2,3,4].map(i => {
        const a = (i * 72 - 90) * Math.PI / 180
        return <path key={`rs${i}`} d={`M380 140 L${380 + Math.cos(a)*14} ${140 + Math.sin(a)*14} L${380 + Math.cos(a+0.25)*6} ${140 + Math.sin(a+0.25)*6} Z`} />
      })}
    </g>
    <circle cx="380" cy="140" r="5" fill="#555" stroke="#777" strokeWidth="1" />
    <circle cx="380" cy="140" r="2" fill="#888" />
    {/* Brake caliper rear */}
    <rect x="370" y="134" width="8" height="12" rx="2" fill="#cc0000" opacity="0.5" />
    {/* Wheel well shadow */}
    <path d="M82 130 C82 118, 94 108, 110 108 C126 108, 138 118, 138 130" fill="none" stroke="#000" strokeWidth="2" opacity="0.3" />
    <path d="M352 130 C352 118, 364 108, 380 108 C396 108, 408 118, 408 130" fill="none" stroke="#000" strokeWidth="2" opacity="0.3" />
  </svg>
)

/* ====== FLOATING ITEMS CONFIG ====== */
const FLOATING_ITEMS = [
  { type: 'glock', component: GlockSVG },
  { type: 'ak47', component: AK47SVG },
  { type: 'uzi', component: UziSVG },
  { type: 'draco', component: DracoSVG },
  { type: 'blunt', component: BluntSVG },
  { type: 'blunt2', component: BluntSVG },
  { type: 'hellcat', component: HellcatSVG },
  { type: 'cash', emoji: '💵' },
  { type: 'moneybag', emoji: '💰' },
  { type: 'cashstack', emoji: '💸' },
]

function generateFloaters(count: number) {
  const items = []
  for (let i = 0; i < count; i++) {
    const item = FLOATING_ITEMS[i % FLOATING_ITEMS.length]
    items.push({
      ...item,
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 25,
      duration: 18 + Math.random() * 20,
      size: 20 + Math.random() * 30,
      startY: 100 + Math.random() * 20,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 720,
      drift: (Math.random() - 0.5) * 200,
      opacity: 0.06 + Math.random() * 0.1,
    })
  }
  return items
}

/* ====== FLOATING BACKGROUND COMPONENT ====== */
function FloatingBackground() {
  const floaters = useMemo(() => generateFloaters(35), [])

  return (
    <div className="floating-bg">
      {floaters.map((f) => (
        <div
          key={f.id}
          className="floating-item"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            opacity: f.opacity,
            '--start-y': `${f.startY}vh`,
            '--drift': `${f.drift}px`,
            '--rot-start': `${f.rotation}deg`,
            '--rot-end': `${f.rotation + f.rotSpeed}deg`,
          } as React.CSSProperties}
        >
          {f.emoji ? (
            <span>{f.emoji}</span>
          ) : f.component ? (
            <f.component />
          ) : null}
        </div>
      ))}
    </div>
  )
}

/* ====== MUSIC PLAYER COMPONENT ====== */
const YOUTUBE_VIDEO_ID = 'Dg2gFiydBHI' // Pop Smoke - Dior

function MusicPlayer() {
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const playerRef = useRef<YT.Player | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Load YT API
    if (!(window as any).YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
    }

    const initPlayer = () => {
      if (!containerRef.current) return
      playerRef.current = new (window as any).YT.Player('yt-player', {
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
        },
        events: {
          onReady: () => setReady(true),
        },
      })
    }

    if ((window as any).YT && (window as any).YT.Player) {
      initPlayer()
    } else {
      (window as any).onYouTubeIframeAPIReady = initPlayer
    }

    return () => {
      if (playerRef.current) {
        try { playerRef.current.destroy() } catch { /* ignore */ }
      }
    }
  }, [])

  const toggle = () => {
    if (!playerRef.current || !ready) return
    if (playing) {
      playerRef.current.pauseVideo()
    } else {
      playerRef.current.playVideo()
    }
    setPlaying(!playing)
  }

  return (
    <>
      <div style={{ position: 'fixed', top: -9999, left: -9999, width: 1, height: 1, overflow: 'hidden' }}>
        <div ref={containerRef} id="yt-player" />
      </div>
      <button className={`music-btn ${playing ? 'playing' : ''}`} onClick={toggle} title="Pop Smoke - Dior">
        <span className="music-icon">{playing ? '🔊' : '🔇'}</span>
        <span className="music-label">DIOR</span>
        {playing && (
          <span className="music-bars">
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </span>
        )}
      </button>
    </>
  )
}

/* ====== MAIN APP ====== */
function App() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const marqueeText = [...marqueeItems, ...marqueeItems].map((item, i) => (
    <span key={i}>{item} &bull; </span>
  ))

  return (
    <>
      {/* FLOATING BACKGROUND */}
      <FloatingBackground />

      {/* MUSIC PLAYER */}
      <MusicPlayer />

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="navbar-logo">
          <img src={mascot} alt="NiggaChud" />
          <span>$NCHUD</span>
        </a>
        <ul className="navbar-links">
          <li><a href="#about">About</a></li>
          <li><a href="#tokenomics">Tokenomics</a></li>
          <li><a href="#howtobuy">How to Buy</a></li>
          <li><a href="#community">Community</a></li>
        </ul>
        <a
          href="https://pump.fun"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-cta"
        >
          Buy on Pump.fun
        </a>
        <a
          href="https://x.com/nchud_dev"
          target="_blank"
          rel="noopener noreferrer"
          className="navbar-twitter"
          title="Follow on X"
        >
          &#x1D54F;
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <img src={mascot} alt="NiggaChud mascot" className="hero-mascot shake-hover" />
          <h1 className="hero-title">
            <span className="green">NIGGA</span>
            <span className="yellow">CHUD</span>
          </h1>
          <p className="hero-ticker">$NCHUD</p>
          <p className="hero-tagline">
            The most socially unacceptable creature on the Solana blockchain.
            He doesn't fit in. He never will. And that's the whole point.
          </p>
          <div className="hero-buttons">
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Buy $NCHUD
            </a>
            <a href="#about" className="btn-secondary">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {marqueeText}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section about" id="about">
        <p className="section-label">Who is he?</p>
        <h2 className="section-title">Meet the Chud</h2>
        <div className="about-grid">
          <img src={mascot} alt="NiggaChud" className="about-image" />
          <div className="about-text">
            <h3>Socially Unacceptable. Financially Unstoppable.</h3>
            <p>
              NiggaChud is that guy at every party nobody invited but somehow always shows up.
              He makes everyone uncomfortable, says the wrong thing at the wrong time, and
              has absolutely zero self-awareness about it.
            </p>
            <p>
              He doesn't have a roadmap. He doesn't have utility. He doesn't even have a plan.
              What he does have is an unshakeable grin, an internet connection, and a community
              of degens who see themselves in his dead, bespectacled eyes.
            </p>
            <p>
              $NCHUD isn't here to change the world. He's here to make you uncomfortable
              while your bags go up.
            </p>
            <div className="about-traits">
              <span className="trait-badge">Zero Self-Awareness</span>
              <span className="trait-badge">Max Cringe</span>
              <span className="trait-badge">Unshakeable Grin</span>
              <span className="trait-badge">Pure Degen Energy</span>
              <span className="trait-badge">No Roadmap</span>
              <span className="trait-badge">Built Different</span>
            </div>
          </div>
        </div>
      </section>

      {/* BACKSTORY */}
      <section className="section backstory" id="backstory">
        <p className="section-label">The Origin Story</p>
        <h2 className="section-title">Before the Blockchain</h2>
        <p className="section-desc">
          Every legend has a beginning. NiggaChud's story didn't start on Solana — it started
          somewhere far more... questionable.
        </p>

        <div className="backstory-block">
          <div className="backstory-image-wrap">
            <img src={backstory2} alt="NiggaChud origins" className="backstory-img" />
          </div>
          <div className="backstory-text">
            <h3>The Early Days</h3>
            <p>
              Before he became the face of the most unhinged memecoin on Solana, NiggaChud
              had a different career. A career that required... stamina. The man was built like a
              Greek god — if that Greek god had zero social skills and an unbreakable grin.
            </p>
            <p>
              He stumbled into the adult film industry by accident. Showed up to what he thought
              was a job interview for a personal trainer position. They took one look at him —
              the physique, the chain, the tattoos, that cursed smile — and said "you're hired."
              He didn't ask what the job was. He never does.
            </p>
            <p>
              Within weeks he was the most requested performer in the game. Not because he was
              good at it — but because nobody had ever seen anyone look so genuinely unbothered
              on camera. The smile never left his face. Not once. Directors were disturbed.
              Audiences were fascinated. A star was born.
            </p>
          </div>
        </div>

        <div className="backstory-block reverse">
          <div className="backstory-image-wrap wide">
            <img src={backstory1} alt="NiggaChud and the squad" className="backstory-img" />
          </div>
          <div className="backstory-text">
            <h3>The Legend Grows</h3>
            <p>
              Word spread fast. Soon it wasn't just NiggaChud — it was an army of chuds. They
              showed up everywhere, same grin, same energy, same complete disregard for social
              norms. The industry didn't know what hit it.
            </p>
            <p>
              But the adult world couldn't contain him forever. NiggaChud had bigger plans.
              He heard about something called "cryptocurrency" from a guy at the gym and
              decided that was his next move. He didn't understand blockchain. He didn't
              understand tokenomics. He didn't even understand what a wallet was.
            </p>
            <p>
              But he understood one thing: the internet loves a man who simply does not care.
              And so, $NCHUD was born — a memecoin as socially unacceptable as the man behind it.
              From the casting couch to the blockchain, the chud's journey was complete.
            </p>
          </div>
        </div>
      </section>

      {/* TOKENOMICS */}
      <section className="section tokenomics" id="tokenomics">
        <p className="section-label">Numbers go up</p>
        <h2 className="section-title">Tokenomics</h2>
        <p className="section-desc">
          Simple as a chud's brain. No hidden taxes, no team wallets, no funny business.
          Just pure, unadulterated memecoin energy.
        </p>
        <div className="tokenomics-grid">
          <div className="token-card">
            <div className="token-card-icon">&#x1F4B0;</div>
            <h3>Total Supply</h3>
            <div className="value">1B</div>
            <p>1,000,000,000 $NCHUD</p>
          </div>
          <div className="token-card">
            <div className="token-card-icon">&#x1F525;</div>
            <h3>Tax</h3>
            <div className="value">0%</div>
            <p>No buy or sell tax. Ever.</p>
          </div>
          <div className="token-card">
            <div className="token-card-icon">&#x1F512;</div>
            <h3>LP</h3>
            <div className="value">Burned</div>
            <p>Liquidity burned on Pump.fun</p>
          </div>
          <div className="token-card">
            <div className="token-card-icon">&#x1F465;</div>
            <h3>Ownership</h3>
            <div className="value">Renounced</div>
            <p>No dev wallet. Community owned.</p>
          </div>
        </div>
      </section>

      {/* HOW TO BUY */}
      <section className="section howtobuy" id="howtobuy">
        <p className="section-label">Ape in</p>
        <h2 className="section-title">How to Buy</h2>
        <p className="section-desc">
          Even a chud could figure this out. Four easy steps to become part of the most
          socially unacceptable community on Solana.
        </p>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Get a Wallet</h3>
            <p>
              Download Phantom or Solflare wallet. Set it up, write down your seed phrase,
              and don't be a chud about it — keep it safe.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Get SOL</h3>
            <p>
              Buy SOL on an exchange (Coinbase, Binance, whatever) and send it to your
              wallet. You'll need this to swap for $NCHUD.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Go to Pump.fun</h3>
            <p>
              Head to pump.fun and search for $NCHUD, or paste the contract address directly.
              Connect your wallet.
            </p>
          </div>
          <div className="step-card">
            <div className="step-number">04</div>
            <h3>Swap & Hold</h3>
            <p>
              Swap your SOL for $NCHUD. Set your slippage, confirm the transaction, and
              welcome to the chud army. No going back now.
            </p>
          </div>
        </div>
      </section>

      {/* CONTRACT ADDRESS */}
      <section className="section contract-section" id="contract">
        <p className="section-label">Copy & Paste</p>
        <h2 className="section-title">Contract Address</h2>
        <div className="ca-box" onClick={handleCopy}>
          <code>{CONTRACT_ADDRESS}</code>
          <span className={copied ? 'copy-hint copied' : 'copy-hint'}>
            {copied ? 'COPIED!' : 'Click to copy'}
          </span>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="section community" id="community">
        <p className="section-label">Join the army</p>
        <h2 className="section-title">Community</h2>
        <p className="section-desc" style={{ margin: '0 auto' }}>
          The chud doesn't walk alone. Join thousands of fellow degens who have embraced
          the chud lifestyle. We don't bite — we're just weird.
        </p>
        <div className="social-links">
          <a
            href="https://x.com/nchud_dev"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
          >
            <div className="social-icon">&#x1D54F;</div>
            <h3>Twitter / X</h3>
            <p>Follow for updates</p>
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
          >
            <div className="social-icon">&#x2708;</div>
            <h3>Telegram</h3>
            <p>Join the chat</p>
          </a>
          <a
            href="https://pump.fun"
            target="_blank"
            rel="noopener noreferrer"
            className="social-card"
          >
            <div className="social-icon">&#x1F680;</div>
            <h3>Pump.fun</h3>
            <p>Buy the token</p>
          </a>
        </div>
      </section>

      {/* DISCLAIMER */}
      <div className="disclaimer">
        <p>
          $NCHUD is a memecoin with no intrinsic value or expectation of financial return.
          This token is for entertainment purposes only. Do your own research. Don't invest
          more than you can afford to lose. NFA. DYOR.
        </p>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">$NCHUD</div>
        <p></p>
      </footer>
    </>
  )
}

export default App
