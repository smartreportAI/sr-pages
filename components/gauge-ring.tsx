import React from 'react';

interface GaugeProps {
    label: string;
    value: number;
    min: number;
    max: number;
    unit: string;
}

export function GaugeRing({ label, value, min, max, unit }: GaugeProps) {
    const range = max - min;
    const absMin = Math.max(0, min - range * 0.5);
    const absMax = max + range * 0.5;
    const totalRange = absMax - absMin;

    const percentage = Math.min(100, Math.max(0, ((value - absMin) / totalRange) * 100));

    const isNormal = value >= min && value <= max;
    const color = isNormal ? '#10b981' : (value < min ? '#f59e0b' : '#f43f5e');

    const radius = 35;
    const strokeWidth = 8;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-24 h-24">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#f1f5f9"
                        strokeWidth={strokeWidth}
                    />
                    <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        className="transition-all duration-700 ease-out"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold" style={{ color }}>{value.toFixed(1)}</span>
                    <span className="text-[9px] text-slate-400">{unit}</span>
                </div>
            </div>
            <span className="text-xs font-semibold text-slate-700 mt-2 text-center">{label}</span>
        </div>
    );
}
