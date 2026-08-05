// Inline SVG thumbnail illustrations for each of the 9 work cards, ported 1:1
// from the original hand-drawn markup in views/partials/works.ejs.

export function ThumbApex() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 700 440" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.9 }}>
      <rect width="700" height="440" fill="none" />
      <text x="60" y="220" fontFamily="'Poppins',sans-serif" fontSize="140" fontWeight="900" fill="rgba(255,138,0,0.12)">APEX</text>
      <rect x="60" y="280" width="180" height="3" fill="rgba(255,138,0,.5)" rx="2" />
      <rect x="60" y="296" width="120" height="2" fill="rgba(255,255,255,.15)" rx="2" />
      <circle cx="580" cy="80" r="120" fill="rgba(255,138,0,.06)" />
      <circle cx="580" cy="80" r="60" fill="rgba(255,138,0,.08)" />
      <text x="540" y="92" fontFamily="'Poppins',sans-serif" fontSize="40" fontWeight="900" fill="rgba(255,138,0,0.5)">A</text>
    </svg>
  );
}

export function ThumbNovaTech() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 440 440" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="80" width="320" height="200" rx="12" fill="rgba(46,123,255,.08)" stroke="rgba(46,123,255,.2)" strokeWidth="1.5" />
      <rect x="80" y="100" width="80" height="8" rx="4" fill="rgba(255,255,255,.15)" />
      <rect x="80" y="118" width="140" height="5" rx="2.5" fill="rgba(255,255,255,.08)" />
      <rect x="80" y="130" width="110" height="5" rx="2.5" fill="rgba(255,255,255,.06)" />
      <rect x="80" y="160" width="260" height="80" rx="8" fill="rgba(46,123,255,.1)" />
      <rect x="80" y="260" width="80" height="28" rx="6" fill="rgba(46,123,255,.4)" />
      <circle cx="340" cy="360" r="60" fill="rgba(122,60,255,.06)" />
    </svg>
  );
}

export function ThumbVelvet() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 440 440" xmlns="http://www.w3.org/2000/svg">
      <circle cx="220" cy="160" r="100" fill="rgba(255,38,184,.06)" stroke="rgba(255,38,184,.15)" strokeWidth="1" />
      <circle cx="220" cy="160" r="60" fill="rgba(122,60,255,.08)" />
      <text x="190" y="172" fontFamily="'Poppins',sans-serif" fontSize="44" fontWeight="900" fill="rgba(255,255,255,0.6)">V</text>
      <rect x="80" y="290" width="280" height="2" fill="rgba(255,38,184,.2)" rx="1" />
      <rect x="120" y="308" width="200" height="8" rx="4" fill="rgba(255,255,255,.06)" />
      <rect x="150" y="326" width="140" height="6" rx="3" fill="rgba(255,255,255,.04)" />
    </svg>
  );
}

export function ThumbGreenPath() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 700 440" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="60" width="200" height="320" rx="16" fill="rgba(76,175,80,.06)" stroke="rgba(76,175,80,.15)" strokeWidth="1.5" />
      <rect x="290" y="100" width="360" height="240" rx="12" fill="rgba(46,123,255,.05)" stroke="rgba(46,123,255,.12)" strokeWidth="1" />
      <rect x="80" y="90" width="60" height="60" rx="12" fill="rgba(255,193,7,.1)" />
      <text x="94" y="130" fontFamily="'Poppins',sans-serif" fontSize="32" fontWeight="900" fill="rgba(255,193,7,0.6)">G</text>
      <rect x="80" y="168" width="160" height="6" rx="3" fill="rgba(255,255,255,.1)" />
      <rect x="80" y="184" width="120" height="5" rx="2.5" fill="rgba(255,255,255,.06)" />
      <rect x="310" y="130" width="300" height="140" rx="8" fill="rgba(255,255,255,.03)" />
      <rect x="310" y="292" width="120" height="28" rx="6" fill="rgba(76,175,80,.3)" />
    </svg>
  );
}

