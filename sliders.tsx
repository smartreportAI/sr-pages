import React from 'react';
import { sampleParameters } from "./components/clinical-data";
import { GaugeHorizontal } from "./components/gauge-horizontal";
import { GaugeVertical } from "./components/gauge-vertical";
import { GaugeArc } from "./components/gauge-arc";
import { GaugeRing } from "./components/gauge-ring";
import { GaugeThermometer } from "./components/gauge-thermometer";
import { GaugeSteps } from "./components/gauge-steps";
import { GaugeBattery } from "./components/gauge-battery";
import { GaugeDotsProgress } from "./components/gauge-dots-progress";
import { Activity } from "lucide-react";

const p = sampleParameters;

interface CardProps {
    version: number;
    title: string;
    children: React.ReactNode;
}

function Card({ version, title, children }: CardProps) {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
            <div className="px-5 pt-4 pb-2 flex items-center gap-2 border-b border-gray-50">
                <span className="text-[10px] text-white bg-gray-800 px-1.5 py-0.5 rounded">
                    V{version}
                </span>
                <span className="text-[13px] text-gray-700">{title}</span>
            </div>
            <div className="px-5 py-5">{children}</div>
        </div>
    );
}

export default function SlidersPage() {
    return (
        <div className="min-h-screen bg-[#F8F9FB]">
            {/* Header */}
            <header className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-sm">
                            <Activity className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h1 className="text-[16px] text-gray-900">Health Gauge System</h1>
                            <p className="text-[11px] text-gray-400">8 Indicator Styles with Color Zones</p>
                        </div>
                    </div>
                    <div className="flex gap-1.5">
                        {["#22C55E", "#84CC16", "#EAB308", "#F97316", "#EF4444"].map((c) => (
                            <div
                                key={c}
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: c, opacity: 0.7 }}
                            />
                        ))}
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
                {/* Row 1: Horizontal Gauges */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card version={1} title="Horizontal Gradient Gauge">
                        <div className="space-y-10 pt-6">
                            <GaugeHorizontal label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeHorizontal label={p[4].name} value={p[4].value} min={p[4].min} max={p[4].max} unit={p[4].unit} />
                        </div>
                    </Card>

                    <Card version={2} title="Step Blocks with Emoji">
                        <div className="space-y-8">
                            <GaugeSteps label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeSteps label={p[5].name} value={p[5].value} min={p[5].min} max={p[5].max} unit={p[5].unit} />
                        </div>
                    </Card>
                </div>

                {/* Row 2: Vertical Gauges */}
                <Card version={3} title="Vertical Segmented Gauge">
                    <div className="flex justify-around items-end flex-wrap gap-6 py-2">
                        <GaugeVertical label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                        <GaugeVertical label={p[1].name} value={p[1].value} min={p[1].min} max={p[1].max} unit={p[1].unit} />
                        <GaugeVertical label={p[2].name} value={p[2].value} min={p[2].min} max={p[2].max} unit={p[2].unit} />
                        <GaugeVertical label={p[4].name} value={p[4].value} min={p[4].min} max={p[4].max} unit={p[4].unit} />
                        <GaugeVertical label={p[5].name} value={p[5].value} min={p[5].min} max={p[5].max} unit={p[5].unit} />
                    </div>
                </Card>

                {/* Row 3: Arc + Ring */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card version={4} title="Semi-Circle Arc Gauge">
                        <div className="flex justify-around items-end flex-wrap gap-4">
                            <GaugeArc label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeArc label={p[4].name} value={p[4].value} min={p[4].min} max={p[4].max} unit={p[4].unit} />
                        </div>
                    </Card>

                    <Card version={5} title="Circular Ring Gauge">
                        <div className="flex justify-around items-center flex-wrap gap-4">
                            <GaugeRing label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeRing label={p[2].name} value={p[2].value} min={p[2].min} max={p[2].max} unit={p[2].unit} />
                            <GaugeRing label={p[7].name} value={p[7].value} min={p[7].min} max={p[7].max} unit={p[7].unit} />
                        </div>
                    </Card>
                </div>

                {/* Row 4: Thermometer + Battery */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card version={6} title="Thermometer Gauge">
                        <div className="flex justify-around items-end flex-wrap gap-6">
                            <GaugeThermometer label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeThermometer label={p[2].name} value={p[2].value} min={p[2].min} max={p[2].max} unit={p[2].unit} />
                        </div>
                    </Card>

                    <Card version={7} title="Battery Level Indicator">
                        <div className="space-y-6">
                            <GaugeBattery label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                            <GaugeBattery label={p[4].name} value={p[4].value} min={p[4].min} max={p[4].max} unit={p[4].unit} />
                            <GaugeBattery label={p[5].name} value={p[5].value} min={p[5].min} max={p[5].max} unit={p[5].unit} />
                        </div>
                    </Card>
                </div>

                {/* Row 5: Dots Progress */}
                <Card version={8} title="Dot Progress Indicator">
                    <div className="space-y-5">
                        <GaugeDotsProgress label={p[0].name} value={p[0].value} min={p[0].min} max={p[0].max} unit={p[0].unit} />
                        <GaugeDotsProgress label={p[1].name} value={p[1].value} min={p[1].min} max={p[1].max} unit={p[1].unit} />
                        <GaugeDotsProgress label={p[2].name} value={p[2].value} min={p[2].min} max={p[2].max} unit={p[2].unit} />
                        <GaugeDotsProgress label={p[4].name} value={p[4].value} min={p[4].min} max={p[4].max} unit={p[4].unit} />
                    </div>
                </Card>
            </div>
        </div>
    );
}

// IDE refresh trigger
