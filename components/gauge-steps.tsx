import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeSteps({ label, value, min, max, unit }: GaugeProps) {
    const totalSteps = 10;

    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const activeSteps = Math.round((percentage / 100) * totalSteps);

    const isNormal = value >= min && value <= max;
    const fillColor = isNormal ? 'bg-emerald-500' : (value < min ? 'bg-amber-400' : 'bg-rose-500');

    return (
        <div className="w-full font-sans">
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-slate-700">{label}</span>
                <span className="text-sm font-bold text-slate-800">
                    {value.toFixed(1)} <span className="text-xs font-normal text-slate-500">{unit}</span>
                </span>
            </div>

            <div className="flex justify-between gap-1 w-full h-3">
                {Array.from({ length: totalSteps }).map((_, i) => (
                    <div
                        key={i}
                        className={`flex-1 rounded-sm transition-colors duration-300 ${i < activeSteps ? fillColor : 'bg-slate-100'}`}
                    />
                ))}
            </div>

            <div className="flex justify-between mt-1 text-[10px] text-slate-400">
                <span>Min: {min}</span>
                <span>Max: {max}</span>
            </div>
        </div>
    );
}
