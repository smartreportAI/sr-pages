import React from 'react';
import { Activity, Shield, Phone, MapPin } from 'lucide-react';
import { HealthScoreGauge } from './components/HealthScoreGauge';
import { OrganCard } from './components/OrganCard';

const patientInfo = {
    name: 'MR. JOHN DOE',
    age: '30 Years',
    gender: 'Male',
    labId: 'NG12589',
    date: 'Aug 16, 2023',
    referredBy: 'Dr. Smith',
};

const organSystems = [
    { icon: '❤️', name: 'Cardiovascular', score: 68, status: 'monitor' as const },
    { icon: '🧠', name: 'Metabolic', score: 72, status: 'monitor' as const },
    { icon: '🩸', name: 'Hematology', score: 85, status: 'healthy' as const },
    { icon: '🧪', name: 'Hepatic', score: 90, status: 'healthy' as const },
    { icon: '🧂', name: 'Renal', score: 88, status: 'healthy' as const },
    { icon: '🦴', name: 'Musculoskeletal', score: 61, status: 'monitor' as const },
    { icon: '🧬', name: 'Thyroid', score: 92, status: 'healthy' as const },
    { icon: '💊', name: 'Glycemic', score: 78, status: 'monitor' as const },
];

const clinicalObservations = [
    { text: 'Elevated LDL cholesterol (168 mg/dL) increasing cardiovascular risk profile', severity: 'high' as const },
    { text: 'Borderline triglycerides at 195 mg/dL — dietary modification recommended', severity: 'medium' as const },
    { text: 'Vitamin D level at 22 ng/mL (insufficient) — supplementation advised', severity: 'medium' as const },
    { text: 'Uric acid slightly elevated at 7.2 mg/dL — monitor with follow-up', severity: 'low' as const },
    { text: 'All thyroid markers within optimal range — no intervention needed', severity: 'normal' as const },
];

const getSeverityStyle = (severity: string) => {
    switch (severity) {
        case 'high': return { dot: '#ef4444', bg: '#fef2f2' };
        case 'medium': return { dot: '#f59e0b', bg: '#fffbeb' };
        case 'low': return { dot: '#3b82f6', bg: '#eff6ff' };
        default: return { dot: '#10b981', bg: '#f0fdf4' };
    }
};

