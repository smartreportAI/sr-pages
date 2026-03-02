import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeVertical({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const minPercent = ((min - absMin) / totalRange) * 100;
    const maxPercent = ((max - absMin) / totalRange) * 100;

    const isNormal = value >= min && value <= max;
    const barColor = isNormal ? 'bg-emerald-500' : (value < min ? 'bg-amber-500' : 'bg-rose-500');
    const textColor = isNormal ? 'text-emerald-600' : (value < min ? 'text-amber-600' : 'text-rose-600');

    return (
        <div className="flex flex-col items-center justify-end font-sans">
            <div className="text-center mb-3">
                <div className={`text-lg font-bold ${textColor}`}>{value.toFixed(1)}</div>
                <div className="text-[10px] text-slate-500">{unit}</div>
            </div>

            <div className="relative w-8 h-40 bg-slate-100 rounded-full flex items-end overflow-hidden shadow-inner">
                {/* Normal Zone */}
                <div
                    className="absolute w-full bg-emerald-100/40 z-0"
                    style={{ bottom: `${minPercent}%`, height: `${maxPercent - minPercent}%` }}
                />

                {/* Value Bar */}
                <div
                    className={`w-full ${barColor} transition-all duration-700 rounded-full z-10 shadow-sm`}
                    style={{ height: `${percentage}%` }}
                />

                {/* Markers */}
                <div className="absolute w-2 h-px bg-slate-400 z-20 left-0" style={{ bottom: `${minPercent}%` }} />
                <div className="absolute w-2 h-px bg-slate-400 z-20 left-0" style={{ bottom: `${maxPercent}%` }} />
            </div>

            <div className="mt-3 text-xs font-semibold text-slate-700 w-20 text-center truncate">{label}</div>
        </div>
    );
}