export function ThumbUnicornMediSpa() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1100 380" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="750" cy="190" rx="380" ry="220" fill="rgba(124,92,245,.1)" />
      <ellipse cx="850" cy="230" rx="240" ry="160" fill="rgba(255,38,184,.06)" />
      <rect x="360" y="40" width="700" height="44" rx="8" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
      <rect x="376" y="54" width="110" height="16" rx="4" fill="rgba(255,255,255,.08)" />
      <text x="540" y="66" fontFamily="'Poppins',sans-serif" fontSize="9" fill="rgba(255,255,255,.35)" textAnchor="middle">Home · Weight Loss · Aesthetics · Products · About</text>
      <rect x="1010" y="50" width="38" height="18" rx="9" fill="#7C5CF5" />
      <text x="1029" y="62" fontFamily="'Inter',sans-serif" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="700">Book</text>
      <rect x="360" y="94" width="700" height="180" rx="0" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.05)" strokeWidth="1" />
      <defs>
        <linearGradient id="uhg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(13,5,24,.9)" />
          <stop offset="55%" stopColor="rgba(13,5,24,.3)" />
          <stop offset="100%" stopColor="rgba(13,5,24,0)" />
        </linearGradient>
      </defs>
      <rect x="360" y="94" width="700" height="180" fill="url(#uhg)" />
      <text x="380" y="144" fontFamily="'Poppins',sans-serif" fontSize="28" fontWeight="900" fill="#fff">Look Better.</text>
      <text x="380" y="178" fontFamily="'Poppins',sans-serif" fontSize="28" fontWeight="900" fill="#fff">Feel Better.</text>
      <text x="380" y="212" fontFamily="'Poppins',sans-serif" fontSize="28" fontWeight="900" fill="#fff">Since 1993.</text>
      <text x="380" y="234" fontFamily="'Inter',sans-serif" fontSize="10" fill="rgba(255,255,255,.55)">Advanced weight loss & aesthetic treatments · Las Vegas, Nevada</text>
      <rect x="380" y="248" width="120" height="20" rx="10" fill="#7C5CF5" />
      <text x="440" y="261" fontFamily="'Inter',sans-serif" fontSize="8" fill="#fff" textAnchor="middle" fontWeight="700">Book Consultation</text>
      <rect x="780" y="108" width="130" height="44" rx="10" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <text x="845" y="130" fontFamily="'Poppins',sans-serif" fontSize="16" fontWeight="900" fill="#fff" textAnchor="middle">4.8 ★</text>
      <text x="845" y="145" fontFamily="'Inter',sans-serif" fontSize="7.5" fill="rgba(255,255,255,.5)" textAnchor="middle">Google Rating</text>
      <rect x="920" y="108" width="130" height="44" rx="10" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <text x="985" y="130" fontFamily="'Poppins',sans-serif" fontSize="16" fontWeight="900" fill="#fff" textAnchor="middle">30+</text>
      <text x="985" y="145" fontFamily="'Inter',sans-serif" fontSize="7.5" fill="rgba(255,255,255,.5)" textAnchor="middle">Years Trusted</text>
      <rect x="780" y="162" width="130" height="44" rx="10" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <text x="845" y="184" fontFamily="'Poppins',sans-serif" fontSize="14" fontWeight="900" fill="#f5a623" textAnchor="middle">★★★★★</text>
      <text x="845" y="197" fontFamily="'Inter',sans-serif" fontSize="7.5" fill="rgba(255,255,255,.5)" textAnchor="middle">Hundreds of Clients</text>
      <rect x="920" y="162" width="130" height="44" rx="10" fill="rgba(255,255,255,.07)" stroke="rgba(255,255,255,.12)" strokeWidth="1" />
      <text x="985" y="184" fontFamily="'Poppins',sans-serif" fontSize="16" fontWeight="900" fill="#fff" textAnchor="middle">20+</text>
      <text x="985" y="197" fontFamily="'Inter',sans-serif" fontSize="7.5" fill="rgba(255,255,255,.5)" textAnchor="middle">Services Available</text>
      <rect x="360" y="284" width="162" height="36" rx="8" fill="rgba(124,92,245,.2)" stroke="rgba(124,92,245,.3)" strokeWidth="1" />
      <text x="441" y="306" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.8)" textAnchor="middle" fontWeight="600">⚖️ Weight Management</text>
      <rect x="532" y="284" width="162" height="36" rx="8" fill="rgba(255,38,184,.15)" stroke="rgba(255,38,184,.25)" strokeWidth="1" />
      <text x="613" y="306" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.8)" textAnchor="middle" fontWeight="600">💉 Injectables & Fillers</text>
      <rect x="704" y="284" width="162" height="36" rx="8" fill="rgba(34,197,94,.15)" stroke="rgba(34,197,94,.25)" strokeWidth="1" />
      <text x="785" y="306" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.8)" textAnchor="middle" fontWeight="600">✨ Body Contouring</text>
      <rect x="876" y="284" width="162" height="36" rx="8" fill="rgba(46,123,255,.15)" stroke="rgba(46,123,255,.25)" strokeWidth="1" />
      <text x="957" y="306" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.8)" textAnchor="middle" fontWeight="600">🧴 Skincare Products</text>
      <text x="40" y="100" fontFamily="'Poppins',sans-serif" fontSize="11" fontWeight="900" fill="#7C5CF5" letterSpacing="2">WEBSITE DESIGN</text>
      <text x="40" y="152" fontFamily="'Poppins',sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">Unicorn</text>
      <text x="40" y="196" fontFamily="'Poppins',sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">Medi Spa</text>
      <text x="40" y="240" fontFamily="'Poppins',sans-serif" fontSize="18" fontWeight="700" fill="#7C5CF5">unicornmedispa.com</text>
      <rect x="40" y="258" width="1.5" height="60" fill="rgba(255,255,255,.15)" />
      <text x="50" y="278" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.45)">UI Design · Healthcare</text>
      <text x="50" y="295" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.45)">Las Vegas · 2025</text>
      <text x="50" y="312" fontFamily="'Inter',sans-serif" fontSize="9" fill="rgba(255,255,255,.45)">Live Website ✓</text>
    </svg>
  );
}

