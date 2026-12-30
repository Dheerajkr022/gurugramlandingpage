import React from 'react';

const baseProps = (size = 20, strokeWidth = 1.5, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  className,
  'aria-hidden': 'true',
});

export function IconArrowRight({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.75, className)}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export function IconArrowLeft({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.75, className)}>
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="11 6 5 12 11 18" />
    </svg>
  );
}

export function IconDownload({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.75, className)}>
      <line x1="12" y1="4" x2="12" y2="16" />
      <polyline points="7 11 12 16 17 11" />
      <line x1="5" y1="20" x2="19" y2="20" />
    </svg>
  );
}

export function IconPhone({ size = 15, className = '' }) {
  return (
    <svg {...baseProps(size, 1.75, className)}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function IconUser({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.8-3.6 5-5 8-5s6.2 1.4 8 5" />
    </svg>
  );
}

export function IconMail({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3 7 12 13 21 7" />
    </svg>
  );
}

export function IconLeaf({ size = 24, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}

export function IconBuilding({ size = 24, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <rect x="4" y="3" width="10" height="18" rx="1" />
      <rect x="14" y="9" width="6" height="12" rx="1" />
      <line x1="7" y1="7" x2="11" y2="7" />
      <line x1="7" y1="11" x2="11" y2="11" />
      <line x1="7" y1="15" x2="11" y2="15" />
      <line x1="2" y1="21" x2="22" y2="21" />
    </svg>
  );
}

export function IconGem({ size = 24, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <polygon points="6 3 18 3 22 9 12 21 2 9 6 3" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <polyline points="12 21 8.5 9 10 3" />
      <polyline points="12 21 15.5 9 14 3" />
    </svg>
  );
}

export function IconArea({ size = 22, className = '' }) {
  return (
    <svg {...baseProps(size, 1.45, className)}>
      <polygon points="4 18 9 7 20 12 16 20 4 18" />
      <line x1="4" y1="18" x2="20" y2="12" />
    </svg>
  );
}

export function IconBed({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, 1.5, className)}>
      <path d="M3 17v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5" />
      <path d="M5 10V7a1 1 0 0 1 1-1h5v4" />
      <path d="M13 10V6h5a1 1 0 0 1 1 1v3" />
      <line x1="2" y1="17" x2="22" y2="17" />
      <line x1="4" y1="17" x2="4" y2="20" />
      <line x1="20" y1="17" x2="20" y2="20" />
    </svg>
  );
}

export function IconFlex({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, 1.5, className)}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="12" y1="12" x2="12" y2="20" />
    </svg>
  );
}

export function IconPool({ size = 26, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <path d="M3 18c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
      <path d="M3 14c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0" />
      <path d="M8 12V6a2 2 0 0 1 4 0" />
      <path d="M14 12V6a2 2 0 0 1 4 0" />
      <line x1="8" y1="9" x2="14" y2="9" />
    </svg>
  );
}

export function IconDumbbell({ size = 26, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <line x1="7" y1="12" x2="17" y2="12" />
      <rect x="4" y="8" width="3" height="8" rx="1" />
      <rect x="17" y="8" width="3" height="8" rx="1" />
      <line x1="2" y1="10" x2="2" y2="14" />
      <line x1="22" y1="10" x2="22" y2="14" />
    </svg>
  );
}

export function IconPlay({ size = 26, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <circle cx="9" cy="6" r="2" />
      <path d="M6 19l2-7 3 2 2 5" />
      <path d="M14 10l4 8" />
      <path d="M12 18h9" />
      <circle cx="17" cy="6" r="1.8" />
    </svg>
  );
}

