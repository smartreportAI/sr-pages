import React from 'react';
// @ts-ignore
import imgUser from "figma:asset/6349d91e917a8d2b9fcbc02c9cfffaba47376eda.png";
// @ts-ignore
import imgCalendar from "figma:asset/6169de4a2a1a80f4dac3413d973f767a46de1269.png";
// @ts-ignore
import imgChoice from "figma:asset/07476beca2b048483184738c2acd80c35698e06e.png";
import {
  FlaskConical,
  SlidersHorizontal,
  LayoutGrid,
  Activity,
  Salad,
  HeartPulse,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Compact Logo + Header Bar
───────────────────────────────────────────── */
function CompactHeader() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 28px 0 28px",
      }}
    >
      {/* Logo Mark */}
      <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 7,
            background: "linear-gradient(135deg, #2D4496 0%, #249CC9 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <ShieldCheck size={15} color="white" strokeWidth={2} />
        </div>
        <div>
          <p
            style={{
              fontFamily: "Inter, Helvetica, sans-serif",
              fontSize: 11,
              fontWeight: 700,
              color: "#1A2B5E",
              letterSpacing: "0.06em",
              lineHeight: 1.1,
            }}
          >
            SMART REPORT
          </p>
          <p
            style={{
              fontFamily: "Inter, Helvetica, sans-serif",
              fontSize: 8,
              color: "#6B7280",
              letterSpacing: "0.04em",
              lineHeight: 1.2,
            }}
          >
            Comprehensive Health Analysis
          </p>
        </div>
      </div>

      {/* Right badge */}
      <div
        style={{
          background: "linear-gradient(90deg, #EEF3FF, #E8F6FC)",
          border: "1px solid #C7D9F5",
          borderRadius: 5,
          padding: "3px 10px",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, Helvetica, sans-serif",
            fontSize: 8,
            fontWeight: 600,
            color: "#2D4496",
            letterSpacing: "0.08em",
          }}
        >
          GUIDE PAGE
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Thin gradient accent line
───────────────────────────────────────────── */
function AccentDivider() {
  return (
    <div
      style={{
        height: 3,
        background: "linear-gradient(90deg, #2D4496 0%, #249CC9 55%, #1BF5FB 100%)",
        margin: "8px 0 0 0",
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   Improved Patient Info Strip
───────────────────────────────────────────── */
const patientItems = [
  { icon: imgUser, label: "Patient Name", value: "MR. John Doe", accent: "#2D4496" },
  { icon: imgChoice, label: "Accession No", value: "NG12589", accent: "#0891B2" },
  { icon: imgUser, label: "Basic Info", value: "Male • 30 Yrs", accent: "#2D4496" },
  { icon: imgCalendar, label: "Test Date", value: "Aug 16, 2023", accent: "#0891B2" },
];

function PatientInfoStrip() {
  return (
    <div
      style={{
        background: "#F7F9FF",
        borderBottom: "1px solid #DDE6F5",
        padding: "8px 28px",
        display: "flex",
        gap: 0,
      }}
    >
      {patientItems.map((item, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 9,
            padding: "0 12px",
            borderRight: i < patientItems.length - 1 ? "1px solid #DDE6F5" : "none",
          }}
        >
          {/* Icon badge */}
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 7,
              background: "#EEF3FF",
              border: `1px solid ${item.accent}22`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <img
              src={item.icon}
              alt=""
              style={{ width: 17, height: 17, objectFit: "contain", opacity: 0.85 }}
            />
          </div>

          {/* Text */}
          <div>
            <p
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 9,
                color: "#8B95A8",
                lineHeight: 1.2,
                letterSpacing: "0.03em",
                textTransform: "uppercase",
                fontWeight: 500,
              }}
            >
              {item.label}
            </p>
            <p
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 12,
                fontWeight: 700,
                color: "#1A2B5E",
                lineHeight: 1.3,
                letterSpacing: "0.01em",
              }}
            >
              {item.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Title
───────────────────────────────────────────── */
function TitleSection() {
  return (
    <div style={{ textAlign: "center", marginBottom: 22 }}>
      <h1
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 18,
          fontWeight: 700,
          color: "#1A2B5E",
          letterSpacing: "0.05em",
          marginBottom: 7,
        }}
      >
        HOW TO READ YOUR SMART REPORT
      </h1>
      <div
        style={{
          width: 48,
          height: 2.5,
          background: "linear-gradient(90deg, #2D4496, #1BF5FB)",
          margin: "0 auto 9px auto",
          borderRadius: 2,
        }}
      />
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 10.5,
          color: "#6B7280",
          lineHeight: 1.6,
          maxWidth: 440,
          margin: "0 auto",
        }}
      >
        This page explains how results, profiles, and recommendations are connected.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Smart Report Flow
───────────────────────────────────────────── */
const flowSteps = [
  { icon: FlaskConical, label: "Parameters", desc: "Test values" },
  { icon: SlidersHorizontal, label: "Sliders", desc: "Range bars" },
  { icon: LayoutGrid, label: "Profiles", desc: "Grouped markers" },
  { icon: Activity, label: "Risk Score", desc: "0–100 scale" },
  { icon: Salad, label: "Diet Plan", desc: "Food guidance" },
  { icon: HeartPulse, label: "Lifestyle", desc: "Daily habits" },
];

function FlowDiagram() {
  return (
    <div
      style={{
        background: "#F8FBFF",
        border: "1px solid #E3EBF8",
        borderRadius: 9,
        padding: "16px 16px 14px",
        marginBottom: 20,
      }}
    >
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 9.5,
          fontWeight: 700,
          color: "#2D4496",
          letterSpacing: "0.12em",
          textAlign: "center",
          marginBottom: 14,
          textTransform: "uppercase",
        }}
      >
        Smart Report Flow
      </p>

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
        {flowSteps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 82,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #2D4496, #249CC9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 6,
                    boxShadow: "0 2px 6px rgba(45,68,150,0.20)",
                  }}
                >
                  <Icon size={17} color="white" strokeWidth={1.7} />
                </div>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 10,
                    fontWeight: 600,
                    color: "#1A2B5E",
                    textAlign: "center",
                    marginBottom: 2,
                    lineHeight: 1.3,
                  }}
                >
                  {step.label}
                </p>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 8.5,
                    color: "#9CA3AF",
                    textAlign: "center",
                    lineHeight: 1.3,
                  }}
                >
                  {step.desc}
                </p>
              </div>

              {i < flowSteps.length - 1 && (
                <div style={{ display: "flex", alignItems: "center", paddingTop: 10 }}>
                  <ChevronRight size={15} color="#249CC9" strokeWidth={2.2} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Three Columns
───────────────────────────────────────────── */
const columns = [
  {
    heading: "PARAMETERS",
    icon: FlaskConical,
    iconColor: "#2D4496",
    bgColor: "#EEF3FF",
    borderColor: "#C7D9F5",
    lines: ["Individual test values", "with reference ranges", "showing normal / abnormal", "status per marker"],
  },
  {
    heading: "PROFILES",
    icon: LayoutGrid,
    iconColor: "#0891B2",
    bgColor: "#EFF9FC",
    borderColor: "#A5D8EA",
    lines: ["Grouped markers", "showing pattern", "across related tests", "e.g. Lipid, Liver, Kidney"],
  },
  {
    heading: "RISK SCORE",
    icon: Activity,
    iconColor: "#BE123C",
    bgColor: "#FFF1F4",
    borderColor: "#FECDD3",
    lines: ["Overall score", "0–100 scale", "based on profile patterns", "and clinical guidelines"],
  },
];

function ThreeColumnSection() {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        {columns.map((col, i) => {
          const Icon = col.icon;
          return (
            <div
              key={i}
              style={{
                background: col.bgColor,
                border: `1px solid ${col.borderColor}`,
                borderRadius: 8,
                padding: "14px 14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 9 }}>
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 6,
                    background: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  <Icon size={13} color={col.iconColor} strokeWidth={2} />
                </div>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#1A2B5E",
                    letterSpacing: "0.05em",
                  }}
                >
                  {col.heading}
                </p>
              </div>
              <div style={{ borderTop: `1px solid ${col.borderColor}`, paddingTop: 9 }}>
                {col.lines.map((line, j) => (
                  <p
                    key={j}
                    style={{
                      fontFamily: "Inter, Helvetica, sans-serif",
                      fontSize: 10,
                      color: "#4B5563",
                      lineHeight: 1.65,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Diet & Recommendations
───────────────────────────────────────────── */
function DietSection() {
  return (
    <div
      style={{
        background: "#FAFCFF",
        borderRadius: "0 8px 8px 0",
        borderTop: "1px solid #E3EBF8",
        borderRight: "1px solid #E3EBF8",
        borderBottom: "1px solid #E3EBF8",
        borderLeft: "3px solid #249CC9",
        padding: "12px 16px",
        marginBottom: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
        <Salad size={14} color="#249CC9" strokeWidth={2} />
        <p
          style={{
            fontFamily: "Inter, Helvetica, sans-serif",
            fontSize: 11,
            fontWeight: 700,
            color: "#1A2B5E",
            letterSpacing: "0.05em",
          }}
        >
          DIET &amp; RECOMMENDATIONS EXPLAINED
        </p>
      </div>
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 10,
          color: "#4B5563",
          lineHeight: 1.7,
        }}
      >
        Based on your profile and risk score, personalized guidance is provided in later sections.
        Each recommendation is tailored to your specific test results, helping you make targeted
        lifestyle and dietary adjustments for better health outcomes.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Color Legend with visual elements
───────────────────────────────────────────── */
const legendItems = [
  {
    color: "#4CAF50",
    bgColor: "#F0FBF0",
    borderColor: "#C8E6C9",
    label: "Normal",
    range: "Within healthy range",
    desc: "No action needed. Continue maintaining your current lifestyle.",
    barWidth: "35%",
    barPos: "0%",
    dotPos: "28%",
  },
  {
    color: "#F4B400",
    bgColor: "#FFFBEE",
    borderColor: "#FFE082",
    label: "Borderline",
    range: "Close to the limit",
    desc: "Monitor closely. Take precautionary dietary or lifestyle steps.",
    barWidth: "30%",
    barPos: "35%",
    dotPos: "55%",
  },
  {
    color: "#E57373",
    bgColor: "#FFF5F5",
    borderColor: "#FFCDD2",
    label: "High / Low",
    range: "Outside reference range",
    desc: "Consult your physician. Clinical intervention may be required.",
    barWidth: "35%",
    barPos: "65%",
    dotPos: "78%",
  },
];

function ColorLegend() {
  return (
    <div style={{ marginBottom: 20 }}>
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 10,
          fontWeight: 700,
          color: "#1A2B5E",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        Color Legend
      </p>

      {/* Full range bar */}
      <div style={{ marginBottom: 12, position: "relative" }}>
        <div
          style={{
            height: 6,
            borderRadius: 4,
            background: "linear-gradient(90deg, #4CAF50 0%, #4CAF50 33%, #F4B400 40%, #F4B400 62%, #E57373 68%, #E57373 100%)",
            position: "relative",
            overflow: "visible",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3 }}>
          {["0", "25", "50", "75", "100"].map((n) => (
            <p
              key={n}
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 8,
                color: "#9CA3AF",
              }}
            >
              {n}
            </p>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {legendItems.map((item, i) => (
          <div
            key={i}
            style={{
              background: item.bgColor,
              border: `1px solid ${item.borderColor}`,
              borderRadius: 8,
              padding: "11px 12px",
              overflow: "hidden",
            }}
          >
            {/* Mini bar visual */}
            <div
              style={{
                height: 4,
                borderRadius: 3,
                background: "#E5E7EB",
                marginBottom: 8,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: item.barPos,
                  width: item.barWidth,
                  height: "100%",
                  background: item.color,
                  borderRadius: 3,
                }}
              />
              {/* Dot indicator */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: item.dotPos,
                  transform: "translate(-50%, -50%)",
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  background: item.color,
                  border: "2px solid white",
                  boxShadow: `0 0 0 1px ${item.color}`,
                }}
              />
            </div>

            {/* Label row */}
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: item.color,
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontFamily: "Inter, Helvetica, sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  color: item.color,
                }}
              >
                {item.label}
              </p>
            </div>

            <p
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 8.5,
                fontWeight: 600,
                color: "#6B7280",
                marginBottom: 3,
              }}
            >
              {item.range}
            </p>
            <p
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 9,
                color: "#6B7280",
                lineHeight: 1.55,
              }}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Improved Footer / Disclaimer
───────────────────────────────────────────── */
function Disclaimer() {
  return (
    <div
      style={{
        margin: "0 28px",
        borderTop: "1px solid #E8EEF8",
        padding: "10px 0 12px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
      }}
    >
      <ShieldCheck size={11} color="#249CC9" strokeWidth={2} style={{ flexShrink: 0 }} />
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 8.5,
          color: "#249CC9",
          lineHeight: 1.55,
          textAlign: "center",
          letterSpacing: "0.01em",
        }}
      >
        This smart report supports health understanding and does not replace medical consultation.
        All values should be interpreted by a qualified healthcare professional.
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Thin bottom accent
───────────────────────────────────────────── */
function BottomAccent() {
  return (
    <div
      style={{
        height: 3,
        background: "linear-gradient(90deg, #2D4496 0%, #249CC9 55%, #1BF5FB 100%)",
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
export function SmartReportPage() {
  return (
    <div
      style={{
        width: 794,
        minHeight: 1123,
        background: "white",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Inter, Helvetica, sans-serif",
        boxShadow: "0 4px 40px rgba(0,0,0,0.13)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Compact header with logo */}
      <CompactHeader />

      {/* Gradient accent line */}
      <AccentDivider />

      {/* Patient info strip */}
      <PatientInfoStrip />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          padding: "22px 28px 0 28px",
        }}
      >
        <TitleSection />
        <FlowDiagram />
        <ThreeColumnSection />
        <DietSection />
        <ColorLegend />
      </div>

      {/* Disclaimer */}
      <Disclaimer />

      {/* Bottom accent bar */}
      <BottomAccent />
    </div>
  );
}
