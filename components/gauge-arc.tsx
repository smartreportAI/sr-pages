import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeArc({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));

    const isNormal = value >= min && value <= max;
    const color = isNormal ? '#10b981' : (value < min ? '#f59e0b' : '#f43f5e');

    const radius = 40;
    const strokeWidth = 8;
    const circumference = Math.PI * radius; // Half circle
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-32 h-16">
                <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                    {/* Background Arc */}
                    <path
                        d="M 10 50 A 40 40 0 0 1 90 50"
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                    />
                    {/* Value Arc */}
                    <path
                        d="M 10 50 A 40 40 0 0 1 90 50"
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-700 ease-out"
                    />
                </svg>
                <div className="absolute bottom-0 left-0 w-full flex flex-col items-center translate-y-2">
                    <span className="text-xl font-bold" style={{ color }}>{value.toFixed(1)}</span>
                    <span className="text-[10px] text-slate-400">{unit}</span>
                </div>
            </div>
            <span className="text-xs font-semibold text-slate-600 mt-6">{label}</span>
            <div className="flex gap-4 text-[10px] text-slate-400 mt-1">
                <span>Min: {min}</span>
                <span>Max: {max}</span>
            </div>
        </div>
    );
}
