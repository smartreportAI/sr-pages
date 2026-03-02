import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeHorizontal({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const minPercent = ((min - absMin) / totalRange) * 100;
    const maxPercent = ((max - absMin) / totalRange) * 100;

    const isNormal = value >= min && value <= max;
    const valueColor = isNormal ? 'text-emerald-500' : (value < min ? 'text-amber-500' : 'text-rose-500');

    return (
        <div className="w-full font-sans">
            <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-semibold text-slate-800">{label}</span>
                <div className="text-right">
                    <span className={`text-xl font-bold ${valueColor}`}>{value.toFixed(1)}</span>
                    <span className="text-xs text-slate-500 ml-1">{unit}</span>
                </div>
            </div>

            <div className="relative h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                {/* Normal Zone Indicator */}
                <div
                    className="absolute top-0 bottom-0 bg-emerald-100/50"
                    style={{ left: `${minPercent}%`, width: `${maxPercent - minPercent}%` }}
                />

                {/* Bar */}
                <div
                    className={`absolute top-0 left-0 h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r ${isNormal ? 'from-emerald-400 to-emerald-500' : (value < min ? 'from-amber-400 to-amber-500' : 'from-rose-400 to-rose-500')}`}
                    style={{ width: `${percentage}%` }}
                />
            </div>

            <div className="relative mt-2 text-xs text-slate-400 font-medium">
                <span className="absolute transform -translate-x-1/2" style={{ left: `${minPercent}%` }}>{min}</span>
                <span className="absolute transform -translate-x-1/2" style={{ left: `${maxPercent}%` }}>{max}</span>
            </div>
        </div>
    );
}
