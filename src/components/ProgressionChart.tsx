import React from 'react';

const DATA_POINTS = [
  { level: 'A1', value: 4, label: '4 تعبيرات' },
  { level: 'A2', value: 7, label: '7 تعبيرات' },
  { level: 'B1', value: 11, label: '11 تعبيراً' },
  { level: 'B2', value: 15, label: '15 تعبيراً' },
  { level: 'C1', value: 19, label: '19 تعبيراً' },
  { level: 'C2', value: 23, label: '23 تعبيراً' },
];

export const ProgressionChart: React.FC = () => {
  const width = 680;
  const height = 300;
  const xStart = 88;
  const xEnd = 630;
  const yBottom = 246;
  const yTop = 44;
  const maxVal = 25;

  const coords = DATA_POINTS.map((pt, i) => {
    const x = xStart + (i * (xEnd - xStart)) / (DATA_POINTS.length - 1);
    const y = yBottom - (pt.value / maxVal) * (yBottom - yTop);
    return { ...pt, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const yTicks = [0, 6, 12, 18, 25];

  return (
    <figure className="bg-white border border-slate-200 rounded-2xl p-6">
      <figcaption className="text-sm font-bold text-slate-900 mb-4">
        تدرج كثافة التعبيرات الاصطلاحية والأفعال المركبة عبر المستويات الستة (A1–C2)
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label="رسم بياني يوضح تدرج عدد التعبيرات والأفعال المركبة في كل مستوى من A1 إلى C2"
      >
        {yTicks.map((tick) => {
          const y = yBottom - (tick / maxVal) * (yBottom - yTop);
          return (
            <g key={tick}>
              <line
                x1={xStart}
                y1={y}
                x2={xEnd}
                y2={y}
                stroke={tick === 0 ? '#0f172a' : '#e2e8f0'}
                strokeWidth={tick === 0 ? 1.5 : 1}
              />
              <text
                x={xStart - 14}
                y={y + 4}
                textAnchor="end"
                fontFamily="JetBrains Mono, ui-monospace, monospace"
                fontSize="12"
                fill="#475569"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <polyline
          fill="none"
          stroke="#0f766e"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />

        {coords.map((c) => (
          <g key={c.level}>
            <circle cx={c.x} cy={c.y} r="6" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
            <text
              x={c.x}
              y={c.y - 14}
              textAnchor="middle"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="12"
              fontWeight="700"
              fill="#0f524b"
            >
              {c.value}
            </text>
            <text
              x={c.x}
              y={yBottom + 24}
              textAnchor="middle"
              fontFamily="JetBrains Mono, ui-monospace, monospace"
              fontSize="13"
              fontWeight="700"
              fill="#0f172a"
            >
              {c.level}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
};
