// The Seattle cable skyline from the business card, drawn and animated.
const CABLE =
  "M-300 84H28V64L48 49L68 64V84H88V40H104V32H112V40H124V84H166C173 72 176 60 175 46H160L165 40L178 36V24H182V36L195 40L200 46H185C184 60 187 72 194 84H220V50H268V84H660";

const windows = [
  [43, 70, 10, 14], [95, 48, 7, 6], [110, 48, 7, 6], [95, 60, 7, 6],
  [110, 60, 7, 6], [95, 72, 7, 6], [110, 72, 7, 6], [228, 58, 9, 7],
  [251, 58, 9, 7], [228, 71, 9, 7], [251, 71, 9, 7],
];

export default function Skyline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 10 320 86"
      preserveAspectRatio="xMidYMax meet"
      className={`block w-full overflow-visible ${className}`}
      aria-hidden="true"
    >
      <g fill="#27496A">
        <path d="M28 84V64L48 49L68 64V84ZM88 84V40H124V84ZM220 84V50H268V84Z" />
      </g>
      <g fill="#A9D3E8">
        {windows.map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={h}
            className="window-light"
            style={{ animationDelay: `${(i * 0.7) % 4}s` }}
          />
        ))}
      </g>
      <g fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round">
        <path className="wifi-arc" d="M238 40Q244 35 250 40" />
        <path className="wifi-arc" style={{ animationDelay: "0.4s" }} d="M232 34Q244 24 256 34" />
      </g>
      <circle cx="244" cy="45" r="2.3" fill="#FFFFFF" />
      <path d="M220 56h-6v2h6zM202 59l15-6 2 6-14 6z" fill="#FFFFFF" />
      <path d={CABLE} pathLength={1} className="cable-draw" fill="none" stroke="#5CD0F5" strokeWidth="2.2" strokeLinejoin="round" />
      <path d={CABLE} pathLength={1} className="cable-pulse" fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  );
}
