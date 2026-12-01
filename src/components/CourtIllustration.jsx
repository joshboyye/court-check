// this component renders an SVG illustration of a court with a basketball hoop and a ball, used for visual representation in the application.
export default function CourtIllustration() {
  return <svg className="court-illustration" viewBox="0 0 500 310" fill="none" aria-hidden="true">
    <ellipse cx="265" cy="268" rx="206" ry="25" fill="#0b342b" opacity=".2" />
    <g transform="translate(50 34) rotate(-13 200 115)">
      <rect x="0" y="0" width="400" height="230" rx="9" fill="#518a72" />
      <rect x="25" y="20" width="350" height="190" fill="#31705b" stroke="#c5e0ca" strokeWidth="2.5" />
      <path d="M25 45H375M25 185H375M105 45V185M295 45V185M105 115H295M200 20V210" stroke="#c5e0ca" strokeWidth="2.5" />
      <path d="M200 14V216" stroke="#102f28" strokeWidth="7" />
      <path d="M200 14V216" stroke="#f1f6dd" strokeWidth="2" strokeDasharray="3 4" />
      <circle cx="318" cy="77" r="8" fill="#deee84" />
      <path d="M312 72Q321 76 312 83M324 72Q315 76 324 83" stroke="#7f9b37" strokeWidth="1.1" />
    </g>
    <circle cx="406" cy="240" r="32" fill="#d6ed77" />
    <path d="M384 217C417 229 417 251 384 263M428 217C395 229 395 251 428 263" stroke="#718f3f" strokeWidth="2" />
  </svg>;
}
