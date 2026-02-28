import React from "react";
import svgPaths from "../../imports/svg-ik4ggx2qwp";
// @ts-ignore
import imgUser from "figma:asset/6349d91e917a8d2b9fcbc02c9cfffaba47376eda.png";
// @ts-ignore
import imgCalendar from "figma:asset/6169de4a2a1a80f4dac3413d973f767a46de1269.png";
// @ts-ignore
import imgChoice from "figma:asset/07476beca2b048483184738c2acd80c35698e06e.png";

// ─── REPORT DATA ─────────────────────────────────────────────────────────────
const PATIENT = {
    name: "MR. John Doe",
    accession: "NG12589",
    gender: "Male",
    age: 30,
    date: "Aug 16, 2023",
};

const ANALYTICS = {
    total: 5,
    abnormal: 1,
    borderline: 1,
    normal: 3,
    score: 68,
};

// ─── 1. PAGE HEADER ──────────────────────────────────────────────────────────
function PageHeader() {
    return (
        <div
            className="flex items-center justify-between px-8 py-4"
            style={{ borderBottom: "1px solid #E5E7EB" }}
        >
            <div className="flex items-center gap-3">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                        background:
                            "linear-gradient(135deg, #2D4A9A 0%, #20BFDD 100%)",
                    }}
                >
                    <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                    >
                        <path
                            d="M9 2v14M2 9h14"
                            stroke="white"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                        />
                        <circle
                            cx="9"
                            cy="9"
                            r="6.5"
                            stroke="white"
                            strokeWidth="1.2"
                            opacity="0.45"
                        />
                    </svg>
                </div>
                <div>
                    <div
                        style={{
                            fontSize: "9px",
                            letterSpacing: "0.12em",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-400 uppercase"
                    >
                        Diagnostic Laboratory
                    </div>
                    <div
                        style={{
                            fontSize: "14px",
                            fontWeight: 700,
                            fontFamily: "Inter, sans-serif",
                            color: "#2D4A9A",
                        }}
                    >
                        NexaHealth Analytics
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* NABL badge */}
                <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                    style={{
                        backgroundColor: "#EBF5FF",
                        border: "1px solid #BFDBFE",
                    }}
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                    >
                        <circle
                            cx="7"
                            cy="7"
                            r="6"
                            stroke="#2D4A9A"
                            strokeWidth="1.2"
                        />
                        <path
                            d="M4.5 7L6.5 9L9.5 5"
                            stroke="#2D4A9A"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span
                        style={{
                            fontSize: "9px",
                            fontWeight: 600,
                            color: "#2D4A9A",
                            fontFamily: "Inter, sans-serif",
                        }}
                    >
                        NABL Accredited
                    </span>
                </div>
                <div className="text-right">
                    <div
                        style={{
                            fontSize: "10px",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-400"
                    >
                        Report ID: RPT-2023-0816-001
                    </div>
                    <div
                        style={{
                            fontSize: "10px",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-500"
                    >
                        In-Depth Profile · Page 4 of 18
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── 2. PATIENT STRIP ────────────────────────────────────────────────────────
function PatientStrip() {
    const fields = [
        {
            icon: imgUser,
            label: "Patient Name",
            value: PATIENT.name,
        },
        {
            icon: imgChoice,
            label: "Accession No",
            value: PATIENT.accession,
        },
        {
            icon: imgUser,
            label: "Basic Info",
            value: `${PATIENT.gender} · ${PATIENT.age} Years`,
        },
        {
            icon: imgCalendar,
            label: "Test Date",
            value: PATIENT.date,
        },
    ];

    return (
        <div
            className="mx-7 my-4 px-5 py-3 rounded-xl flex items-center"
            style={{ backgroundColor: "rgba(138, 194, 229, 0.14)" }}
        >
            {fields.map((f, i) => (
                <React.Fragment key={f.label}>
                    <div className="flex items-center gap-2.5 flex-1">
                        <div
                            className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: "#CFDCF8" }}
                        >
                            <img
                                src={f.icon}
                                alt=""
                                className="w-5 h-5 object-contain"
                            />
                        </div>
                        <div>
                            <div
                                style={{
                                    fontSize: "10px",
                                    fontFamily: "Inter, sans-serif",
                                }}
                                className="text-gray-400"
                            >
                                {f.label}
                            </div>
                            <div
                                style={{
                                    fontSize: "13px",
                                    fontWeight: 700,
                                    fontFamily: "Inter, sans-serif",
                                }}
                                className="text-gray-900"
                            >
                                {f.value}
                            </div>
                        </div>
                    </div>
                    {i < fields.length - 1 && (
                        <div
                            className="w-px h-9 mx-2 flex-shrink-0"
                            style={{ backgroundColor: "#D1D5DB" }}
                        />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
}

// ─── 3. ANALYTICS STRIP ──────────────────────────────────────────────────────
function AnalyticsStrip() {
    const metrics = [
        {
            label: "Total Tests",
            value: ANALYTICS.total,
            color: "#2D4A9A",
            bg: "#EBF5FF",
        },
        {
            label: "Abnormal",
            value: ANALYTICS.abnormal,
            color: "#DC2626",
            bg: "#FEF2F2",
        },
        {
            label: "Borderline",
            value: ANALYTICS.borderline,
            color: "#D97706",
            bg: "#FFFBEB",
        },
        {
            label: "Normal",
            value: ANALYTICS.normal,
            color: "#16A34A",
            bg: "#F0FDF4",
        },
        {
            label: "Health Score",
            value: `${ANALYTICS.score}/100`,
            color: "#2D4A9A",
            bg: "#EBF5FF",
        },
    ];

    const normalPct = (ANALYTICS.normal / ANALYTICS.total) * 100;
    const borderlinePct =
        (ANALYTICS.borderline / ANALYTICS.total) * 100;
    const abnormalPct =
        (ANALYTICS.abnormal / ANALYTICS.total) * 100;

    return (
        <div
            className="mx-7 mb-5 px-5 py-4 rounded-2xl"
            style={{
                background:
                    "linear-gradient(135deg, #F8FAFF 0%, #F0F6FF 100%)",
                border: "1px solid rgba(45,74,154,0.08)",
            }}
        >
            {/* Metric cards */}
            <div className="flex items-stretch gap-3 mb-4">
                {metrics.map((m, i) => (
                    <div
                        key={m.label}
                        className="flex-1 rounded-xl px-3 py-2.5 flex flex-col items-center justify-center"
                        style={{
                            backgroundColor: m.bg,
                            border: `1px solid ${m.color}18`,
                        }}
                    >
                        <div
                            style={{
                                fontSize: i === 4 ? "19px" : "26px",
                                fontWeight: 800,
                                color: m.color,
                                lineHeight: 1,
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            {m.value}
                        </div>
                        <div
                            style={{
                                fontSize: "9px",
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 500,
                            }}
                            className="text-gray-500 mt-1 text-center"
                        >
                            {m.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* Health bar */}
            <div>
                <div className="flex items-center justify-between mb-1.5">
                    <span
                        style={{
                            fontSize: "10px",
                            fontWeight: 600,
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-500 uppercase tracking-widest"
                    >
                        Risk Distribution
                    </span>
                    <div className="flex items-center gap-3">
                        {[
                            {
                                label: `Normal (${normalPct}%)`,
                                color: "#16A34A",
                            },
                            {
                                label: `Borderline (${borderlinePct}%)`,
                                color: "#D97706",
                            },
                            {
                                label: `Abnormal (${abnormalPct}%)`,
                                color: "#DC2626",
                            },
                        ].map((s) => (
                            <span
                                key={s.label}
                                className="flex items-center gap-1"
                                style={{
                                    fontSize: "9px",
                                    fontFamily: "Inter, sans-serif",
                                }}
                            >
                                <span
                                    className="inline-block w-2 h-2 rounded-full"
                                    style={{ backgroundColor: s.color }}
                                />
                                <span className="text-gray-500">{s.label}</span>
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex h-2.5 rounded-full overflow-hidden gap-0.5">
                    <div
                        className="rounded-l-full transition-all"
                        style={{
                            width: `${normalPct}%`,
                            backgroundColor: "#16A34A",
                        }}
                    />
                    <div
                        style={{
                            width: `${borderlinePct}%`,
                            backgroundColor: "#F59E0B",
                        }}
                    />
                    <div
                        className="rounded-r-full"
                        style={{
                            width: `${abnormalPct}%`,
                            backgroundColor: "#DC2626",
                        }}
                    />
                </div>
            </div>
        </div>
    );
}

// ─── 4. PROFILE HERO + CIRCULAR GAUGE ────────────────────────────────────────
function CircularGauge({ score }: { score: number }) {
    const r = 50;
    const cx = 60;
    const cy = 60;
    const circ = 2 * Math.PI * r; // 314.16
    const arcLen = (240 / 360) * circ; // 209.44
    const gapLen = circ - arcLen; // 104.72
    const fillLen = (score / 100) * arcLen;
    const fillGap = circ - fillLen;

    const scoreColor =
        score >= 80
            ? "#16A34A"
            : score >= 60
                ? "#D97706"
                : "#DC2626";
    const scoreLabel =
        score >= 80 ? "Good" : score >= 60 ? "Monitor" : "At Risk";

    return (
        <div
            className="relative flex-shrink-0"
            style={{ width: "150px", height: "150px" }}
        >
            <svg
                viewBox="0 0 120 120"
                className="w-full h-full"
                style={{ transform: "rotate(-210deg)" }}
            >
                <defs>
                    <linearGradient
                        id="gaugeGrad"
                        gradientUnits="userSpaceOnUse"
                        x1="10"
                        y1="10"
                        x2="110"
                        y2="110"
                    >
                        <stop offset="0%" stopColor="#2D4A9A" />
                        <stop offset="50%" stopColor="#2090C8" />
                        <stop offset="100%" stopColor="#20BFDD" />
                    </linearGradient>
                    <filter id="gaugeShadow">
                        <feDropShadow
                            dx="0"
                            dy="0"
                            stdDeviation="2"
                            floodColor="#2D4A9A"
                            floodOpacity="0.35"
                        />
                    </filter>
                </defs>
                {/* Background track */}
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${arcLen} ${gapLen}`}
                />
                {/* Score fill */}
                <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${fillLen} ${fillGap}`}
                    filter="url(#gaugeShadow)"
                />
            </svg>

            {/* Center overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div
                    style={{
                        fontSize: "30px",
                        fontWeight: 800,
                        color: "#2D4A9A",
                        lineHeight: 1,
                        fontFamily: "Inter, sans-serif",
                    }}
                >
                    {score}
                </div>
                <div
                    style={{
                        fontSize: "10px",
                        fontFamily: "Inter, sans-serif",
                    }}
                    className="text-gray-400"
                >
                    / 100
                </div>
                <div
                    className="mt-1 px-2 py-0.5 rounded-full"
                    style={{
                        fontSize: "9px",
                        fontWeight: 600,
                        color: scoreColor,
                        backgroundColor: `${scoreColor}18`,
                        fontFamily: "Inter, sans-serif",
                    }}
                >
                    {scoreLabel}
                </div>
            </div>
        </div>
    );
}

function ProfileHero() {
    return (
        <div
            className="mx-7 mb-5 px-6 py-5 rounded-2xl relative overflow-hidden"
            style={{
                background:
                    "linear-gradient(135deg, #EBF5FF 0%, #F4F8FF 60%, #E8F4FF 100%)",
                border: "1px solid rgba(45,74,154,0.10)",
            }}
        >
            {/* Decorative circles */}
            <div
                className="absolute -right-10 -top-10 rounded-full opacity-10"
                style={{
                    width: "180px",
                    height: "180px",
                    background:
                        "radial-gradient(circle, #2D4A9A, #20BFDD)",
                }}
            />
            <div
                className="absolute right-20 bottom-0 rounded-full opacity-5"
                style={{
                    width: "100px",
                    height: "100px",
                    background:
                        "radial-gradient(circle, #20BFDD, #2D4A9A)",
                }}
            />

            <div className="relative flex items-center gap-6">
                <CircularGauge score={68} />

                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <h2
                            style={{
                                fontSize: "24px",
                                fontWeight: 800,
                                color: "#2D4A9A",
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            Lipid Profile
                        </h2>
                        <span
                            className="flex items-center gap-1 px-3 py-1 rounded-full"
                            style={{
                                backgroundColor: "#FEF3C7",
                                color: "#92400E",
                                fontSize: "11px",
                                fontWeight: 600,
                                fontFamily: "Inter, sans-serif",
                                border: "1px solid #FCD34D",
                            }}
                        >
                            ⚠ Monitor
                        </span>
                    </div>

                    <p
                        style={{
                            fontSize: "12.5px",
                            lineHeight: 1.7,
                            color: "#4B5563",
                            fontFamily: "Inter, sans-serif",
                            fontStyle: "italic",
                        }}
                        className="mb-4"
                    >
                        "Your lipid levels show mild risk due to elevated
                        LDL cholesterol. Lifestyle intervention is
                        recommended to prevent cardiovascular
                        complications."
                    </p>

                    <div className="flex items-center flex-wrap gap-4">
                        {[
                            {
                                color: "#DC2626",
                                label: "1 Elevated Marker",
                                bg: "#FEF2F2",
                            },
                            {
                                color: "#D97706",
                                label: "1 Borderline Marker",
                                bg: "#FFFBEB",
                            },
                            {
                                color: "#16A34A",
                                label: "3 Within Range",
                                bg: "#F0FDF4",
                            },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                                style={{ backgroundColor: item.bg }}
                            >
                                <div
                                    className="w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span
                                    style={{
                                        fontSize: "11px",
                                        fontFamily: "Inter, sans-serif",
                                        color: item.color,
                                        fontWeight: 500,
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── 5. PROFILE OVERVIEW ─────────────────────────────────────────────────────
function ProfileOverview() {
    return (
        <div
            className="mx-7 mb-5 grid gap-4"
            style={{ gridTemplateColumns: "1fr 1fr" }}
        >
            {[
                {
                    accentColor: "#2D4A9A",
                    title: "What This Profile Measures",
                    text: "The Lipid Profile panel evaluates blood fat levels, including LDL (bad cholesterol), HDL (good cholesterol), Triglycerides, Total Cholesterol, and VLDL. It provides a comprehensive view of your body's lipid metabolism and fat processing capability.",
                },
                {
                    accentColor: "#20BFDD",
                    title: "Why It Matters to Your Health",
                    text: "Abnormal lipid levels are a leading risk factor for heart disease, stroke, and arterial blockage. Early monitoring enables timely intervention, significantly reducing the risk of serious cardiovascular events and improving long-term health outcomes.",
                },
            ].map((col) => (
                <div
                    key={col.title}
                    className="px-5 py-4 rounded-xl bg-white"
                    style={{
                        border: "1px solid #F3F4F6",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                    }}
                >
                    <div className="flex items-center gap-2 mb-2.5">
                        <div
                            className="w-1 h-5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: col.accentColor }}
                        />
                        <h3
                            style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                fontFamily: "Inter, sans-serif",
                                color: "#374151",
                                textTransform: "uppercase",
                                letterSpacing: "0.06em",
                            }}
                        >
                            {col.title}
                        </h3>
                    </div>
                    <p
                        style={{
                            fontSize: "11.5px",
                            lineHeight: 1.75,
                            fontFamily: "Inter, sans-serif",
                            color: "#6B7280",
                        }}
                    >
                        {col.text}
                    </p>
                </div>
            ))}
        </div>
    );
}

// ─── SMART SLIDER ─────────────────────────────────────────────────────────────
interface SliderProps {
    value: number;
    min: number;
    max: number;
    normalMin: number;
    normalMax: number;
    unit: string;
    status: "high" | "borderline" | "low";
}

function SmartSlider({
    value,
    min,
    max,
    normalMin,
    normalMax,
    unit,
    status,
}: SliderProps) {
    const totalRange = max - min;
    const normalLeftPct = ((normalMin - min) / totalRange) * 100;
    const normalWidthPct =
        ((normalMax - normalMin) / totalRange) * 100;
    const markerPct = Math.min(
        Math.max(((value - min) / totalRange) * 100, 3),
        97,
    );

    const statusColor =
        status === "high"
            ? "#DC2626"
            : status === "borderline"
                ? "#D97706"
                : "#16A34A";
    const trackGradient =
        "linear-gradient(to right, #3B82F6 0%, #22C55E 28%, #EAB308 62%, #EF4444 100%)";

    return (
        <div style={{ padding: "10px 0" }}>
            {/* Value label above marker */}
            <div className="relative" style={{ height: "28px" }}>
                <div
                    className="absolute flex flex-col items-center"
                    style={{
                        left: `${markerPct}%`,
                        transform: "translateX(-50%)",
                    }}
                >
                    <span
                        style={{
                            fontSize: "14px",
                            fontWeight: 800,
                            color: statusColor,
                            fontFamily: "Inter, sans-serif",
                            lineHeight: 1,
                        }}
                    >
                        {value}
                    </span>
                    <span
                        style={{
                            fontSize: "9px",
                            fontFamily: "Inter, sans-serif",
                            color: statusColor,
                            opacity: 0.7,
                        }}
                    >
                        {unit}
                    </span>
                </div>
            </div>

            {/* Pointer arrow */}
            <div className="relative" style={{ height: "8px" }}>
                <div
                    className="absolute"
                    style={{
                        left: `${markerPct}%`,
                        transform: "translateX(-50%)",
                        width: 0,
                        height: 0,
                        borderLeft: "5px solid transparent",
                        borderRight: "5px solid transparent",
                        borderTop: `7px solid ${statusColor}`,
                    }}
                />
            </div>

            {/* Track */}
            <div
                className="relative rounded-full overflow-visible"
                style={{ height: "12px" }}
            >
                {/* Gradient background */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{ background: trackGradient }}
                />
                {/* Normal zone shading */}
                <div
                    className="absolute inset-y-0"
                    style={{
                        left: `${normalLeftPct}%`,
                        width: `${normalWidthPct}%`,
                        backgroundColor: "rgba(255,255,255,0.28)",
                        borderLeft: "2px solid rgba(34,197,94,0.5)",
                        borderRight: "2px solid rgba(34,197,94,0.5)",
                    }}
                />
                {/* Marker dot */}
                <div
                    className="absolute rounded-full"
                    style={{
                        left: `${markerPct}%`,
                        top: "50%",
                        width: "18px",
                        height: "18px",
                        transform: "translate(-50%, -50%)",
                        backgroundColor: "white",
                        border: `2.5px solid ${statusColor}`,
                        boxShadow: `0 2px 8px ${statusColor}50`,
                    }}
                />
            </div>

            {/* Zone labels */}
            <div className="flex justify-between mt-2">
                <span
                    style={{
                        fontSize: "9px",
                        fontFamily: "Inter, sans-serif",
                    }}
                    className="text-gray-400"
                >
                    Low ({min} {unit})
                </span>
                <span
                    style={{
                        fontSize: "9px",
                        fontFamily: "Inter, sans-serif",
                    }}
                    className="text-green-600"
                >
                    Normal ({normalMin}–{normalMax})
                </span>
                <span
                    style={{
                        fontSize: "9px",
                        fontFamily: "Inter, sans-serif",
                    }}
                    className="text-gray-400"
                >
                    High ({max}+ {unit})
                </span>
            </div>
        </div>
    );
}

// ─── 6. ABNORMAL PARAMETER CARD ───────────────────────────────────────────────
function AbnormalCard() {
    return (
        <div
            className="mx-7 mb-4 rounded-2xl overflow-hidden"
            style={{
                borderLeft: "4px solid #DC2626",
                border: "1px solid #FEE2E2",
                borderLeftWidth: "4px",
                borderLeftColor: "#DC2626",
                boxShadow: "0 2px 12px rgba(220,38,38,0.08)",
                backgroundColor: "white",
            }}
        >
            <div className="px-5 pt-5 pb-4">
                {/* Card header */}
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span
                                className="px-2.5 py-0.5 rounded-full"
                                style={{
                                    fontSize: "10px",
                                    fontWeight: 700,
                                    color: "#DC2626",
                                    backgroundColor: "#FEF2F2",
                                    border: "1px solid #FECACA",
                                    fontFamily: "Inter, sans-serif",
                                    letterSpacing: "0.04em",
                                }}
                            >
                                ▲ HIGH
                            </span>
                            <span
                                style={{
                                    fontSize: "10px",
                                    fontFamily: "Inter, sans-serif",
                                }}
                                className="text-gray-400"
                            >
                                Reference: 0–100 mg/dL
                            </span>
                        </div>
                        <h3
                            style={{
                                fontSize: "18px",
                                fontWeight: 700,
                                fontFamily: "Inter, sans-serif",
                                color: "#111827",
                            }}
                        >
                            LDL Cholesterol
                        </h3>
                        <p
                            style={{
                                fontSize: "11px",
                                fontFamily: "Inter, sans-serif",
                            }}
                            className="text-gray-400 mt-0.5"
                        >
                            Low-Density Lipoprotein · Lipid Metabolism
                        </p>
                    </div>
                    <div
                        className="text-right flex-shrink-0 px-4 py-2 rounded-xl"
                        style={{ backgroundColor: "#FEF2F2" }}
                    >
                        <div
                            style={{
                                fontSize: "32px",
                                fontWeight: 800,
                                color: "#DC2626",
                                lineHeight: 1,
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            140
                        </div>
                        <div
                            style={{
                                fontSize: "11px",
                                fontFamily: "Inter, sans-serif",
                            }}
                            className="text-red-400"
                        >
                            mg/dL
                        </div>
                    </div>
                </div>

                {/* Smart Slider */}
                <SmartSlider
                    value={140}
                    min={0}
                    max={200}
                    normalMin={0}
                    normalMax={100}
                    unit="mg/dL"
                    status="high"
                />

                {/* Explanation row */}
                <div
                    className="grid gap-4 mt-4 pt-4"
                    style={{
                        gridTemplateColumns: "1fr 1fr 1fr",
                        borderTop: "1px solid #F3F4F6",
                    }}
                >
                    {[
                        {
                            dot: "#DC2626",
                            title: "What This Means",
                            content:
                                "Your LDL (bad cholesterol) is above the optimal level. Elevated LDL can accumulate in artery walls, forming plaques that restrict blood flow over time.",
                            type: "text" as const,
                        },
                        {
                            dot: "#D97706",
                            title: "Why It Matters",
                            content:
                                "High LDL significantly increases the risk of coronary artery disease, heart attack, and stroke. It is one of the most modifiable cardiovascular risk factors.",
                            type: "text" as const,
                        },
                        {
                            dot: "#16A34A",
                            title: "What You Can Do",
                            content: [
                                "Reduce saturated & trans fats",
                                "Increase omega-3 rich foods",
                                "Exercise 150 min/week",
                                "Consult cardiologist",
                                "Consider statin evaluation",
                            ],
                            type: "list" as const,
                        },
                    ].map((col) => (
                        <div key={col.title}>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <div
                                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: col.dot }}
                                />
                                <span
                                    style={{
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        fontFamily: "Inter, sans-serif",
                                        color: "#374151",
                                    }}
                                >
                                    {col.title}
                                </span>
                            </div>
                            {col.type === "text" ? (
                                <p
                                    style={{
                                        fontSize: "11px",
                                        lineHeight: 1.65,
                                        fontFamily: "Inter, sans-serif",
                                        color: "#6B7280",
                                    }}
                                >
                                    {col.content as string}
                                </p>
                            ) : (
                                <ul className="space-y-0.5">
                                    {(col.content as string[]).map((item) => (
                                        <li
                                            key={item}
                                            className="flex items-start gap-1"
                                            style={{
                                                fontSize: "11px",
                                                lineHeight: 1.6,
                                                fontFamily: "Inter, sans-serif",
                                                color: "#6B7280",
                                            }}
                                        >
                                            <span className="text-green-500 mt-0.5 flex-shrink-0">
                                                ·
                                            </span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ─── 7. BORDERLINE PARAMETER CARD ─────────────────────────────────────────────
function BorderlineCard() {
    return (
        <div
            className="mx-7 mb-5 rounded-2xl overflow-hidden bg-white"
            style={{
                borderLeft: "4px solid #D97706",
                border: "1px solid #FDE68A",
                borderLeftWidth: "4px",
                borderLeftColor: "#D97706",
                boxShadow: "0 2px 10px rgba(217,119,6,0.07)",
            }}
        >
            <div className="px-5 pt-4 pb-4">
                <div className="flex items-start justify-between mb-2">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span
                                className="px-2.5 py-0.5 rounded-full"
                                style={{
                                    fontSize: "10px",
                                    fontWeight: 700,
                                    color: "#92400E",
                                    backgroundColor: "#FEF3C7",
                                    border: "1px solid #FCD34D",
                                    fontFamily: "Inter, sans-serif",
                                    letterSpacing: "0.04em",
                                }}
                            >
                                ◆ BORDERLINE
                            </span>
                            <span
                                style={{
                                    fontSize: "10px",
                                    fontFamily: "Inter, sans-serif",
                                }}
                                className="text-gray-400"
                            >
                                Reference: 0–150 mg/dL
                            </span>
                        </div>
                        <h3
                            style={{
                                fontSize: "17px",
                                fontWeight: 700,
                                fontFamily: "Inter, sans-serif",
                                color: "#111827",
                            }}
                        >
                            Triglycerides
                        </h3>
                        <p
                            style={{
                                fontSize: "11px",
                                fontFamily: "Inter, sans-serif",
                            }}
                            className="text-gray-400 mt-0.5"
                        >
                            Blood Fat Level · Cardiovascular Marker
                        </p>
                    </div>
                    <div
                        className="text-right flex-shrink-0 px-4 py-2 rounded-xl"
                        style={{ backgroundColor: "#FFFBEB" }}
                    >
                        <div
                            style={{
                                fontSize: "28px",
                                fontWeight: 800,
                                color: "#D97706",
                                lineHeight: 1,
                                fontFamily: "Inter, sans-serif",
                            }}
                        >
                            175
                        </div>
                        <div
                            style={{
                                fontSize: "11px",
                                fontFamily: "Inter, sans-serif",
                            }}
                            className="text-amber-400"
                        >
                            mg/dL
                        </div>
                    </div>
                </div>

                <SmartSlider
                    value={175}
                    min={0}
                    max={300}
                    normalMin={0}
                    normalMax={150}
                    unit="mg/dL"
                    status="borderline"
                />

                <p
                    style={{
                        fontSize: "11.5px",
                        lineHeight: 1.7,
                        fontFamily: "Inter, sans-serif",
                        color: "#6B7280",
                    }}
                    className="mt-3 pt-3"
                >
                    Slightly elevated triglycerides are commonly linked to
                    a high-carbohydrate diet, excess sugar intake, or
                    early metabolic concern. Reducing refined sugars and
                    processed carbs can help normalize levels within 8–12
                    weeks of dietary changes.
                </p>
            </div>
        </div>
    );
}

// ─── 8. NORMAL PARAMETERS GRID ───────────────────────────────────────────────
function NormalGrid() {
    const normals = [
        {
            short: "HDL Cholesterol",
            value: "45",
            unit: "mg/dL",
            ref: "40–60",
        },
        {
            short: "Total Cholesterol",
            value: "180",
            unit: "mg/dL",
            ref: "< 200",
        },
        {
            short: "VLDL Cholesterol",
            value: "22",
            unit: "mg/dL",
            ref: "2–30",
        },
    ];

    return (
        <div className="mx-7 mb-5">
            <div className="flex items-center gap-2 mb-3">
                <div className="w-1 h-4 rounded-full bg-green-500" />
                <span
                    style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        fontFamily: "Inter, sans-serif",
                        color: "#6B7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                    }}
                >
                    Normal Parameters
                </span>
            </div>

            <div className="flex gap-3">
                {normals.map((p) => (
                    <div
                        key={p.short}
                        className="flex-1 px-4 py-3 rounded-xl flex items-center gap-3"
                        style={{
                            backgroundColor: "#F0FDF4",
                            border: "1px solid #BBF7D0",
                        }}
                    >
                        <div
                            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ backgroundColor: "#16A34A" }}
                        >
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                            >
                                <path
                                    d="M2.5 7L5.5 10L11.5 4"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <div>
                            <div
                                style={{
                                    fontSize: "11px",
                                    fontWeight: 600,
                                    color: "#374151",
                                    fontFamily: "Inter, sans-serif",
                                }}
                            >
                                {p.short}
                            </div>
                            <div
                                style={{
                                    fontSize: "16px",
                                    fontWeight: 800,
                                    color: "#16A34A",
                                    fontFamily: "Inter, sans-serif",
                                    lineHeight: 1.2,
                                }}
                            >
                                {p.value}{" "}
                                <span
                                    style={{
                                        fontSize: "10px",
                                        fontWeight: 400,
                                        color: "#9CA3AF",
                                    }}
                                >
                                    {p.unit}
                                </span>
                            </div>
                            <div
                                style={{
                                    fontSize: "9px",
                                    fontFamily: "Inter, sans-serif",
                                }}
                                className="text-gray-400"
                            >
                                Ref: {p.ref}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── 9. ACTION ZONE ───────────────────────────────────────────────────────────
function ActionZone() {
    const actions = [
        {
            emoji: "🔴",
            title: "Immediate Focus",
            bg: "#FEF2F2",
            border: "#FCA5A5",
            titleColor: "#DC2626",
            items: [
                "Consult cardiologist for LDL evaluation",
                "Initiate dietary intervention now",
                "Consider statin therapy assessment",
                "Stop smoking if applicable",
            ],
        },
        {
            emoji: "🟡",
            title: "3-Month Plan",
            bg: "#FFFBEB",
            border: "#FCD34D",
            titleColor: "#D97706",
            items: [
                "Adopt Mediterranean diet pattern",
                "30 min aerobic exercise, 5x/week",
                "Monthly lipid panel monitoring",
                "Reduce sugar & refined carbohydrates",
            ],
        },
        {
            emoji: "🟢",
            title: "Long-Term Maintenance",
            bg: "#F0FDF4",
            border: "#86EFAC",
            titleColor: "#16A34A",
            items: [
                "Annual comprehensive lipid screening",
                "Maintain BMI within 18.5–24.9",
                "Sustain omega-3 supplementation",
                "Regular cardiovascular check-ups",
            ],
        },
    ];

    return (
        <div className="mx-7 mb-5">
            <div className="flex items-center gap-2 mb-3">
                <div
                    className="w-1 h-4 rounded-full"
                    style={{ backgroundColor: "#2D4A9A" }}
                />
                <span
                    style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        fontFamily: "Inter, sans-serif",
                        color: "#6B7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                    }}
                >
                    Profile Action Zone
                </span>
            </div>

            <div
                className="grid gap-3"
                style={{ gridTemplateColumns: "1fr 1fr 1fr" }}
            >
                {actions.map((a) => (
                    <div
                        key={a.title}
                        className="px-4 py-3 rounded-xl"
                        style={{
                            backgroundColor: a.bg,
                            border: `1px solid ${a.border}`,
                        }}
                    >
                        <div className="flex items-center gap-2 mb-2.5">
                            <span style={{ fontSize: "15px" }}>
                                {a.emoji}
                            </span>
                            <span
                                style={{
                                    fontSize: "11px",
                                    fontWeight: 700,
                                    color: a.titleColor,
                                    fontFamily: "Inter, sans-serif",
                                }}
                            >
                                {a.title}
                            </span>
                        </div>
                        <ul className="space-y-1">
                            {a.items.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-1.5"
                                    style={{
                                        fontSize: "10.5px",
                                        lineHeight: 1.55,
                                        fontFamily: "Inter, sans-serif",
                                        color: "#374151",
                                    }}
                                >
                                    <span
                                        className="flex-shrink-0 mt-0.5"
                                        style={{ color: a.titleColor }}
                                    >
                                        ›
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── 10. FOOTER WITH WAVE ─────────────────────────────────────────────────────
function ReportFooter() {
    return (
        <div>
            {/* Footer content strip */}
            <div
                className="px-8 py-4 flex items-start justify-between"
                style={{ borderTop: "1px solid #E5E7EB" }}
            >
                <div className="flex-1 mr-8">
                    <span
                        style={{
                            fontSize: "9px",
                            fontWeight: 600,
                            fontFamily: "Inter, sans-serif",
                            color: "#9CA3AF",
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                        }}
                    >
                        Disclaimer:{" "}
                    </span>
                    <span
                        style={{
                            fontSize: "9px",
                            fontFamily: "Inter, sans-serif",
                            color: "#9CA3AF",
                            lineHeight: 1.6,
                        }}
                    >
                        This report is intended for clinical use by
                        qualified healthcare professionals. Results should
                        be interpreted in context of the patient's medical
                        history. This report does not constitute a medical
                        diagnosis. Laboratory values may vary by method and
                        instrument used.
                    </span>
                </div>
                <div className="flex-shrink-0 text-right">
                    <div
                        style={{
                            fontSize: "9px",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-400"
                    >
                        NexaHealth Diagnostics · NABL & ISO 15189 Accredited
                    </div>
                    <div
                        style={{
                            fontSize: "9px",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-400 mt-0.5"
                    >
                        📞 +1-800-NEXALAB · lab@nexahealth.com
                    </div>
                    <div
                        style={{
                            fontSize: "9px",
                            fontFamily: "Inter, sans-serif",
                        }}
                        className="text-gray-400"
                    >
                        www.nexahealth.com
                    </div>
                </div>
            </div>

            {/* Wave Footer */}
            <div
                className="relative overflow-hidden"
                style={{ height: "96px" }}
            >
                {/* Main gradient background */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to right, #2D4A9A 0%, #2480BE 40%, #20BFDD 100%)",
                    }}
                />
                {/* Wave 1 – primary white overlay */}
                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 951 276"
                    preserveAspectRatio="none"
                >
                    <path
                        d={svgPaths.p17d64700}
                        fill="white"
                        fillOpacity="0.12"
                    />
                </svg>
                {/* Wave 2 – secondary overlays */}
                <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 1098 276"
                    preserveAspectRatio="none"
                >
                    <path
                        d={svgPaths.p135cb270}
                        fill="white"
                        fillOpacity="0.10"
                    />
                    <path
                        d={svgPaths.p39a0f400}
                        fill="white"
                        fillOpacity="0.08"
                    />
                </svg>
                {/* Wave top edge highlight */}
                <svg
                    className="absolute top-0 left-0 w-full"
                    viewBox="0 0 794 20"
                    preserveAspectRatio="none"
                    style={{ height: "20px" }}
                >
                    <path
                        d="M0 20 C200 0 594 0 794 20"
                        fill="none"
                        stroke="white"
                        strokeWidth="1"
                        strokeOpacity="0.2"
                    />
                </svg>
            </div>
        </div>
    );
}

// ─── BACKGROUND DECORATIONS ───────────────────────────────────────────────────
function BackgroundDecorations() {
    return (
        <>
            {/* Top-left blob (quarter circle) */}
            <div
                className="absolute pointer-events-none"
                style={{ top: "200px", left: "-40px" }}
            >
                <svg
                    width="280"
                    height="280"
                    viewBox="0 0 321 321"
                    fill="none"
                >
                    <path
                        d={svgPaths.p272ecc00}
                        fill="rgba(32,191,221,0.055)"
                    />
                </svg>
            </div>
            {/* Mid-left blob (rounded rect) */}
            <div
                className="absolute pointer-events-none"
                style={{ top: "590px", left: "-30px" }}
            >
                <svg
                    width="370"
                    height="300"
                    viewBox="0 0 485 321"
                    fill="none"
                >
                    <path
                        d={svgPaths.p24550900}
                        fill="rgba(32,191,221,0.045)"
                    />
                </svg>
            </div>
        </>
    );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export function MedicalReport() {
    return (
        <div
            className="bg-white relative overflow-hidden"
            style={{
                width: "794px",
                fontFamily: "Inter, sans-serif",
                boxShadow:
                    "0 8px 40px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.08)",
            }}
        >
            <BackgroundDecorations />
            <PageHeader />
            <PatientStrip />
            <AnalyticsStrip />
            <ProfileHero />
            <ProfileOverview />
            <AbnormalCard />
            <BorderlineCard />
            <NormalGrid />
            <ActionZone />
            <ReportFooter />
        </div>
    );
}