export default function App() {
    return (
        <div className="min-h-screen bg-gray-100 flex items-start justify-center py-6">
            {/* A4 Page */}
            <div
                className="bg-white shadow-2xl overflow-hidden"
                style={{
                    width: '210mm',
                    height: '297mm',
                    display: 'flex',
                    flexDirection: 'column',
                }}
            >
                {/* === HEADER === */}
                <div
                    className="flex items-center justify-between px-8 py-4"
                    style={{
                        background: 'linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 50%, #1e3a5f 100%)',
                    }}
                >
                    <div className="flex items-center gap-3">
                        <div className="bg-white/15 rounded-xl p-2">
                            <Activity className="w-7 h-7 text-white" />
                        </div>
                        <div>
                            <h1 className="text-white" style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.2 }}>
                                HealthLab Diagnostics
                            </h1>
                            <p className="text-blue-200" style={{ fontSize: '10px', letterSpacing: '0.08em' }}>
                                NABL ACCREDITED • ISO 15189:2022
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <div
                            className="bg-white/10 backdrop-blur rounded-lg px-4 py-2 border border-white/20"
                        >
                            <p className="text-white" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.04em' }}>
                                MASTER HEALTH REPORT
                            </p>
                            <p className="text-blue-200" style={{ fontSize: '9px', letterSpacing: '0.1em' }}>
                                COMPREHENSIVE WELLNESS ANALYSIS
                            </p>
                        </div>
                    </div>
                </div>

                {/* === PATIENT INFO STRIP === */}
                <div className="px-8 py-3 border-b border-gray-200" style={{ backgroundColor: '#f8fafc' }}>
                    <div className="grid grid-cols-5 gap-4">
                        {[
                            { label: 'Patient Name', value: patientInfo.name },
                            { label: 'Age / Gender', value: `${patientInfo.gender} • ${patientInfo.age}` },
                            { label: 'Lab ID', value: patientInfo.labId },
                            { label: 'Report Date', value: patientInfo.date },
                            { label: 'Referred By', value: patientInfo.referredBy },
                        ].map((item) => (
                            <div key={item.label}>
                                <p className="text-gray-400 uppercase" style={{ fontSize: '8.5px', fontWeight: 600, letterSpacing: '0.08em', marginBottom: '2px' }}>
                                    {item.label}
                                </p>
                                <p className="text-gray-800" style={{ fontSize: '12px', fontWeight: 600 }}>
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* === MAIN CONTENT AREA === */}
                <div className="flex-1 flex flex-col px-8 py-5 gap-5">

                    {/* MASTER HEALTH SCORE SECTION */}
                    <div className="flex items-center gap-6">
                        {/* Left: Gauge */}
                        <div className="flex-shrink-0">
                            <HealthScoreGauge score={74} />
                        </div>

                        {/* Right: Summary breakdown */}
                        <div className="flex-1">
                            <h2 className="text-gray-800 mb-3" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.03em' }}>
                                MASTER HEALTH SCORE
                            </h2>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { label: 'Healthy', count: 4, color: '#10b981', bg: '#f0fdf4' },
                                    { label: 'Monitor', count: 4, color: '#f59e0b', bg: '#fffbeb' },
                                    { label: 'Attention', count: 0, color: '#ef4444', bg: '#fef2f2' },
                                ].map((item) => (
                                    <div
                                        key={item.label}
                                        className="rounded-lg px-3 py-2 text-center border"
                                        style={{ backgroundColor: item.bg, borderColor: `${item.color}30` }}
                                    >
                                        <p style={{ fontSize: '22px', fontWeight: 700, color: item.color, lineHeight: 1.2 }}>
                                            {item.count}
                                        </p>
                                        <p style={{ fontSize: '9.5px', fontWeight: 600, color: item.color, opacity: 0.8, letterSpacing: '0.04em' }}>
                                            {item.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                            <p className="text-gray-500 mt-2.5" style={{ fontSize: '10px', lineHeight: 1.4 }}>
                                Your overall health score is <strong style={{ color: '#f59e0b' }}>74/100</strong>,
                                indicating a generally stable health profile with some areas requiring monitoring.
                                Focus on cardiovascular and metabolic markers for improvement.
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-200" />

                    {/* ORGAN SYSTEM SUMMARY */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.03em' }}>
                                ORGAN SYSTEM SUMMARY
                            </h2>
                            <span className="text-gray-400" style={{ fontSize: '9px', fontWeight: 500 }}>
                                Score out of 100 • 8 systems analyzed
                            </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2.5">
                            {organSystems.map((organ) => (
                                <OrganCard
                                    key={organ.name}
                                    icon={organ.icon}
                                    name={organ.name}
                                    score={organ.score}
                                    status={organ.status}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gray-200" />

                    {/* KEY CLINICAL OBSERVATIONS */}
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.03em' }}>
                                KEY CLINICAL OBSERVATIONS
                            </h2>
                            <div className="flex items-center gap-3">
                                {[
                                    { label: 'High', color: '#ef4444' },
                                    { label: 'Medium', color: '#f59e0b' },
                                    { label: 'Low', color: '#3b82f6' },
                                    { label: 'Normal', color: '#10b981' },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-gray-400" style={{ fontSize: '8px', fontWeight: 500 }}>{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            {clinicalObservations.map((obs, i) => {
                                const style = getSeverityStyle(obs.severity);
                                return (
                                    <div
                                        key={i}
                                        className="flex items-start gap-2.5 rounded-md px-3 py-2"
                                        style={{ backgroundColor: style.bg }}
                                    >
                                        <div
                                            className="w-2 h-2 rounded-full mt-1 shrink-0"
                                            style={{ backgroundColor: style.dot }}
                                        />
                                        <p className="text-gray-700" style={{ fontSize: '11px', lineHeight: 1.4 }}>
                                            {obs.text}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* === FOOTER === */}
                <div
                    className="px-8 py-3 border-t border-gray-200"
                    style={{ backgroundColor: '#f8fafc' }}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-gray-400">
                                <Phone className="w-3 h-3" />
                                <span style={{ fontSize: '8.5px' }}>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-400">
                                <MapPin className="w-3 h-3" />
                                <span style={{ fontSize: '8.5px' }}>MG Road, Bangalore 560001</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-gray-400">
                            <Shield className="w-3 h-3" />
                            <span style={{ fontSize: '8.5px', fontWeight: 600, letterSpacing: '0.06em' }}>CONFIDENTIAL</span>
                        </div>
                        <div className="flex items-center gap-4 text-gray-400">
                            <span style={{ fontSize: '8.5px' }}>ISO 15189:2022 | NABL Accredited</span>
                            <span style={{ fontSize: '8.5px', fontWeight: 600 }}>Page 3 of 12</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