export function ThumbAsasCapital() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1100 380" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="agold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B8960C" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
        <radialGradient id="aglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(184,150,12,.18)" />
          <stop offset="100%" stopColor="rgba(184,150,12,0)" />
        </radialGradient>
      </defs>
      <rect width="1100" height="380" fill="#0A0A0F" />
      <ellipse cx="750" cy="190" rx="400" ry="240" fill="url(#aglow)" />
      <rect x="360" y="30" width="700" height="44" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(184,150,12,.2)" strokeWidth="1" />
      <text x="380" y="57" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="800" fill="#D4AF37" letterSpacing="2">ASAS CAPITAL</text>
      <text x="710" y="57" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.35)" textAnchor="middle">About Us · Solutions · Resources</text>
      <rect x="1018" y="40" width="32" height="20" rx="10" fill="url(#agold)" />
      <text x="1034" y="53" fontFamily="Inter,sans-serif" fontSize="7" fill="#000" textAnchor="middle" fontWeight="700">CTA</text>
      <rect x="380" y="95" width="48" height="2.5" fill="url(#agold)" rx="1" />
      <text x="380" y="138" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff">Building Wealth.</text>
      <text x="380" y="184" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff">Preserving Legacy.</text>
      <text x="380" y="220" fontFamily="Inter,sans-serif" fontSize="11" fill="rgba(255,255,255,.45)">Over a Decade of Institutional Advisory.</text>
      <rect x="380" y="236" width="130" height="28" rx="14" fill="url(#agold)" />
      <text x="445" y="253" fontFamily="Inter,sans-serif" fontSize="9" fill="#000" textAnchor="middle" fontWeight="700">About Us →</text>
      <rect x="360" y="278" width="700" height="52" fill="rgba(255,255,255,.02)" stroke="rgba(184,150,12,.12)" strokeWidth="1" rx="0" />
      <text x="450" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#D4AF37" textAnchor="middle">500+ HNIs</text>
      <text x="450" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Wealth Owners</text>
      <line x1="540" y1="284" x2="540" y2="324" stroke="rgba(184,150,12,.15)" strokeWidth="1" />
      <text x="620" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#D4AF37" textAnchor="middle">Est. 2009</text>
      <text x="620" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">16+ Years</text>
      <line x1="700" y1="284" x2="700" y2="324" stroke="rgba(184,150,12,.15)" strokeWidth="1" />
      <text x="800" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#D4AF37" textAnchor="middle">DFSA · CMA · SEBI</text>
      <text x="800" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">3 Global Regulators</text>
      <line x1="910" y1="284" x2="910" y2="324" stroke="rgba(184,150,12,.15)" strokeWidth="1" />
      <text x="985" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#D4AF37" textAnchor="middle">30+ Experts</text>
      <text x="985" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">200+ Yrs Combined</text>
      <text x="40" y="88" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="900" fill="#D4AF37" letterSpacing="2">WEB DESIGN</text>
      <text x="40" y="148" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">ASAS</text>
      <text x="40" y="192" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">Capital</text>
      <text x="40" y="228" fontFamily="Poppins,sans-serif" fontSize="15" fontWeight="700" fill="#D4AF37">asascapital.com</text>
      <rect x="40" y="244" width="1.5" height="60" fill="rgba(184,150,12,.3)" />
      <text x="50" y="264" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Finance · Dubai, UAE</text>
      <text x="50" y="280" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Investment Advisory</text>
      <text x="50" y="296" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Live Website ✓</text>
    </svg>
  );
}

