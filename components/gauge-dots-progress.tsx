import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeDotsProgress({ label, value, min, max, unit }: GaugeProps) {
    const totalDots = 12;

    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const activeDots = Math.round((percentage / 100) * totalDots);

    const isNormal = value >= min && value <= max;
    const dotColorClass = isNormal ? 'bg-emerald-500' : (value < min ? 'bg-amber-400' : 'bg-rose-500');

    return (
        <div className="w-full">
            <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-semibold text-slate-800 uppercase tracking-wide">{label}</span>
                <div className="text-xs font-bold text-slate-900">
                    {value.toFixed(1)} <span className="text-slate-500 font-normal lowercase">{unit}</span>
                </div>
            </div>

            <div className="flex justify-between gap-1">
                {Array.from({ length: totalDots }).map((_, i) => (
                    <div
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${i < activeDots ? dotColorClass + ' scale-110 shadow-sm' : 'bg-slate-200'} `}
                    />
                ))}
            </div>

            <div className="flex justify-between mt-1 text-[9px] text-slate-400 mt-2">
                <span>Normal: {min}</span>
                <span>{max}</span>
            </div>
        </div>
    );
}
