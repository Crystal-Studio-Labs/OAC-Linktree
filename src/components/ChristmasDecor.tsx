import React from 'react';

const BULBS = [
  { color: '#D91515', glow: 'rgba(217, 21, 21, 0.85)', delay: '0s' },
  { color: '#F3B334', glow: 'rgba(243, 179, 52, 0.85)', delay: '0.4s' },
  { color: '#22C55E', glow: 'rgba(34, 197, 94, 0.85)', delay: '0.8s' },
  { color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.85)', delay: '1.2s' },
  { color: '#D91515', glow: 'rgba(217, 21, 21, 0.85)', delay: '0.6s' },
  { color: '#F3B334', glow: 'rgba(243, 179, 52, 0.85)', delay: '1.0s' },
  { color: '#22C55E', glow: 'rgba(34, 197, 94, 0.85)', delay: '0.2s' },
  { color: '#F472B6', glow: 'rgba(244, 114, 182, 0.75)', delay: '1.4s' },
  { color: '#F3B334', glow: 'rgba(243, 179, 52, 0.85)', delay: '0.3s' },
  { color: '#D91515', glow: 'rgba(217, 21, 21, 0.85)', delay: '0.9s' },
  { color: '#22C55E', glow: 'rgba(34, 197, 94, 0.85)', delay: '1.1s' },
  { color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.85)', delay: '0.5s' },
  { color: '#D91515', glow: 'rgba(217, 21, 21, 0.85)', delay: '1.3s' },
  { color: '#F3B334', glow: 'rgba(243, 179, 52, 0.85)', delay: '0.7s' },
];

/**
 * Festive Christmas & New Year 2027 decoration overlay:
 * - Twinkling LED fairy lights draped along the top edge
 * - Subtle corner pine & holly berry sprigs
 * - Hanging bauble accents on wider screens
 * Non-interactive (pointer-events-none) so clicks pass straight through.
 */
export default function ChristmasDecor() {
  return (
    <div className="fixed inset-x-0 top-0 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
      {/* Subtle dark green pine wire across top */}
      <svg
        className="w-full h-7 block"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
      >
        <path
          d="M0,4 Q75,20 150,4 T300,4 T450,4 T600,4 T750,4 T900,4 T1050,4 T1200,4"
          fill="none"
          stroke="rgba(22, 101, 52, 0.75)"
          strokeWidth="2.5"
        />
      </svg>

      {/* Twinkling fairy light bulbs */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-around px-2 sm:px-6">
        {BULBS.map((bulb, i) => (
          <div
            key={i}
            className="flex flex-col items-center"
            style={{
              marginTop: i % 2 === 0 ? '4px' : '11px',
            }}
          >
            <span className="w-[3px] h-[5px] bg-[#1f2937] rounded-t-[1px]" />
            <span
              className="w-2.5 h-3.5 sm:w-3 sm:h-4 rounded-full fairy-bulb"
              style={
                {
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 8px ${bulb.glow}, 0 0 16px ${bulb.glow}`,
                  animationDelay: bulb.delay,
                } as React.CSSProperties
              }
            />
          </div>
        ))}
      </div>

      {/* Top-Left Corner Holly & Pine Sprig */}
      <div className="hidden sm:block fixed top-4 left-3 opacity-85">
        <svg width="72" height="54" viewBox="0 0 72 54" fill="none">
          <path d="M4 12 C18 2, 34 8, 42 20 C28 24, 14 22, 4 12 Z" fill="#15803D" />
          <path d="M6 26 C22 18, 36 26, 40 40 C26 42, 12 36, 6 26 Z" fill="#166534" />
          <path d="M22 6 C36 0, 50 6, 56 18 C44 20, 30 16, 22 6 Z" fill="#16A34A" opacity="0.85" />
          <circle cx="20" cy="20" r="5" fill="#D91515" />
          <circle cx="27" cy="24" r="4.5" fill="#EF4444" />
          <circle cx="19" cy="28" r="4.2" fill="#B91C1C" />
          <circle cx="18.5" cy="18.5" r="1.4" fill="rgba(255,255,255,0.6)" />
        </svg>
      </div>

      {/* Top-Right Corner Holly & Pine Sprig */}
      <div className="hidden sm:block fixed top-4 right-3 opacity-85 -scale-x-100">
        <svg width="72" height="54" viewBox="0 0 72 54" fill="none">
          <path d="M4 12 C18 2, 34 8, 42 20 C28 24, 14 22, 4 12 Z" fill="#15803D" />
          <path d="M6 26 C22 18, 36 26, 40 40 C26 42, 12 36, 6 26 Z" fill="#166534" />
          <path d="M22 6 C36 0, 50 6, 56 18 C44 20, 30 16, 22 6 Z" fill="#16A34A" opacity="0.85" />
          <circle cx="20" cy="20" r="5" fill="#D91515" />
          <circle cx="27" cy="24" r="4.5" fill="#EF4444" />
          <circle cx="19" cy="28" r="4.2" fill="#B91C1C" />
          <circle cx="18.5" cy="18.5" r="1.4" fill="rgba(255,255,255,0.6)" />
        </svg>
      </div>

      {/* Hanging Festive Baubles (desktop/tablet edges only) */}
      <div className="hidden md:flex fixed top-6 left-20 flex-col items-center ornament-sway origin-top">
        <div className="w-px h-10 bg-gradient-to-b from-[#F3B334]/70 to-[#F3B334]" />
        <div className="w-2.5 h-1.5 bg-[#F3B334] rounded-t-[2px]" />
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#EF4444] via-[#D91515] to-[#7F1D1D] shadow-[0_0_14px_rgba(217,21,21,0.55)] relative">
          <span className="absolute top-1 left-1.5 w-1.5 h-1.5 rounded-full bg-white/50" />
        </div>
      </div>

      <div
        className="hidden md:flex fixed top-6 right-20 flex-col items-center ornament-sway origin-top"
        style={{ animationDelay: '1.1s' }}
      >
        <div className="w-px h-14 bg-gradient-to-b from-[#F3B334]/70 to-[#F3B334]" />
        <div className="w-2.5 h-1.5 bg-[#F3B334] rounded-t-[2px]" />
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FDE047] via-[#F3B334] to-[#B45309] shadow-[0_0_14px_rgba(243,179,52,0.55)] relative">
          <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/60" />
        </div>
      </div>
    </div>
  );
}
