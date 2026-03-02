import React from 'react';
interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeBattery({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const isNormal = value >= min && value <= max;
    const fillColor = isNormal ? 'bg-emerald-500' : (value < min ? 'bg-amber-400' : 'bg-rose-500');

    return (
        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="relative flex items-center">
                {/* Battery Outline */}
                <div className="w-16 h-8 border-2 border-slate-300 rounded-md p-0.5 flex">
                    <div
                        className={`h-full rounded-sm transition-all duration-500 ${fillColor}`}
                        style={{ width: `${percentage}%` }}
                    />
                </div>
                <div className="w-1 h-3 bg-slate-300 rounded-r-sm shadow-sm" />
            </div>

            <div className="flex-1">
                <div className="text-xs font-semibold text-slate-700">{label}</div>
                <div className="text-sm font-bold mt-0.5">
                    {value.toFixed(1)} <span className="text-[10px] font-normal text-slate-500">{unit}</span>
                </div>
            </div>

            <div className="text-right text-[10px] text-slate-400 flex flex-col items-end justify-center">
                <span>N: {min}-{max}</span>
                {isNormal ? <span className="text-emerald-500 font-medium">Optimal</span> : <span className="text-rose-500 font-medium">Alert</span>}
            </div>
        </div>
    );
}