export function ThumbKrypton() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1100 380" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="kteal2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0E6E6E" />
          <stop offset="100%" stopColor="#0A9396" />
        </linearGradient>
        <radialGradient id="kglow2" cx="65%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(14,110,110,.18)" />
          <stop offset="100%" stopColor="rgba(14,110,110,0)" />
        </radialGradient>
      </defs>
      <rect width="1100" height="380" fill="#0A0F0F" />
      <ellipse cx="780" cy="190" rx="420" ry="240" fill="url(#kglow2)" />
      <circle cx="820" cy="190" r="180" fill="none" stroke="rgba(10,147,150,.1)" strokeWidth="2" />
      <circle cx="820" cy="190" r="120" fill="none" stroke="rgba(10,147,150,.07)" strokeWidth="1.5" />
      <circle cx="820" cy="190" r="65" fill="rgba(10,147,150,.05)" />
      <line x1="640" y1="190" x2="1000" y2="190" stroke="rgba(10,147,150,.07)" strokeWidth="1" />
      <line x1="820" y1="10" x2="820" y2="370" stroke="rgba(10,147,150,.07)" strokeWidth="1" />
      <circle cx="792" cy="168" r="7" fill="#0A9396" />
      <circle cx="848" cy="208" r="7" fill="#0A9396" />
      <circle cx="764" cy="215" r="5" fill="rgba(10,147,150,.6)" />
      <circle cx="868" cy="174" r="5" fill="rgba(10,147,150,.6)" />
      <circle cx="840" cy="230" r="4" fill="rgba(10,147,150,.4)" />
      <circle cx="770" cy="162" r="4" fill="rgba(10,147,150,.4)" />
      <rect x="360" y="28" width="700" height="44" rx="8" fill="rgba(0,0,0,.4)" stroke="rgba(14,110,110,.18)" strokeWidth="1" />
      <text x="700" y="54" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.3)" textAnchor="middle">Home · About · Solutions · Featured Projects</text>
      <text x="388" y="57" fontFamily="Poppins,sans-serif" fontSize="14" fontWeight="900" fill="#fff">KGRE</text>
      <rect x="1024" y="36" width="28" height="20" rx="10" fill="url(#kteal2)" />
      <text x="1038" y="49" fontFamily="Inter,sans-serif" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="700">CTA</text>
      <text x="388" y="110" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="700" fill="rgba(10,147,150,.7)" letterSpacing="2">KRYPTON GLOBAL REAL ESTATE</text>
      <text x="388" y="152" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff">Your Trusted Partner</text>
      <text x="388" y="196" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff">for International</text>
      <text x="388" y="240" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#0A9396">Real Estate.</text>
      <text x="388" y="268" fontFamily="Inter,sans-serif" fontSize="11" fill="rgba(255,255,255,.4)">Luxury properties · Citizenship by Investment · 26 Countries</text>
      <rect x="388" y="284" width="140" height="28" rx="14" fill="url(#kteal2)" />
      <text x="458" y="301" fontFamily="Inter,sans-serif" fontSize="9" fill="#fff" textAnchor="middle" fontWeight="700">Explore Solutions →</text>
      <rect x="360" y="324" width="700" height="46" fill="rgba(255,255,255,.02)" stroke="rgba(14,110,110,.1)" strokeWidth="1" />
      <text x="450" y="344" fontFamily="Poppins,sans-serif" fontSize="16" fontWeight="900" fill="#0A9396" textAnchor="middle">26 Countries</text>
      <text x="450" y="360" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Global Reach</text>
      <line x1="540" y1="330" x2="540" y2="364" stroke="rgba(14,110,110,.12)" strokeWidth="1" />
      <text x="620" y="344" fontFamily="Poppins,sans-serif" fontSize="16" fontWeight="900" fill="#0A9396" textAnchor="middle">10+ Years</text>
      <text x="620" y="360" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">HNW Advisory</text>
      <line x1="700" y1="330" x2="700" y2="364" stroke="rgba(14,110,110,.12)" strokeWidth="1" />
      <text x="800" y="344" fontFamily="Poppins,sans-serif" fontSize="16" fontWeight="900" fill="#0A9396" textAnchor="middle">Knight Frank ✓</text>
      <text x="800" y="360" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Elite Partner Network</text>
      <line x1="900" y1="330" x2="900" y2="364" stroke="rgba(14,110,110,.12)" strokeWidth="1" />
      <text x="990" y="344" fontFamily="Poppins,sans-serif" fontSize="16" fontWeight="900" fill="#0A9396" textAnchor="middle">20+ Press</text>
      <text x="990" y="360" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Media Featured</text>
      <text x="40" y="86" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="900" fill="#0A9396" letterSpacing="2">WEB DESIGN</text>
      <text x="40" y="148" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">KGRE</text>
      <text x="40" y="196" fontFamily="Poppins,sans-serif" fontSize="22" fontWeight="900" fill="#fff" letterSpacing="-1">Krypton Global</text>
      <text x="40" y="232" fontFamily="Poppins,sans-serif" fontSize="14" fontWeight="700" fill="#0A9396">kgre.co</text>
      <rect x="40" y="248" width="1.5" height="60" fill="rgba(10,147,150,.4)" />
      <text x="50" y="268" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Real Estate · Dubai, UAE</text>
      <text x="50" y="284" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Immigration Advisory</text>
      <text x="50" y="300" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">26 Countries · Live ✓</text>
    </svg>
  );
}