export function IconClub({ size = 26, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <path d="M3 10l9-6 9 6" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
}

export function IconShield({ size = 26, className = '' }) {
  return (
    <svg {...baseProps(size, 1.4, className)}>
      <path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z" />
      <polyline points="9 12 11.2 14.2 15.5 10" />
    </svg>
  );
}

export function IconPin({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="2.8" />
    </svg>
  );
}

export function IconRoad({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <line x1="4" y1="20" x2="9" y2="4" />
      <line x1="20" y1="20" x2="15" y2="4" />
      <line x1="12" y1="6" x2="12" y2="8" />
      <line x1="12" y1="12" x2="12" y2="14" />
      <line x1="12" y1="18" x2="12" y2="20" />
    </svg>
  );
}

export function IconPlane({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

export function IconTrain({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <rect x="6" y="3" width="12" height="14" rx="2" />
      <line x1="6" y1="11" x2="18" y2="11" />
      <line x1="9" y1="14" x2="9.01" y2="14" />
      <line x1="15" y1="14" x2="15.01" y2="14" />
      <line x1="8" y1="21" x2="10" y2="17" />
      <line x1="16" y1="21" x2="14" y2="17" />
    </svg>
  );
}

export function IconLock({ size = 18, className = '' }) {
  return (
    <svg {...baseProps(size, 1.75, className)}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export function IconHospital({ size = 16, className = '' }) {
  return (
    <svg {...baseProps(size, 1.6, className)}>
      <rect x="4" y="4" width="16" height="17" rx="1.5" />
      <line x1="12" y1="8" x2="12" y2="14" />
      <line x1="9" y1="11" x2="15" y2="11" />
      <line x1="9" y1="21" x2="9" y2="17" />
      <line x1="15" y1="21" x2="15" y2="17" />
    </svg>
  );
}

/**
 * Clean minimal architectural schematic preview SVG for floor plan cards.
 * Clearly labeled as "Indicative layout schematic" on screen so it is never
 * mistaken for an official engineering drawing.
 */
export function FloorPlanSchematic({ variant = '3bhk' }) {
  if (variant === '3bhk-u') {
    return (
      <svg viewBox="0 0 260 150" fill="none" stroke="#6f735d" strokeWidth="1.2" className="plan-svg" aria-hidden="true">
        <rect x="20" y="18" width="220" height="114" fill="#f7f4ee" stroke="#2f3f38" strokeWidth="1.8" />
        <line x1="90" y1="18" x2="90" y2="132" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="168" y1="18" x2="168" y2="132" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="20" y1="74" x2="90" y2="74" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="168" y1="70" x2="240" y2="70" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="90" y1="92" x2="168" y2="92" stroke="#2f3f38" strokeWidth="1.4" />
        <rect x="96" y="28" width="66" height="40" fill="#e9e2d5" stroke="none" />
        <rect x="28" y="26" width="54" height="40" fill="#efeae0" stroke="none" />
        <rect x="176" y="26" width="56" height="36" fill="#efeae0" stroke="none" />
        <rect x="28" y="82" width="54" height="42" fill="#efeae0" stroke="none" />
        <rect x="176" y="78" width="56" height="46" fill="#efeae0" stroke="none" />
        <rect x="98" y="99" width="62" height="25" fill="#e2e8e4" stroke="none" />
        <text x="129" y="52" textAnchor="middle" fill="#4f5952" fontSize="8" fontFamily="sans-serif">LIVING / DINING</text>
        <text x="55" y="49" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">MASTER</text>
        <text x="204" y="47" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 2</text>
        <text x="55" y="106" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 3</text>
        <text x="204" y="104" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">UTILITY + U</text>
        <text x="129" y="114" textAnchor="middle" fill="#3a4c44" fontSize="7" fontFamily="sans-serif">DECK</text>
      </svg>
    );
  }
  if (variant === '4bhk-u') {
    return (
      <svg viewBox="0 0 260 150" fill="none" stroke="#6f735d" strokeWidth="1.2" className="plan-svg" aria-hidden="true">
        <rect x="14" y="16" width="232" height="118" fill="#f7f4ee" stroke="#2f3f38" strokeWidth="1.8" />
        <line x1="78" y1="16" x2="78" y2="134" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="182" y1="16" x2="182" y2="134" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="14" y1="74" x2="78" y2="74" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="182" y1="68" x2="246" y2="68" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="78" y1="90" x2="182" y2="90" stroke="#2f3f38" strokeWidth="1.4" />
        <line x1="130" y1="90" x2="130" y2="134" stroke="#2f3f38" strokeWidth="1.4" />
        <rect x="85" y="24" width="90" height="58" fill="#e9e2d5" stroke="none" />
        <rect x="21" y="23" width="50" height="44" fill="#efeae0" stroke="none" />
        <rect x="189" y="23" width="50" height="38" fill="#efeae0" stroke="none" />
        <rect x="21" y="81" width="50" height="46" fill="#efeae0" stroke="none" />
        <rect x="189" y="75" width="50" height="52" fill="#efeae0" stroke="none" />
        <rect x="85" y="97" width="38" height="30" fill="#efeae0" stroke="none" />
        <rect x="137" y="97" width="38" height="30" fill="#e2e8e4" stroke="none" />
        <text x="130" y="56" textAnchor="middle" fill="#4f5952" fontSize="8" fontFamily="sans-serif">GREAT ROOM</text>
        <text x="46" y="48" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">MASTER</text>
        <text x="214" y="45" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 2</text>
        <text x="46" y="106" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 3</text>
        <text x="214" y="104" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 4</text>
        <text x="104" y="115" textAnchor="middle" fill="#5e655d" fontSize="6.5" fontFamily="sans-serif">KITCHEN</text>
        <text x="156" y="115" textAnchor="middle" fill="#3a4c44" fontSize="6.5" fontFamily="sans-serif">+ U / DECK</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 150" fill="none" stroke="#6f735d" strokeWidth="1.2" className="plan-svg" aria-hidden="true">
      <rect x="28" y="18" width="204" height="114" fill="#f7f4ee" stroke="#2f3f38" strokeWidth="1.8" />
      <line x1="96" y1="18" x2="96" y2="132" stroke="#2f3f38" strokeWidth="1.4" />
      <line x1="168" y1="18" x2="168" y2="132" stroke="#2f3f38" strokeWidth="1.4" />
      <line x1="28" y1="74" x2="96" y2="74" stroke="#2f3f38" strokeWidth="1.4" />
      <line x1="96" y1="90" x2="168" y2="90" stroke="#2f3f38" strokeWidth="1.4" />
      <rect x="103" y="26" width="58" height="56" fill="#e9e2d5" stroke="none" />
      <rect x="35" y="26" width="54" height="40" fill="#efeae0" stroke="none" />
      <rect x="35" y="82" width="54" height="42" fill="#efeae0" stroke="none" />
      <rect x="175" y="26" width="50" height="98" fill="#efeae0" stroke="none" />
      <rect x="103" y="97" width="58" height="27" fill="#e2e8e4" stroke="none" />
      <text x="132" y="57" textAnchor="middle" fill="#4f5952" fontSize="8" fontFamily="sans-serif">LIVING</text>
      <text x="62" y="49" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">MASTER</text>
      <text x="62" y="106" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 2</text>
      <text x="200" y="78" textAnchor="middle" fill="#5e655d" fontSize="7" fontFamily="sans-serif">BED 3</text>
      <text x="132" y="113" textAnchor="middle" fill="#3a4c44" fontSize="7" fontFamily="sans-serif">KITCHEN</text>
    </svg>
  );
}
