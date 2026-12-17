export default function Shield({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="4 0 92 116" className={className} aria-hidden="true">
      <path d="M48 2L6 12V58C6 86 24 104 48 114Z" fill="#2FA8D8" />
      <path d="M52 2L94 12V58C94 86 76 104 52 114Z" fill="#FFFFFF" />
      <g fill="none" stroke="#0E2740" strokeWidth="6" strokeLinejoin="round">
        <path d="M6 34H18L28 25H34M6 54H30M6 71H18L29 83H34M73 56V71L63 82V106" />
      </g>
      <g fill="#0E2740">
        <circle cx="36" cy="25" r="6.5" />
        <circle cx="34" cy="54" r="6.5" />
        <circle cx="36" cy="83" r="6.5" />
        <rect x="61" y="27" width="24" height="24" rx="2" />
        <rect x="68" y="50" width="10" height="9" />
      </g>
      <path d="M66 31v9M71.5 31v9M77 31v9M82.5 31v9" stroke="#FFFFFF" strokeWidth="3" />
    </svg>
  );
}
