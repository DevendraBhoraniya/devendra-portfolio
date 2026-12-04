export default function HeroMachine() {
  return (
    <svg className="machine-svg" viewBox="0 0 800 560" aria-hidden="true" focusable="false"
         style={{
           '--hm-portal-0': '#fff7e2',
           '--hm-portal-46': 'var(--butter)',
           '--hm-portal-76': 'var(--sage)',
           '--hm-portal-100': 'var(--olive)',
         }}>
      <defs>
        <radialGradient id="hmPortal" cx="50%" cy="44%" r="66%">
          <stop offset="0%" stopColor="var(--hm-portal-0, #fff7e2)" />
          <stop offset="46%" stopColor="var(--hm-portal-46, var(--butter))" />
          <stop offset="76%" stopColor="var(--hm-portal-76, var(--sage))" />
          <stop offset="100%" stopColor="var(--hm-portal-100, var(--olive))" />
        </radialGradient>
        <linearGradient id="hmScreen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#182420" />
          <stop offset="100%" stopColor="#0c1411" />
        </linearGradient>
        <linearGradient id="hmBoot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0d0a" />
          <stop offset="100%" stopColor="#0f140f" />
        </linearGradient>
      </defs>

      <ellipse cx="400" cy="536" rx="312" ry="16" fill="#000" opacity="0.3" />
      <path d="M54 528h692" fill="none" stroke="#17120f" strokeWidth="4" strokeLinecap="round" />

      {/* tower */}
      <g>
        <rect x="628" y="254" width="116" height="228" rx="12" fill="#d9cdb9" stroke="#17120f" strokeWidth="4" />
        <rect x="646" y="272" width="80" height="9" rx="4.5" fill="#17120f" opacity="0.72" />
        <rect x="646" y="289" width="80" height="7" rx="3.5" fill="#17120f" opacity="0.22" />
        <rect x="646" y="303" width="58" height="7" rx="3.5" fill="#17120f" opacity="0.22" />
        <rect x="646" y="350" width="80" height="32" rx="6" fill="#efe6d6" stroke="#17120f" strokeWidth="3" />
        <rect x="654" y="360" width="32" height="12" rx="3" fill="#17120f" opacity="0.18" />
        <circle cx="716" cy="326" r="5" fill="#8fbf6a" stroke="#17120f" strokeWidth="2" />
        <circle cx="716" cy="343" r="5" fill="#e8c978" stroke="#17120f" strokeWidth="2" />
        <text x="646" y="420" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.4" fill="#17120f" opacity="0.5">
          DEV-01
        </text>
        <rect x="646" y="438" width="80" height="24" rx="4" fill="#17120f" opacity="0.07" />
      </g>

      {/* cactus on the tower */}
      <g>
        <rect x="658" y="206" width="34" height="38" rx="9" fill="#7f8f6a" stroke="#17120f" strokeWidth="3" />
        <rect x="647" y="216" width="13" height="20" rx="6.5" fill="#7f8f6a" stroke="#17120f" strokeWidth="3" />
        <path d="M647 226h13" stroke="#d9cdb9" strokeWidth="3" />
        <rect x="650" y="240" width="50" height="14" rx="4" fill="#b66e4a" stroke="#17120f" strokeWidth="3" />
      </g>

      {/* monitor stand */}
      <path d="M368 392h64l10 40H358z" fill="#d9cdb9" stroke="#17120f" strokeWidth="4" strokeLinejoin="round" />
      <rect x="334" y="430" width="132" height="16" rx="8" fill="#d9cdb9" stroke="#17120f" strokeWidth="4" />

      {/* monitor body */}
      <rect x="252" y="106" width="296" height="290" rx="24" fill="#efe6d6" stroke="#17120f" strokeWidth="4" />

      {/* Boot screen - shown first, then hidden */}
      <g className="machine-boot">
        <rect x="278" y="142" width="244" height="212" rx="10" fill="url(#hmBoot)" stroke="#17120f" strokeWidth="4" />
        <text x="298" y="172" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#8fbf6a" opacity="0.9" className="boot-line">
          BIOS v2.4.1 - devendra.os
        </text>
        <text x="298" y="188" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#8fbf6a" opacity="0.9" className="boot-line">
          Memory: 16384KB OK
        </text>
        <text x="298" y="204" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#8fbf6a" opacity="0.9" className="boot-line">
          CPU: Intel i7-9700K @ 3.60GHz
        </text>
        <text x="298" y="220" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#e8c978" opacity="0.9" className="boot-line">
          &gt; Loading devendra.os...
        </text>
        <text x="298" y="236" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#8fbf6a" opacity="0.7" className="boot-line">
          [OK] Filesystem mounted
        </text>
        <text x="298" y="252" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#8fbf6a" opacity="0.7" className="boot-line">
          [OK] Network interface up
        </text>
        <text x="298" y="268" fontFamily="'JetBrains Mono', monospace" fontSize="11" fill="#e8c978" opacity="0.9" className="boot-line">
          &gt; Welcome, devendra
        </text>
        <rect className="machine-cursor boot-cursor" x="298" y="284" width="9" height="13" fill="#e8c978" />
      </g>

      {/* Screen content - revealed after boot */}
      <g className="machine-screen">
        <rect x="278" y="142" width="244" height="212" rx="10" fill="url(#hmPortal)" />
        <g className="machine-rings" fill="none" stroke="#fff7e2" strokeWidth="2" opacity="0.75">
          <circle cx="400" cy="248" r="32" />
          <circle cx="400" cy="248" r="58" opacity="0.55" />
          <circle cx="400" cy="248" r="84" opacity="0.3" />
        </g>
        <g fill="#fff7e2" opacity="0.9">
          <path d="M324 178l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
          <path d="M470 296l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" opacity="0.8" />
        </g>
      </g>

      {/* Interactive terminal screen - shown after lid opens */}
      <g className="machine-lid">
        <rect x="278" y="142" width="244" height="212" rx="10" fill="url(#hmScreen)" stroke="#17120f" strokeWidth="4" />
        {/* Terminal area using foreignObject for HTML content */}
        <foreignObject x="288" y="152" width="224" height="192">
          <div xmlns="http://www.w3.org/1999/xhtml" className="terminal-inner">
            <div className="terminal-header">
              <span className="terminal-dot dot-close" />
              <span className="terminal-dot dot-minimize" />
              <span className="terminal-dot dot-maximize" />
              <span className="terminal-title">devendra.os — terminal</span>
            </div>
            <div className="terminal-output" id="terminal-output">
              <div className="terminal-line"><span className="prompt-prefix">~/devendra </span>build --fast</div>
              <div className="terminal-line"><span className="prompt-prefix">~/devendra </span>open /mind</div>
              <div className="terminal-line input-line">
                <span className="prompt-prefix">~ % </span>
                <span className="terminal-input" contentEditable="true" spellCheck="false" id="terminal-input"></span>
                <span className="cursor-block" aria-hidden="true"></span>
              </div>
            </div>
          </div>
        </foreignObject>
      </g>

      {/* monitor details */}
      <circle cx="520" cy="376" r="4" fill="#8fbf6a" stroke="#17120f" strokeWidth="1.5" />
      <text x="280" y="380" fontFamily="'JetBrains Mono', monospace" fontSize="9" letterSpacing="1.2" fill="#17120f" opacity="0.4">
        DEVENDRA-01
      </text>

      {/* keyboard */}
      <g>
        <rect x="258" y="470" width="294" height="46" rx="9" fill="#d9cdb9" stroke="#17120f" strokeWidth="4" transform="rotate(-1.5 405 493)" />
        <g stroke="#17120f" strokeWidth="2" opacity="0.3" strokeLinecap="round" transform="rotate(-1.5 405 493)">
          <path d="M274 482h262M274 493h262M300 502h210" />
        </g>
      </g>

      {/* mouse */}
      <rect x="576" y="486" width="32" height="42" rx="16" fill="#efe6d6" stroke="#17120f" strokeWidth="4" />
      <path d="M592 488v10" stroke="#17120f" strokeWidth="2.5" />

      {/* mug */}
      <g>
        <path d="M122 470h54v32a18 18 0 0 1-18 18h-18a18 18 0 0 1-18-18z" fill="#b66e4a" stroke="#17120f" strokeWidth="4" />
        <path d="M176 477h9a14 14 0 0 1 0 28h-9" fill="none" stroke="#17120f" strokeWidth="4" />
        <path d="M138 460c0-7 7-7 7-14M156 460c0-7 7-7 7-14" fill="none" stroke="#17120f" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
      </g>
    </svg>
  )
}
