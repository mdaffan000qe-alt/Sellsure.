import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface TrustScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  animated?: boolean;
}

export default function TrustScoreRing({ score, size = 120, strokeWidth = 8, showLabel = true, animated = true }: TrustScoreRingProps) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (displayScore / 100) * circumference;
  const offset = circumference - progress;

  const getColor = (s: number) => {
    if (s >= 90) return '#16A34A';
    if (s >= 70) return '#2563EB';
    if (s >= 50) return '#F97316';
    return '#EF4444';
  };

  const getLabel = (s: number) => {
    if (s >= 90) return 'Excellent';
    if (s >= 70) return 'Good';
    if (s >= 50) return 'Average';
    return 'Low';
  };

  const getBgColor = (s: number) => {
    if (s >= 90) return 'rgba(22, 163, 74, 0.1)';
    if (s >= 70) return 'rgba(37, 99, 235, 0.1)';
    if (s >= 50) return 'rgba(249, 115, 22, 0.1)';
    return 'rgba(239, 68, 68, 0.1)';
  };

  useEffect(() => {
    if (!animated) return;
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [score, animated]);

  return (
    <motion.div
      initial={animated ? { scale: 0.8, opacity: 0 } : undefined}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex flex-col items-center gap-2"
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getBgColor(score)}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.5s ease-out',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-bold"
            style={{
              fontSize: size * 0.28,
              color: getColor(score),
              lineHeight: 1,
            }}
          >
            {displayScore}
          </span>
          <span
            className="text-text-tertiary font-medium"
            style={{ fontSize: size * 0.1 }}
          >
            / 100
          </span>
        </div>
      </div>
      {showLabel && (
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full"
          style={{
            color: getColor(score),
            backgroundColor: getBgColor(score),
          }}
        >
          {getLabel(score)}
        </span>
      )}
    </motion.div>
  );
}
