interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'w-11 h-11' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Siam Feed & Food S&F Logo"
    >
      <circle cx="50" cy="50" r="46" fill="#FDE047" stroke="#DC2626" strokeWidth="4" />
      <text
        x="50"
        y="61"
        textAnchor="middle"
        fill="#DC2626"
        fontFamily="serif"
        fontWeight="700"
        fontSize="36"
        letterSpacing="-1"
      >
        S&amp;F
      </text>
    </svg>
  );
}
