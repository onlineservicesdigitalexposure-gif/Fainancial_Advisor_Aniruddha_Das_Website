import { useState, useId } from 'react';
import { motion } from 'framer-motion';
import { formatINR, formatINRCompact } from '../../utils/finance';

export function WealthSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatValue,
  helperText,
  unitSuffix = '',
}) {
  const sliderId = useId();
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={sliderId} className="text-sm font-semibold text-navy">
          {label}
        </label>

        <motion.span
          key={value}
          initial={{ scale: 0.96, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.16 }}
          className="tabular-nums rounded-lg border border-gold/50 bg-navy/5 px-3 py-1 text-sm font-bold text-navy"
        >
          {formatValue ? formatValue(value) : `${value}${unitSuffix}`}
        </motion.span>
      </div>

      <div className="relative flex h-6 items-center">
        <div className="pointer-events-none absolute right-0 left-0 h-1.5 rounded-full bg-slate-200" />
        <motion.div
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 280, damping: 30 }}
          className="pointer-events-none absolute left-0 h-1.5 rounded-full bg-gradient-to-r from-navy to-gold"
        />
        <input
          id={sliderId}
          type="range"
          className="wealth-slider relative z-10 m-0"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      </div>

      <div className="flex justify-between text-xs text-slate-500">
        <span>{formatValue ? formatValue(min) : `${min}${unitSuffix}`}</span>
        {helperText && <span>{helperText}</span>}
        <span>{formatValue ? formatValue(max) : `${max}${unitSuffix}`}</span>
      </div>
    </div>
  );
}

export function CorpusDonutChart({
  invested,
  returns,
  totalLabel = 'Projected Corpus',
  totalValue,
}) {
  const safeTotal = Math.max(1, invested + Math.max(0, returns));
  const investedPct = Math.min(100, Math.max(0, (invested / safeTotal) * 100));
  const returnsPct = 100 - investedPct;

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const returnsArc = (returnsPct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative h-[172px] w-[172px]">
        <svg viewBox="0 0 160 160" width="172" height="172" role="img" aria-label="Invested vs returns chart">
          <circle cx="80" cy="80" r={radius} fill="none" stroke="#0B192C" strokeWidth="16" />
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#C59B27"
            strokeWidth="16"
            strokeLinecap="butt"
            strokeDasharray={`${circumference}`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - returnsArc }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            transform="rotate(-90 80 80)"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="text-[0.65rem] font-bold uppercase tracking-wider text-slate-500">
            {totalLabel}
          </span>
          <span className="tabular-nums mt-0.5 font-serif text-xl font-bold text-navy">
            {formatINRCompact(totalValue)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-navy" />
          <span>Invested ({investedPct.toFixed(0)}%)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-sm bg-gold" />
          <span>Est. Gain ({returnsPct.toFixed(0)}%)</span>
        </div>
      </div>
    </div>
  );
}

export function WealthTrajectoryChart({ series }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!series || series.length === 0) return null;

  const maxVal = Math.max(...series.map((d) => d.totalValue), 1);
  const width = 620;
  const height = 240;
  const padLeft = 10;
  const padRight = 10;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const activePoint =
    hoveredIdx !== null && series[hoveredIdx]
      ? series[hoveredIdx]
      : series[series.length - 1];

  const barSlot = plotW / series.length;
  const barWidth = Math.max(5, Math.min(26, barSlot * 0.64));

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-background-light px-4 py-2.5 text-xs">
        <span className="font-bold text-navy">Year {activePoint.year} Snapshot</span>
        <div className="tabular-nums flex flex-wrap gap-4 text-slate-600">
          <span>
            Invested: <strong className="text-navy">{formatINR(activePoint.invested)}</strong>
          </span>
          <span>
            Value: <strong className="text-gold">{formatINR(activePoint.totalValue)}</strong>
          </span>
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="block h-auto w-full min-w-[320px]"
          onMouseLeave={() => setHoveredIdx(null)}
          role="img"
          aria-label="Year by year wealth growth projection chart"
        >
          {[0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padTop + plotH * (1 - ratio);
            return (
              <line
                key={ratio}
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
            );
          })}

          {series.map((point, idx) => {
            const xCenter = padLeft + barSlot * idx + barSlot / 2;
            const x = xCenter - barWidth / 2;
            const totalH = (point.totalValue / maxVal) * plotH;
            const investedH = (point.invested / maxVal) * plotH;
            const totalY = padTop + plotH - totalH;
            const investedY = padTop + plotH - investedH;
            const isHovered = hoveredIdx === idx;
            const showTick =
              series.length <= 12 ||
              idx === 0 ||
              idx === series.length - 1 ||
              (idx + 1) % Math.ceil(series.length / 6) === 0;

            return (
              <g
                key={point.year}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                <rect
                  x={padLeft + barSlot * idx}
                  y={padTop}
                  width={barSlot}
                  height={plotH + padBottom}
                  fill="transparent"
                />

                <motion.rect
                  x={x}
                  rx={3}
                  width={barWidth}
                  initial={false}
                  animate={{ y: totalY, height: Math.max(2, totalH) }}
                  transition={{ duration: 0.25 }}
                  fill={isHovered ? '#E5C158' : '#C59B27'}
                  opacity={hoveredIdx === null || isHovered ? 0.95 : 0.6}
                />

                <motion.rect
                  x={x}
                  rx={2}
                  width={barWidth}
                  initial={false}
                  animate={{ y: investedY, height: Math.max(2, investedH) }}
                  transition={{ duration: 0.25 }}
                  fill="#0B192C"
                  opacity={hoveredIdx === null || isHovered ? 1 : 0.72}
                />

                {showTick && (
                  <text
                    x={xCenter}
                    y={height - 8}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="#64748B"
                    fontWeight={isHovered ? '700' : '500'}
                  >
                    Y{point.year}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
