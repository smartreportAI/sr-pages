import React from "react";
import svgPaths from "../../imports/svg-d9xhb7bn6j";
// @ts-ignore
import imgUser from "figma:asset/6349d91e917a8d2b9fcbc02c9cfffaba47376eda.png";
// @ts-ignore
import imgCalendar from "figma:asset/6169de4a2a1a80f4dac3413d973f767a46de1269.png";
// @ts-ignore
import imgChoice from "figma:asset/07476beca2b048483184738c2acd80c35698e06e.png";
import {
  imgGroup,
  imgGroup1,
  imgGroup2,
  imgGroup3,
  imgGroup5,
  imgGroup6,
  imgGroup7,
  imgGroup8,
  imgGroup9,
  imgGroup10,
  imgGroup11,
  imgGroup12,
  imgGroup13,
  imgGroup14,
} from "../../imports/svg-m0vqr";
import {
  FlaskConical,
  SlidersHorizontal,
  LayoutGrid,
  Activity,
  Salad,
  HeartPulse,
  ChevronRight,
} from "lucide-react";

/* ─────────────────────────────────────────────
   Header – blue→cyan gradient + wave overlays
───────────────────────────────────────────── */
function ReportHeader() {
  return (
    <div className="relative w-full overflow-hidden" style={{ height: 120 }}>
      {/* Gradient background masked with wave shape at bottom */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: `url('${imgGroup}'), url('${imgGroup1}')`,
          maskPosition: "2.5px 6.9px, -24px -32px",
          maskRepeat: "no-repeat",
          maskSize: "793px 58px, 848px 94px",
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 796 120"
          fill="none"
        >
          <path d="M0 120V0H796V120H0Z" fill="url(#headerGrad)" />
          <defs>
            <linearGradient id="headerGrad" x1="0" y1="0" x2="796" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#2D4496" />
              <stop offset="0.5" stopColor="#249CC9" />
              <stop offset="1" stopColor="#1BF5FB" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Full gradient (no mask) for the solid part */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 796 120"
        fill="none"
      >
        <path d="M0 120V0H796V120H0Z" fill="url(#headerGrad2)" />
        <defs>
          <linearGradient id="headerGrad2" x1="0" y1="0" x2="796" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#2D4496" />
            <stop offset="0.5" stopColor="#249CC9" />
            <stop offset="1" stopColor="#1BF5FB" />
          </linearGradient>
        </defs>
      </svg>

      {/* Wave overlay 1 */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: `url('${imgGroup2}')`,
          maskSize: "794px 54px",
          maskPosition: "0px 10px",
          maskRepeat: "no-repeat",
        }}
      >
        <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1199.19 171.053">
          <path clipRule="evenodd" d={svgPaths.p1a1cfe80} fill="white" fillOpacity="0.15" fillRule="evenodd" />
          <path clipRule="evenodd" d={svgPaths.p35cf5a40} fill="white" fillOpacity="0.15" fillRule="evenodd" />
        </svg>
      </div>

      {/* Wave overlay 2 */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: `url('${imgGroup3}')`,
          maskSize: "793px 46px",
          maskPosition: "0px 30px",
          maskRepeat: "no-repeat",
        }}
      >
        <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 848.568 275.967">
          <path clipRule="evenodd" d={svgPaths.p9c02c80} fill="white" fillOpacity="0.12" fillRule="evenodd" />
        </svg>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Patient Info Strip
───────────────────────────────────────────── */
function PatientInfoStrip() {
  const items = [
    { icon: imgUser, label: "Patient Name", value: "MR. John Doe", isImg: true },
    { icon: imgChoice, label: "Accession No", value: "NG12589", isImg: true },
    { icon: imgUser, label: "Basic Info", value: "Male • 30 Years", isImg: true },
    { icon: imgCalendar, label: "Test Date", value: "Aug 16, 2023", isImg: true },
  ];

  return (
    <div
      className="w-full"
      style={{
        background: "#F5F5F5",
        borderBottom: "1px solid #E0E0E0",
        padding: "10px 32px",
      }}
    >
      <div className="flex items-center justify-between">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <div
              style={{
                background: "#CFDCF8",
                borderRadius: 5,
                width: 28,
                height: 28,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <img src={item.icon} alt="" style={{ width: 20, height: 20, objectFit: "contain" }} />
            </div>
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#717171", lineHeight: 1.3 }}>
                {item.label}
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: "#1A1A1A", lineHeight: 1.3 }}>
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Section: Title
───────────────────────────────────────────── */
function TitleSection() {
  return (
    <div style={{ textAlign: "center", marginBottom: 40 }}>
      <h1
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 22,
          fontWeight: 600,
          color: "#1A2B5E",
          letterSpacing: "0.04em",
          marginBottom: 10,
        }}
      >
        HOW TO READ YOUR SMART REPORT
      </h1>
      <div
        style={{
          width: 64,
          height: 3,
          background: "linear-gradient(90deg, #2D4496, #1BF5FB)",
          margin: "0 auto 14px auto",
          borderRadius: 2,
        }}
      />
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 12,
          color: "#555",
          lineHeight: 1.6,
          maxWidth: 520,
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
  { icon: SlidersHorizontal, label: "Sliders", desc: "Range indicator" },
  { icon: LayoutGrid, label: "Profiles", desc: "Marker groups" },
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
        borderRadius: 10,
        padding: "24px 20px",
        marginBottom: 36,
      }}
    >
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 11,
          fontWeight: 600,
          color: "#2D4496",
          letterSpacing: "0.1em",
          textAlign: "center",
          marginBottom: 20,
          textTransform: "uppercase",
        }}
      >
        Smart Report Flow
      </p>

      <div className="flex items-start justify-center" style={{ gap: 0 }}>
        {flowSteps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={i} className="flex items-start" style={{ gap: 0 }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: 90,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #2D4496, #249CC9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                    boxShadow: "0 2px 8px rgba(45,68,150,0.18)",
                  }}
                >
                  <Icon size={20} color="white" strokeWidth={1.6} />
                </div>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#1A2B5E",
                    textAlign: "center",
                    marginBottom: 3,
                    lineHeight: 1.3,
                  }}
                >
                  {step.label}
                </p>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 9.5,
                    color: "#888",
                    textAlign: "center",
                    lineHeight: 1.4,
                  }}
                >
                  {step.desc}
                </p>
              </div>

              {i < flowSteps.length - 1 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    paddingTop: 12,
                    paddingLeft: 2,
                    paddingRight: 2,
                  }}
                >
                  <ChevronRight size={18} color="#249CC9" strokeWidth={2} />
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
    lines: [
      "Individual test values",
      "with reference ranges",
      "showing normal / abnormal",
      "status for each marker",
    ],
  },
  {
    heading: "PROFILES",
    icon: LayoutGrid,
    iconColor: "#0891B2",
    bgColor: "#EFF9FC",
    lines: [
      "Grouped markers",
      "showing pattern",
      "across related tests",
      "e.g. Lipid, Liver, Kidney",
    ],
  },
  {
    heading: "RISK SCORE",
    icon: Activity,
    iconColor: "#BE123C",
    bgColor: "#FFF1F4",
    lines: [
      "Overall score",
      "0–100 scale",
      "based on profile patterns",
      "and clinical guidelines",
    ],
  },
];