export function ThumbNotGoneYet() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1100 380" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ngrose" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C0392B" />
          <stop offset="100%" stopColor="#E74C3C" />
        </linearGradient>
        <radialGradient id="ngglow" cx="65%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(192,57,43,.15)" />
          <stop offset="100%" stopColor="rgba(192,57,43,0)" />
        </radialGradient>
      </defs>
      <rect width="1100" height="380" fill="#1a0808" />
      <ellipse cx="780" cy="190" rx="420" ry="240" fill="url(#ngglow)" />
      <polyline points="0,358 60,358 90,320 120,390 150,335 180,368 220,358 1100,358" fill="none" stroke="rgba(192,57,43,.3)" strokeWidth="2.5" />
      <rect x="390" y="30" width="220" height="316" rx="4" fill="#2d1010" stroke="rgba(192,57,43,.25)" strokeWidth="2" />
      <rect x="390" y="30" width="18" height="316" fill="rgba(192,57,43,.5)" />
      <text x="500" y="122" fontFamily="Poppins,sans-serif" fontSize="40" fontWeight="900" fill="#fff" textAnchor="middle">Not</text>
      <text x="500" y="170" fontFamily="Poppins,sans-serif" fontSize="40" fontWeight="900" fill="#fff" textAnchor="middle">Gone</text>
      <text x="500" y="218" fontFamily="Poppins,sans-serif" fontSize="40" fontWeight="900" fill="#C0392B" textAnchor="middle">Yet.</text>
      <polyline points="408,270 428,270 444,250 460,290 476,255 492,275 508,270 610,270" fill="none" stroke="rgba(192,57,43,.6)" strokeWidth="2" />
      <line x1="408" y1="246" x2="610" y2="246" stroke="rgba(192,57,43,.2)" strokeWidth="1" />
      <text x="500" y="318" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.35)" textAnchor="middle">Dr Ramandeep "Bobby" Chaggar</text>
      <rect x="610" y="48" width="16" height="296" fill="rgba(0,0,0,.35)" rx="0" />
      <text x="40" y="86" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="900" fill="#C0392B" letterSpacing="2">BOOK WEBSITE</text>
      <text x="40" y="148" fontFamily="Poppins,sans-serif" fontSize="40" fontWeight="900" fill="#fff" letterSpacing="-1">Not</text>
      <text x="40" y="196" fontFamily="Poppins,sans-serif" fontSize="40" fontWeight="900" fill="#fff" letterSpacing="-1">Gone Yet</text>
      <text x="40" y="232" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="700" fill="#C0392B">notgoneyet.au</text>
      <rect x="40" y="248" width="1.5" height="70" fill="rgba(192,57,43,.35)" />
      <text x="52" y="268" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Memoir · Stroke Recovery</text>
      <text x="52" y="284" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Australia · Book Website</text>
      <text x="52" y="300" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Live on Amazon ✓</text>
      <text x="680" y="120" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="700" fill="rgba(192,57,43,.6)" letterSpacing="2">A MEMOIR OF STROKE & SURVIVAL</text>
      <text x="680" y="168" fontFamily="Lora,serif" fontSize="28" fontStyle="italic" fill="rgba(255,255,255,.8)">"Recovery is not about</text>
      <text x="680" y="204" fontFamily="Lora,serif" fontSize="28" fontStyle="italic" fill="rgba(255,255,255,.8)">returning to who you were.</text>
      <text x="680" y="240" fontFamily="Lora,serif" fontSize="28" fontStyle="italic" fill="#C0392B">It's about discovering</text>
      <text x="680" y="276" fontFamily="Lora,serif" fontSize="28" fontStyle="italic" fill="#C0392B">who you can become."</text>
      <text x="680" y="316" fontFamily="Inter,sans-serif" fontSize="11" fill="rgba(255,255,255,.3)">— Dr Bobby Chaggar, Not Gone Yet</text>
    </svg>
  );
}

