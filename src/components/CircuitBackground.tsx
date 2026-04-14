import { motion } from 'framer-motion';

const CircuitBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <defs>
        {/* Flowing current gradient for horizontal lines */}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <linearGradient key={`flow-h-${i}`} id={`flow-h-${i}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent">
              <animate attributeName="offset" values="-0.3;1" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="hsl(265 85% 65%)">
              <animate attributeName="offset" values="-0.15;1.15" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="hsl(210 80% 70%)">
              <animate attributeName="offset" values="0;1.3" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="transparent">
              <animate attributeName="offset" values="0.15;1.45" dur={`${2.5 + i * 0.4}s`} repeatCount="indefinite" />
            </stop>
          </linearGradient>
        ))}
        {/* Flowing current gradient for vertical lines */}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <linearGradient key={`flow-v-${i}`} id={`flow-v-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="transparent">
              <animate attributeName="offset" values="-0.3;1" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="hsl(265 85% 65%)">
              <animate attributeName="offset" values="-0.15;1.15" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="hsl(210 80% 70%)">
              <animate attributeName="offset" values="0;1.3" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            </stop>
            <stop offset="0%" stopColor="transparent">
              <animate attributeName="offset" values="0.15;1.45" dur={`${3 + i * 0.5}s`} repeatCount="indefinite" />
            </stop>
          </linearGradient>
        ))}
        {/* Glow filters */}
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-strong">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-intense">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Static circuit traces (dim base layer) */}
      {[80, 180, 300, 420, 540].map((y, i) => (
        <line key={`sh-${i}`} x1="0" y1={y} x2="100%" y2={y}
          stroke="hsl(265 85% 60% / 0.06)" strokeWidth="1" />
      ))}
      {[120, 280, 440, 600, 760, 920].map((x, i) => (
        <line key={`sv-${i}`} x1={x} y1="0" x2={x} y2="100%"
          stroke="hsl(265 85% 60% / 0.06)" strokeWidth="1" />
      ))}

      {/* Flowing horizontal traces */}
      {[80, 180, 300, 420, 540].map((y, i) => (
        <line key={`fh-${i}`} x1="0" y1={y} x2="100%" y2={y}
          stroke={`url(#flow-h-${i})`} strokeWidth="1.5" filter="url(#glow)" />
      ))}

      {/* Flowing vertical traces */}
      {[120, 280, 440, 600, 760, 920].map((x, i) => (
        <line key={`fv-${i}`} x1={x} y1="0" x2={x} y2="100%"
          stroke={`url(#flow-v-${i})`} strokeWidth="1.5" filter="url(#glow)" />
      ))}

      {/* Circuit path segments — L-shaped turns */}
      {[
        { d: 'M 120 80 L 280 80 L 280 180', delay: 0 },
        { d: 'M 440 180 L 600 180 L 600 300', delay: 1.2 },
        { d: 'M 760 300 L 920 300 L 920 420', delay: 0.6 },
        { d: 'M 280 420 L 440 420 L 440 540', delay: 1.8 },
        { d: 'M 600 80 L 760 80 L 760 180', delay: 2.4 },
      ].map(({ d, delay }, i) => (
        <g key={`path-${i}`}>
          <path d={d} stroke="hsl(265 85% 60% / 0.08)" strokeWidth="1" fill="none" />
          <motion.path
            d={d} fill="none"
            stroke="hsl(210 80% 65%)" strokeWidth="2"
            strokeLinecap="round"
            filter="url(#glow-strong)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 3,
              delay,
              repeat: Infinity,
              repeatDelay: 1,
              times: [0, 0.4, 0.7, 1],
            }}
          />
        </g>
      ))}

      {/* ============ ANIMATED JUNCTION NODES ============ */}
      {[
        { cx: 120, cy: 80, delay: 0 }, { cx: 280, cy: 80, delay: 0.5 },
        { cx: 280, cy: 180, delay: 1 }, { cx: 440, cy: 180, delay: 1.2 },
        { cx: 600, cy: 180, delay: 1.7 }, { cx: 600, cy: 300, delay: 2.2 },
        { cx: 760, cy: 300, delay: 0.6 }, { cx: 920, cy: 300, delay: 1.1 },
        { cx: 920, cy: 420, delay: 1.6 }, { cx: 280, cy: 420, delay: 1.8 },
        { cx: 440, cy: 420, delay: 2.3 }, { cx: 440, cy: 540, delay: 2.8 },
        { cx: 600, cy: 80, delay: 2.4 }, { cx: 760, cy: 80, delay: 2.9 },
        { cx: 760, cy: 180, delay: 3.4 },
      ].map(({ cx, cy, delay }, i) => (
        <g key={`node-${i}`}>
          {/* Expanding ripple ring 1 */}
          <motion.circle
            cx={cx} cy={cy} r="4"
            fill="none" stroke="hsl(210 80% 65%)"
            strokeWidth="0.5"
            filter="url(#glow-intense)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.5, 2.5, 3.5] }}
            transition={{ duration: 2.5, delay, repeat: Infinity, repeatDelay: 1.5 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          {/* Expanding ripple ring 2 (staggered) */}
          <motion.circle
            cx={cx} cy={cy} r="4"
            fill="none" stroke="hsl(265 85% 65%)"
            strokeWidth="0.5"
            filter="url(#glow-strong)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.6, 0], scale: [0.5, 2, 3] }}
            transition={{ duration: 2.5, delay: delay + 0.4, repeat: Infinity, repeatDelay: 1.5 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          {/* Outer rotating glow ring */}
          <motion.circle
            cx={cx} cy={cy} r="8"
            fill="none"
            stroke="hsl(265 85% 60%)"
            strokeWidth="1"
            strokeDasharray="4 8"
            filter="url(#glow-strong)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0.7, 0], rotate: [0, 360] }}
            transition={{
              opacity: { duration: 3, delay, repeat: Infinity, repeatDelay: 1 },
              rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
            }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          {/* Middle pulsing ring */}
          <motion.circle
            cx={cx} cy={cy} r="5"
            fill="none" stroke="hsl(210 80% 70%)"
            strokeWidth="1.5"
            filter="url(#glow-strong)"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.3, 1.3, 0.3] }}
            transition={{ duration: 2, delay, repeat: Infinity, repeatDelay: 2 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
          {/* Core glowing dot */}
          <motion.circle
            cx={cx} cy={cy} r="3"
            fill="hsl(210 80% 65%)"
            filter="url(#glow-intense)"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 1, 0.2], r: [2, 3.5, 2] }}
            transition={{ duration: 1.5, delay, repeat: Infinity, repeatDelay: 1 }}
          />
          {/* Bright center point */}
          <motion.circle
            cx={cx} cy={cy} r="1.5"
            fill="hsl(0 0% 100%)"
            filter="url(#glow)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.9, 0] }}
            transition={{ duration: 1.5, delay: delay + 0.2, repeat: Infinity, repeatDelay: 1.5 }}
          />
        </g>
      ))}

      {/* Chip / IC package outline in center */}
      <g opacity="0.12">
        <rect x="50%" y="50%" width="120" height="80" rx="4"
          transform="translate(-60, -40)"
          stroke="hsl(265 85% 60%)" strokeWidth="1.5" fill="none" />
        {[-40, -20, 0, 20, 40].map((offset, i) => (
          <g key={`pin-${i}`}>
            <line x1={`calc(50% + ${offset}px)`} y1="calc(50% - 40px)" x2={`calc(50% + ${offset}px)`} y2="calc(50% - 55px)"
              stroke="hsl(265 85% 60%)" strokeWidth="1" />
            <line x1={`calc(50% + ${offset}px)`} y1="calc(50% + 40px)" x2={`calc(50% + ${offset}px)`} y2="calc(50% + 55px)"
              stroke="hsl(265 85% 60%)" strokeWidth="1" />
          </g>
        ))}
      </g>
    </svg>

    {/* Ambient gradient orbs */}
    <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float" />
    <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-secondary/5 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
  </div>
);

export default CircuitBackground;