function ThreeColumnSection() {
  return (
    <div style={{ marginBottom: 36 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
        }}
      >
        {columns.map((col, i) => {
          const Icon = col.icon;
          return (
            <div
              key={i}
              style={{
                background: col.bgColor,
                border: "1px solid rgba(0,0,0,0.06)",
                borderRadius: 8,
                padding: "20px 18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 6,
                    background: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                  }}
                >
                  <Icon size={16} color={col.iconColor} strokeWidth={1.8} />
                </div>
                <p
                  style={{
                    fontFamily: "Inter, Helvetica, sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#1A2B5E",
                    letterSpacing: "0.05em",
                  }}
                >
                  {col.heading}
                </p>
              </div>
              <div
                style={{
                  borderTop: "1px solid rgba(0,0,0,0.07)",
                  paddingTop: 12,
                }}
              >
                {col.lines.map((line, j) => (
                  <p
                    key={j}
                    style={{
                      fontFamily: "Inter, Helvetica, sans-serif",
                      fontSize: 11,
                      color: "#444",
                      lineHeight: 1.7,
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
   Section: Diet & Recommendations Explained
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
        padding: "16px 20px",
        marginBottom: 36,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
        <Salad size={16} color="#249CC9" strokeWidth={1.8} />
        <p
          style={{
            fontFamily: "Inter, Helvetica, sans-serif",
            fontSize: 13,
            fontWeight: 600,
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
          fontSize: 11,
          color: "#555",
          lineHeight: 1.75,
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
   Section: Color Legend
───────────────────────────────────────────── */
const legendItems = [
  {
    color: "#4CAF50",
    bgColor: "#F0FBF0",
    borderColor: "#C8E6C9",
    emoji: "🟢",
    label: "Normal",
    desc: "Result is within the healthy reference range. No action needed.",
  },
  {
    color: "#F4B400",
    bgColor: "#FFFBEE",
    borderColor: "#FFE082",
    emoji: "🟡",
    label: "Borderline",
    desc: "Result is close to the limit. Monitor and take precautionary steps.",
  },
  {
    color: "#E57373",
    bgColor: "#FFF5F5",
    borderColor: "#FFCDD2",
    emoji: "🔴",
    label: "High / Low",
    desc: "Result is outside the reference range. Consult your physician.",
  },
];

function ColorLegend() {
  return (
    <div style={{ marginBottom: 36 }}>
      <p
        style={{
          fontFamily: "Inter, Helvetica, sans-serif",
          fontSize: 11,
          fontWeight: 600,
          color: "#1A2B5E",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        Color Legend
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {legendItems.map((item, i) => (
          <div
            key={i}
            style={{
              background: item.bgColor,
              border: `1px solid ${item.borderColor}`,
              borderRadius: 8,
              padding: "14px 16px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: item.color,
                  flexShrink: 0,
                }}
              />
              <p
                style={{
                  fontFamily: "Inter, Helvetica, sans-serif",
                  fontSize: 12,
                  fontWeight: 600,
                  color: item.color,
                }}
              >
                {item.label}
              </p>
            </div>
            <p
              style={{
                fontFamily: "Inter, Helvetica, sans-serif",
                fontSize: 10.5,
                color: "#555",
                lineHeight: 1.6,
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
   Footer: wave decoration + disclaimer
───────────────────────────────────────────── */
function ReportFooter() {
  return (
    <div style={{ marginTop: "auto" }}>
      {/* Disclaimer */}
      <div
        style={{
          textAlign: "center",
          padding: "14px 32px 16px",
          borderTop: "1px solid #E8EEF8",
          marginBottom: 0,
        }}
      >
        <p
          style={{
            fontFamily: "Inter, Helvetica, sans-serif",
            fontSize: 8.5,
            color: "#777777",
            lineHeight: 1.6,
          }}
        >
          This smart report supports health understanding and does not replace medical consultation.
          All values should be interpreted by a qualified healthcare professional.
        </p>
      </div>

      {/* Wave footer */}
      <div className="relative w-full overflow-hidden" style={{ height: 100 }}>
        {/* Bottom wave layer 1 */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url('${imgGroup5}'), url('${imgGroup6}'), url('${imgGroup7}'), url('${imgGroup8}')`,
            maskPosition: "19px 68px, -93px -13px, -93px -13px, -93px 69px",
            maskRepeat: "no-repeat",
          }}
        >
          <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 832 242">
            <path d={svgPaths.p3086ff00} fill="url(#footerGrad1)" />
            <defs>
              <linearGradient id="footerGrad1" x1="812" y1="179" x2="27" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#2D4A9A" />
                <stop offset="0.5" stopColor="#2490C2" />
                <stop offset="1" stopColor="#1CEAF5" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Bottom wave layer 2 */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url('${imgGroup9}'), url('${imgGroup10}'), url('${imgGroup11}')`,
            maskPosition: "113px 0px, 0px -119px, 0px -119px",
            maskRepeat: "no-repeat",
          }}
        >
          <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 951 277">
            <path clipRule="evenodd" d={svgPaths.p17d64700} fill="white" fillOpacity="0.18" fillRule="evenodd" />
          </svg>
        </div>

        {/* Bottom wave layer 3 */}
        <div
          className="absolute inset-0"
          style={{
            maskImage: `url('${imgGroup12}'), url('${imgGroup13}'), url('${imgGroup14}')`,
            maskPosition: "254px 30px, 141px -181px, 141px -181px",
            maskRepeat: "no-repeat",
          }}
        >
          <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1098 277">
            <path clipRule="evenodd" d={svgPaths.p135cb270} fill="white" fillOpacity="0.18" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p39a0f400} fill="white" fillOpacity="0.18" fillRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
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
        boxShadow: "0 4px 40px rgba(0,0,0,0.12)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <ReportHeader />

      {/* Patient info strip */}
      <PatientInfoStrip />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          padding: "36px 48px 0 48px",
        }}
      >
        <TitleSection />
        <FlowDiagram />
        <ThreeColumnSection />
        <DietSection />
        <ColorLegend />
      </div>

      {/* Footer */}
      <ReportFooter />
    </div>
  );
}