export function ThumbNihtek() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1100 380" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ngold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B8873A" />
          <stop offset="100%" stopColor="#E0B054" />
        </linearGradient>
        <radialGradient id="nglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(0,45,114,.35)" />
          <stop offset="100%" stopColor="rgba(0,45,114,0)" />
        </radialGradient>
      </defs>
      <rect width="1100" height="380" fill="#050B18" />
      <ellipse cx="750" cy="190" rx="400" ry="240" fill="url(#nglow)" />
      <rect x="360" y="30" width="700" height="44" rx="8" fill="rgba(255,255,255,.03)" stroke="rgba(224,176,84,.2)" strokeWidth="1" />
      <text x="380" y="57" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="800" fill="#fff" letterSpacing="2">
        NiHTEK<tspan fontSize="7" dy="-4">®</tspan>
      </text>
      <text x="710" y="57" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.35)" textAnchor="middle">About · Science · Partners · Contact</text>
      <rect x="1006" y="40" width="44" height="20" rx="10" fill="url(#ngold)" />
      <text x="1028" y="53" fontFamily="Inter,sans-serif" fontSize="7" fill="#0A1B3D" textAnchor="middle" fontWeight="700">Brochure</text>
      <rect x="380" y="95" width="48" height="2.5" fill="url(#ngold)" rx="1" />
      <text x="380" y="138" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff">The Protein</text>
      <text x="380" y="184" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="url(#ngold)">Disruptor.</text>
      <text x="380" y="220" fontFamily="Inter,sans-serif" fontSize="11" fill="rgba(255,255,255,.45)">Nature's Innovative Health Technologies.</text>
      <rect x="380" y="236" width="150" height="28" rx="14" fill="url(#ngold)" />
      <text x="455" y="253" fontFamily="Inter,sans-serif" fontSize="9" fill="#0A1B3D" textAnchor="middle" fontWeight="700">Explore NiHPRO® →</text>
      <rect x="360" y="278" width="700" height="52" fill="rgba(255,255,255,.02)" stroke="rgba(224,176,84,.12)" strokeWidth="1" rx="0" />
      <text x="450" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#E0B054" textAnchor="middle">7+ Partners</text>
      <text x="450" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Global Brands</text>
      <line x1="540" y1="284" x2="540" y2="324" stroke="rgba(224,176,84,.15)" strokeWidth="1" />
      <text x="620" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#E0B054" textAnchor="middle">0 Allergens</text>
      <text x="620" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Fully Free-From</text>
      <line x1="700" y1="284" x2="700" y2="324" stroke="rgba(224,176,84,.15)" strokeWidth="1" />
      <text x="800" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#E0B054" textAnchor="middle">2 Technologies</text>
      <text x="800" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">NiHPRO® · KARBFiX®</text>
      <line x1="910" y1="284" x2="910" y2="324" stroke="rgba(224,176,84,.15)" strokeWidth="1" />
      <text x="985" y="300" fontFamily="Poppins,sans-serif" fontSize="18" fontWeight="900" fill="#E0B054" textAnchor="middle">100+ Yrs</text>
      <text x="985" y="317" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,.3)" textAnchor="middle">Combined Expertise</text>
      <text x="40" y="88" fontFamily="Poppins,sans-serif" fontSize="11" fontWeight="900" fill="#E0B054" letterSpacing="2">WEB DESIGN</text>
      <text x="40" y="148" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">NiHTEK</text>
      <text x="40" y="192" fontFamily="Poppins,sans-serif" fontSize="38" fontWeight="900" fill="#fff" letterSpacing="-1">Ingredients</text>
      <text x="40" y="228" fontFamily="Poppins,sans-serif" fontSize="15" fontWeight="700" fill="#E0B054">nihtek.com</text>
      <rect x="40" y="244" width="1.5" height="60" fill="rgba(224,176,84,.3)" />
      <text x="50" y="264" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Nutrition Tech · B2B Ingredients</text>
      <text x="50" y="280" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Ingredient Science Branding</text>
      <text x="50" y="296" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,.4)">Live Website ✓</text>
    </svg>
  );
}
