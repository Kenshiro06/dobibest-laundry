interface LogoProps {
  size?: number;
  variant?: "icon-only" | "full" | "white";
  className?: string;
}

export function Logo({ size = 40, variant = "full", className = "" }: LogoProps) {
  const iconOnly = variant === "icon-only";
  const isWhite = variant === "white";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Colorful Washing Machine Logo */}
      <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Gradients */}
          <linearGradient id="machineBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: isWhite ? "#FFFFFF" : "#1E8F5A", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: isWhite ? "#E0E0E0" : "#0F5D3E", stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id="doorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#E3F2FD", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#BBDEFB", stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#4FC3F7", stopOpacity: 0.8 }} />
            <stop offset="50%" style={{ stopColor: "#29B6F6", stopOpacity: 0.6 }} />
            <stop offset="100%" style={{ stopColor: "#03A9F4", stopOpacity: 0.9 }} />
          </linearGradient>
          
          <linearGradient id="controlPanel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: "#AEE8C4", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#81C784", stopOpacity: 1 }} />
          </linearGradient>
          
          <linearGradient id="sparkle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#FFD54F", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#FFC107", stopOpacity: 1 }} />
          </linearGradient>
          
          <radialGradient id="glassShine" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "#FFFFFF", stopOpacity: 0.8 }} />
            <stop offset="50%" style={{ stopColor: "#FFFFFF", stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: "#FFFFFF", stopOpacity: 0 }} />
          </radialGradient>
          
          <filter id="shadow">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.3"/>
          </filter>
          
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background Circle */}
        <circle cx="60" cy="60" r="56" fill={isWhite ? "rgba(255,255,255,0.15)" : "rgba(30,143,90,0.1)"} />
        <circle cx="60" cy="60" r="52" fill="none" stroke={isWhite ? "rgba(255,255,255,0.3)" : "rgba(30,143,90,0.2)"} strokeWidth="2" />
        
        {/* Washing Machine Body */}
        <g filter="url(#shadow)">
          {/* Main Body */}
          <rect x="30" y="25" width="60" height="70" rx="8" 
                fill="url(#machineBody)" 
                stroke={isWhite ? "rgba(255,255,255,0.4)" : "rgba(15,93,62,0.3)"} 
                strokeWidth="2" />
          
          {/* Inner Body Highlight */}
          <rect x="33" y="28" width="54" height="64" rx="6" 
                fill="none" 
                stroke={isWhite ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.2)"} 
                strokeWidth="1" 
                opacity="0.5" />
          
          {/* Control Panel - Colorful */}
          <rect x="35" y="32" width="50" height="10" rx="3" 
                fill="url(#controlPanel)" 
                stroke={isWhite ? "rgba(255,255,255,0.4)" : "#66BB6A"} 
                strokeWidth="1" />
          
          {/* Control Buttons - Different Colors */}
          <circle cx="42" cy="37" r="2" fill="#FF5252" opacity="0.9" />
          <circle cx="42" cy="37" r="1" fill="#FF8A80" />
          
          <circle cx="50" cy="37" r="2" fill="#FFEB3B" opacity="0.9" />
          <circle cx="50" cy="37" r="1" fill="#FFF59D" />
          
          <circle cx="58" cy="37" r="2" fill="#4CAF50" opacity="0.9" />
          <circle cx="58" cy="37" r="1" fill="#81C784" />
          
          {/* Digital Display */}
          <rect x="65" y="34" width="16" height="6" rx="1.5" fill="#263238" opacity="0.8" />
          <text x="73" y="39" fill="#4FC3F7" fontSize="4" fontFamily="monospace" textAnchor="middle" fontWeight="bold">88:88</text>
          
          {/* Washing Machine Door/Window - Blue Tinted Glass */}
          <circle cx="60" cy="65" r="22" 
                  fill="url(#doorGrad)" 
                  stroke={isWhite ? "rgba(255,255,255,0.5)" : "#90CAF9"} 
                  strokeWidth="3" />
          
          {/* Glass Shine Effect */}
          <circle cx="55" cy="60" r="22" fill="url(#glassShine)" opacity="0.4" />
          
          {/* Door Inner Ring - Chrome Effect */}
          <circle cx="60" cy="65" r="18" 
                  fill="none" 
                  stroke="#B0BEC5" 
                  strokeWidth="1.5" 
                  opacity="0.8" />
          
          {/* Water/Bubbles Inside Machine - Multiple Blue Shades */}
          <g opacity="0.9">
            {/* Large Bubble - Cyan */}
            <circle cx="52" cy="62" r="5" fill="#4FC3F7" opacity="0.7" filter="url(#glow)" />
            <circle cx="51" cy="60" r="2" fill="#B3E5FC" opacity="0.8" />
            
            {/* Medium Bubble - Light Blue */}
            <circle cx="65" cy="68" r="4" fill="#29B6F6" opacity="0.7" filter="url(#glow)" />
            <circle cx="64" cy="67" r="1.5" fill="#E1F5FE" opacity="0.8" />
            
            {/* Small Bubble - Sky Blue */}
            <circle cx="58" cy="72" r="3" fill="#03A9F4" opacity="0.6" filter="url(#glow)" />
            <circle cx="57.5" cy="71" r="1" fill="#B3E5FC" opacity="0.9" />
            
            {/* Tiny Bubbles */}
            <circle cx="68" cy="60" r="2.5" fill="#81D4FA" opacity="0.7" />
            <circle cx="67.5" cy="59.5" r="0.8" fill="#E1F5FE" />
            
            <circle cx="55" cy="70" r="2" fill="#4FC3F7" opacity="0.6" />
            <circle cx="54.5" cy="69.5" r="0.6" fill="#B3E5FC" />
            
            {/* Water Swirl Effect */}
            <path d="M 60,65 Q 55,60 50,65 Q 55,70 60,65 Z" 
                  fill="url(#waterGrad)" 
                  opacity="0.3" />
          </g>
          
          {/* Door Handle */}
          <rect x="85" y="63" width="3" height="12" rx="1.5" 
                fill="#78909C" 
                stroke="#546E7A" 
                strokeWidth="0.5" />
          <circle cx="86.5" cy="69" r="1.5" fill="#B0BEC5" />
        </g>
        
        {/* Sparkles Around Machine - Golden */}
        <g filter="url(#glow)">
          {/* Top Right Sparkle */}
          <path d="M 95,35 L 97,37 L 99,35 L 97,33 Z" fill="url(#sparkle)" />
          <line x1="97" y1="30" x2="97" y2="40" stroke="#FFD54F" strokeWidth="2" strokeLinecap="round" />
          <line x1="92" y1="35" x2="102" y2="35" stroke="#FFD54F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="97" cy="35" r="1.5" fill="#FFF9C4" />
          
          {/* Bottom Left Sparkle */}
          <path d="M 23,80 L 25,82 L 27,80 L 25,78 Z" fill="url(#sparkle)" />
          <line x1="25" y1="75" x2="25" y2="85" stroke="#FFC107" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="80" x2="30" y2="80" stroke="#FFC107" strokeWidth="2" strokeLinecap="round" />
          <circle cx="25" cy="80" r="1.5" fill="#FFF9C4" />
          
          {/* Small Sparkles */}
          <circle cx="100" cy="60" r="2.5" fill="#FFE082" />
          <circle cx="100.5" cy="59.5" r="1" fill="#FFF9C4" />
          
          <circle cx="20" cy="50" r="2.5" fill="#FFD54F" />
          <circle cx="20.5" cy="49.5" r="1" fill="#FFF9C4" />
          
          <circle cx="95" cy="85" r="2" fill="#FFECB3" opacity="0.9" />
          <circle cx="25" cy="30" r="2" fill="#FFE082" opacity="0.9" />
        </g>
        
        {/* Decorative Corner Accents */}
        <circle cx="60" cy="60" r="54" fill="none" stroke={isWhite ? "rgba(255,255,255,0.2)" : "#1E8F5A"} strokeWidth="0.5" strokeDasharray="3 3" opacity="0.5" />
      </svg>

      {/* Text Logo */}
      {!iconOnly && (
        <div>
          <div style={{ 
            fontFamily: "var(--font-display)", 
            fontWeight: 800, 
            color: isWhite ? "white" : "#0F5D3E", 
            fontSize: size * 0.45, 
            lineHeight: 1,
            letterSpacing: "0.03em",
            textShadow: isWhite ? "0 2px 8px rgba(0,0,0,0.2)" : "none"
          }}>
            DOBIBEST
          </div>
          <div style={{ 
            fontSize: size * 0.2, 
            color: isWhite ? "rgba(255,255,255,0.85)" : "#1E8F5A", 
            letterSpacing: "0.08em",
            fontWeight: 600,
            marginTop: "2px"
          }}>
            Pusat Dobi & Cucian Kering
          </div>
        </div>
      )}
    </div>
  );
}
