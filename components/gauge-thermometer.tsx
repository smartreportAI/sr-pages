import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeThermometer({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));
    const isNormal = value >= min && value <= max;
    const fillClass = isNormal ? 'bg-emerald-500' : (value < min ? 'bg-amber-500' : 'bg-rose-500');

    return (
        <div className="flex flex-col items-center">
            <div className="flex flex-col items-center relative h-36">
                <div className="absolute top-0 w-3 h-28 bg-slate-100 rounded-t-full rounded-b-none border border-slate-200 z-0 flex flex-col justify-end overflow-hidden pb-1">
                    <div
                        className={`w-full ${fillClass} transition-all duration-700 ease-in-out`}
                        style={{ height: `${percentage}%` }}
                    />
                </div>
                {/* Bulb */}
                <div className={`absolute bottom-0 w-7 h-7 rounded-full ${fillClass} border-2 border-white shadow-md z-10 flex items-center justify-center`} />
            </div>

            <div className="mt-2 text-center text-slate-700 font-bold">
                {value.toFixed(1)} <span className="text-[10px] text-slate-500 font-normal">{unit}</span>
            </div>
            <div className="text-[11px] font-semibold text-slate-500 mt-1">{label}</div>
        </div>
    );
}
