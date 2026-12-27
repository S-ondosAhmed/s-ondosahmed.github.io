// The terminal of the monogram feeds a single travelling wave along the header rule.
export function Signature(){
  return <>
    <svg className="signature" width="76" height="40" viewBox="0 0 78 40" fill="none" stroke="#382b45" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path pathLength="1" d="M25 9C20 4 6 5 6 13C6 21 24 17 24 26C24 34 10 36 4 30"/>
      <path pathLength="1" d="M29 34L42 6L55 34"/>
      <path pathLength="1" stroke="#795299" d="M35 23H66"/>
      <circle stroke="#795299" fill="#eee8f5" cx="70" cy="23" r="4" strokeWidth="3.5"/>
    </svg>
    <span className="launch-rail" aria-hidden="true">
      <svg className="lead-wire" viewBox="0 0 52 38" preserveAspectRatio="none">
        <path pathLength="1" d="M0 1H10Q14 1 17 5L36 33Q39 37 43 37H52"/>
      </svg>
      <span className="wave-run">
        <svg viewBox="0 0 256 48">
          <defs><linearGradient id="opening-ink">
            <stop stopColor="#9674b4" stopOpacity="0"/>
            <stop offset=".32" stopColor="#9772b6"/>
            <stop offset=".56" stopColor="#593572"/>
            <stop offset=".84" stopColor="#a46537"/>
            <stop offset="1" stopColor="#a46537" stopOpacity="0"/>
          </linearGradient></defs>
          <path stroke="url(#opening-ink)" d="M0 24H16 Q24 24 28 22 T40 24 C48 32 52 32 60 24 S72 10 80 24 S92 44 100 24 S112 -4 120 24 S132 52 140 24 S152 -2 160 24 S172 42 180 24 S192 12 200 24 S212 30 220 24 Q226 19 232 24H256"/>
        </svg>
      </span>
    </span>
  </>;
}