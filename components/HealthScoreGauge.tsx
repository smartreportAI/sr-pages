import React from 'react';
export function HealthScoreGauge({ score }: { score: number }) {
    const r = 50;
    const cx = 60;
    const cy = 60;
    const circ = 2 * Math.PI * r;
    const arcLen = (240 / 360) * circ;
    const gapLen = circ - arcLen;
    const fillLen = (score / 100) * arcLen;
    const fillGap = circ - fillLen;

    const scoreColor =
        score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";
    const scoreLabel =
        score >= 80 ? "Healthy" : score >= 60 ? "Monitor" : "Attention";

    return (
        <div className="relative flex-shrink-0" style={{ width: "150px", height: "150px" }}>
            <svg viewBox="0 0 120 120" className="w-full h-full" style={{ transform: "rotate(-210deg)" }}>
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${arcLen} ${gapLen}`}
                />
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={scoreColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${fillLen} ${fillGap}`}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div style={{ fontSize: "32px", fontWeight: 800, color: scoreColor, lineHeight: 1 }}>
                    {score}
                </div>
                <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>/ 100</div>
                <div
                    className="mt-1 px-2 py-0.5 rounded-full"
                    style={{ fontSize: "10px", fontWeight: 700, color: scoreColor, backgroundColor: `${scoreColor}18` }}
                >
                    {scoreLabel}
                </div>
            </div>
        </div>
    );
}
