import * as React from "react";

interface FallbackPhoneProps {
  height: number;
  name: string;
}

export function FallbackPhone({ height, name }: FallbackPhoneProps) {
  const isDark = name.includes("Black") || name.includes("Midnight") || name.includes("Titanium");
  const isPurple = name.includes("Purple");
  const isPink = name.includes("Pink");
  const body = isDark 
    ? ["#2c2c2e", "#1c1c1e", "#111111"] 
    : isPurple 
    ? ["#3d2b5e", "#2d1b4e", "#1a0a30"] 
    : isPink 
    ? ["#f2a4b5", "#e8849a", "#cc6080"] 
    : ["#e8e8ed", "#d0d0d8", "#b0b0c0"];
    
  return (
    <svg viewBox="0 0 200 380" width="100%" height={height} style={{ display: "block" }}>
      <defs>
        <linearGradient id={`fb${name.replace(/\s+/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={body[0]} />
          <stop offset="50%" stopColor={body[1]} />
          <stop offset="100%" stopColor={body[2]} />
        </linearGradient>
        <linearGradient id={`fs${name.replace(/\s+/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a3a5c" />
          <stop offset="100%" stopColor="#0d1f33" />
        </linearGradient>
        <linearGradient id={`fh${name.replace(/\s+/g, "")}`} x1="0%" y1="0%" x2="30%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="60%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
        <filter id="shadow">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="rgba(0,0,0,0.5)" />
        </filter>
      </defs>
      <rect x="20" y="10" width="160" height="360" rx="28" fill={`url(#fb${name.replace(/\s+/g, "")})`} filter="url(#shadow)" />
      <rect x="24" y="14" width="152" height="352" rx="25" fill="#0a0a0f" />
      <rect x="28" y="30" width="144" height="310" rx="6" fill={`url(#fs${name.replace(/\s+/g, "")})`} />
      <rect x="20" y="10" width="160" height="360" rx="28" fill={`url(#fh${name.replace(/\s+/g, "")})`} />
      <rect x="68" y="18" width="64" height="14" rx="7" fill="#000" />
      <circle cx="125" cy="25" r="4" fill="#1a1a2e" />
      <text x="100" y="165" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="11" fontFamily="sans-serif" fontWeight="600">
        {name.split(" ").slice(0, 3).join(" ")}
      </text>
    </svg>
  );
}

interface FallbackLaptopProps {
  height: number;
  name: string;
}

export function FallbackLaptop({ height, name }: FallbackLaptopProps) {
  const isBlack = name.includes("Black") || name.includes("Space");
  const body = isBlack ? "#2c2c2e" : "#d0d0d8";
  
  return (
    <svg viewBox="0 0 360 260" width="100%" height={height} style={{ display: "block" }}>
      <defs>
        <linearGradient id={`lb${name.replace(/\s+/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isBlack ? "#3c3c3e" : "#e0e0e8"} />
          <stop offset="100%" stopColor={isBlack ? "#1c1c1e" : "#b8b8c0"} />
        </linearGradient>
        <linearGradient id={`ls${name.replace(/\s+/g, "")}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a3a5c" />
          <stop offset="100%" stopColor="#0a1520" />
        </linearGradient>
        <filter id="lsh">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="rgba(0,0,0,0.4)" />
        </filter>
      </defs>
      <rect x="20" y="10" width="320" height="200" rx="8" fill={`url(#lb${name.replace(/\s+/g, "")})`} filter="url(#lsh)" />
      <rect x="26" y="16" width="308" height="188" rx="5" fill="#0a0a0f" />
      <rect x="32" y="22" width="296" height="176" rx="3" fill={`url(#ls${name.replace(/\s+/g, "")})`} />
      <circle cx="180" cy="14" r="3" fill={isBlack ? "#3c3c3e" : "#c0c0c8"} />
      <rect x="0" y="210" width="360" height="28" rx="4" fill={`url(#lb${name.replace(/\s+/g, "")})`} filter="url(#lsh)" />
      <rect x="130" y="210" width="100" height="10" rx="3" fill={isBlack ? "#1c1c1e" : "#b0b0b8"} />
      <text x="180" y="115" textAnchor="middle" fill="rgba(255,255,255,0.2)" fontSize="11" fontFamily="sans-serif" fontWeight="600">
        {name.split(" ").slice(0, 3).join(" ")}
      </text>
    </svg>
  );
}

interface ProductSVGImageProps {
  productId: string | number;
  productName: string;
  category: "iphone" | "laptop";
  height?: number;
}

export function ProductSVGImage({ productName, category, height = 160 }: ProductSVGImageProps) {
  return category === "iphone" ? (
    <FallbackPhone height={height} name={productName} />
  ) : (
    <FallbackLaptop height={height} name={productName} />
  );
}
