const SIZES = {
  xs: [20, 27],
  sm: [24, 32],
  md: [36, 48],
  lg: [54, 72],
};

export default function MotoPrimeLogo({ size = 'md', className = '' }) {
  const [w, h] = SIZES[size] || SIZES.md;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 36 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Headlight outer ring */}
      <circle cx="18" cy="9" r="7.5" stroke="var(--accent)" strokeWidth="1.5"/>
      {/* Headlight dim inner ring */}
      <circle cx="18" cy="9" r="5.5" stroke="var(--accent)" strokeWidth="0.5" opacity="0.3"/>
      {/* Headlight bright core */}
      <circle cx="18" cy="9" r="3.5" fill="var(--accent)"/>

      {/* Left handlebar */}
      <path d="M14 16.5 C10 16 6.5 16.5 3.5 18" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Left grip cap */}
      <rect x="1.5" y="15" width="3" height="6" rx="1.5" fill="var(--accent)"/>

      {/* Right handlebar */}
      <path d="M22 16.5 C26 16 29.5 16.5 32.5 18" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Right grip cap */}
      <rect x="31.5" y="15" width="3" height="6" rx="1.5" fill="var(--accent)"/>

      {/* Left fork */}
      <line x1="14" y1="17" x2="11" y2="31.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Right fork */}
      <line x1="22" y1="17" x2="25" y2="31.5" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round"/>

      {/* Front fender (crossmember) */}
      <path d="M11.5 27 C13.5 25 22.5 25 24.5 27" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" opacity="0.55"/>

      {/* Wheel outer */}
      <circle cx="18" cy="40" r="8" stroke="var(--accent)" strokeWidth="1.5"/>
      {/* Spokes */}
      <line x1="18" y1="32" x2="18" y2="48" stroke="var(--accent)" strokeWidth="0.75" opacity="0.4"/>
      <line x1="10" y1="40" x2="26" y2="40" stroke="var(--accent)" strokeWidth="0.75" opacity="0.4"/>
      <line x1="12.3" y1="34.3" x2="23.7" y2="45.7" stroke="var(--accent)" strokeWidth="0.75" opacity="0.4"/>
      <line x1="12.3" y1="45.7" x2="23.7" y2="34.3" stroke="var(--accent)" strokeWidth="0.75" opacity="0.4"/>
      {/* Hub */}
      <circle cx="18" cy="40" r="2.5" fill="var(--accent)"/>
    </svg>
  );
}
