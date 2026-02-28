import React from 'react';
import Tabloid from "../imports/Tabloid69";

/* ─────────────────────────────────────────────
   RISK SCORE GAUGE  (stroke-dasharray approach)
   270° arc, gap at 6 o'clock (bottom centre)
   rotate(135°) so stroke starts at bottom-left
───────────────────────────────────────────── */
function RiskGauge({ score = 68 }: { score?: number }) {
  const r = 80;
  const cx = 110;
  const cy = 108;
  const sw = 13;
  const C = 2 * Math.PI * r; // ≈ 502.65

  // 270° track
  const trackLen = C * 0.75;
  // filled portion
  const fillLen = trackLen * (score / 100);

  const color =
    score >= 80 ? "#4CAF50" : score >= 50 ? "#E9A84C" : "#E57373";
  const label =
    score >= 80 ? "Low Risk" : score >= 50 ? "Moderate Risk" : "High Risk";

  // Needle-tip dots to show scale endpoints
  // bottom-left  = 135° SVG  → after rotate(135): original 0° = right → 135° = bottom-left
  // bottom-right = 45°  SVG
  const pt = (angleDeg: number) => ({
    x: cx + (r + sw / 2 + 5) * Math.cos((angleDeg * Math.PI) / 180),
    y: cy + (r + sw / 2 + 5) * Math.sin((angleDeg * Math.PI) / 180),
  });
  const pStart = pt(135); // bottom-left tip
  const pEnd = pt(45);    // bottom-right tip

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* ── SVG gauge ── */}
      <svg
        width="220"
        height="186"
        viewBox="0 0 220 186"
        style={{ overflow: "visible" }}
      >
        {/* ── Outer subtle ring (decorative) ── */}
        <circle
          cx={cx}
          cy={cy}
          r={r + sw / 2 + 9}
          fill="none"
          stroke="#EFF4FB"
          strokeWidth="1"
          strokeDasharray={`${C * 1.12 * 0.75} ${C * 1.12 * 0.25}`}
          transform={`rotate(135 ${cx} ${cy})`}
        />

        {/* ── Track (grey arc) ── */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#E8EEF6"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={`${trackLen} ${C - trackLen}`}
          transform={`rotate(135 ${cx} ${cy})`}
        />

        {/* ── Fill arc (coloured) ── */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeDasharray={`${fillLen} ${C - fillLen}`}
          transform={`rotate(135 ${cx} ${cy})`}
          style={{ filter: `drop-shadow(0 0 4px ${color}55)` }}
        />

        {/* ── Scale start dot (0) ── */}
        <circle cx={pStart.x} cy={pStart.y} r="3" fill="#C8D6EA" />
        {/* ── Scale end dot (100) ── */}
        <circle cx={pEnd.x} cy={pEnd.y} r="3" fill="#C8D6EA" />

        {/* ── Scale labels ── */}
        <text
          x={pStart.x - 2}
          y={pStart.y + 12}
          textAnchor="middle"
          fill="#AABACE"
          fontSize="9"
          fontFamily="Inter, sans-serif"
        >
          0
        </text>
        <text
          x={pEnd.x + 2}
          y={pEnd.y + 12}
          textAnchor="middle"
          fill="#AABACE"
          fontSize="9"
          fontFamily="Inter, sans-serif"
        >
          100
        </text>

        {/* ── Centre: score number ── */}
        <text
          x={cx}
          y={cy - 10}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#1A2B4A"
          fontSize="44"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
          letterSpacing="-1"
        >
          {score}
        </text>

        {/* ── Thin rule ── */}
        <line
          x1={cx - 22}
          y1={cy + 14}
          x2={cx + 22}
          y2={cy + 14}
          stroke="#DDE5F0"
          strokeWidth="1"
        />

        {/* ── "out of 100" ── */}
        <text
          x={cx}
          y={cy + 28}
          textAnchor="middle"
          dominantBaseline="middle"
          fill="#9AAABF"
          fontSize="11"
          fontFamily="Inter, sans-serif"
        >
          out of 100
        </text>
      </svg>

      {/* ── Risk label (outside SVG, below arc gap) ── */}
      <div style={{ marginTop: "-10px", textAlign: "center" }}>
        <span
          style={{
            fontSize: "14px",
            fontWeight: "600",
            color: color,
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.02em",
          }}
        >
          {label}
        </span>
      </div>

      {/* ── Legend dots ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginTop: "10px",
        }}
      >
        {[
          { label: "Low", color: "#4CAF50" },
          { label: "Moderate", color: "#E9A84C" },
          { label: "High", color: "#E57373" },
        ].map((item) => (
          <div
            key={item.label}
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <div
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                backgroundColor: item.color,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontSize: "9px",
                color: "#8896B0",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HEALTH DISTRIBUTION  (right column)
───────────────────────────────────────────── */
function HealthDistribution() {
  const data = [
    { label: "Normal", count: 18, color: "#4CAF50", pct: 75 },
    { label: "Borderline", count: 4, color: "#F4B400", pct: 17 },
    { label: "High", count: 2, color: "#E57373", pct: 8 },
  ];
  const total = 24;

  return (
    <div>
      {/* Heading */}
      <p
        style={{
          margin: "0 0 14px",
          fontSize: "10px",
          fontWeight: "600",
          color: "#6B7A99",
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          fontFamily: "Inter, sans-serif",
        }}
      >
        Health Distribution
      </p>

      {/* Stat row */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              flex: 1,
              borderRadius: "6px",
              padding: "8px 6px 8px",
              backgroundColor: d.color + "12",
              borderTop: `3px solid ${d.color}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: d.color,
                fontFamily: "Inter, sans-serif",
                lineHeight: 1.1,
              }}
            >
              {d.count}
            </div>
            <div
              style={{
                fontSize: "9px",
                color: "#8896B0",
                fontFamily: "Inter, sans-serif",
                marginTop: "2px",
              }}
            >
              {d.label}
            </div>
          </div>
        ))}
      </div>

      {/* Stacked bar */}
      <div
        style={{
          display: "flex",
          height: "16px",
          borderRadius: "4px",
          overflow: "hidden",
          marginBottom: "16px",
          gap: "2px",
        }}
      >
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              width: `${(d.count / total) * 100}%`,
              backgroundColor: d.color,
              borderRadius: "3px",
            }}
          />
        ))}
      </div>

      {/* Legend rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
        {data.map((d) => (
          <div
            key={d.label}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <div
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "2px",
                  backgroundColor: d.color,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: "11px",
                  color: "#3A4A6B",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {d.label}
              </span>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              {/* Progress bar */}
              <div
                style={{
                  width: "54px",
                  height: "5px",
                  backgroundColor: "#EEF2F8",
                  borderRadius: "3px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${d.pct}%`,
                    height: "100%",
                    backgroundColor: d.color,
                    borderRadius: "3px",
                  }}
                />
              </div>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  color: "#1A2B4A",
                  minWidth: "18px",
                  textAlign: "right",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {d.count}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer rule */}
      <div
        style={{
          marginTop: "16px",
          paddingTop: "12px",
          borderTop: "1px solid #EEF2F8",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "10px",
            color: "#9AAABF",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Total parameters
        </p>
        <span
          style={{
            fontSize: "13px",
            fontWeight: "700",
            color: "#1A2B4A",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {total}
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION HEADING
───────────────────────────────────────────── */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <p
        style={{
          margin: 0,
          fontSize: "11px",
          fontWeight: "700",
          color: "#1A2B4A",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {children}
      </p>
      <div
        style={{
          marginTop: "5px",
          height: "2px",
          width: "32px",
          background: "linear-gradient(90deg, #2D7DD2 0%, #20BFDD 100%)",
          borderRadius: "2px",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   THIN DIVIDER
───────────────────────────────────────────── */
function Divider({ my = 20 }: { my?: number }) {
  return (
    <div
      style={{
        height: "1px",
        backgroundColor: "#EEF2F8",
        margin: `${my}px 0`,
      }}
    />
  );
}

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function App() {
  const insights = [
    {
      label: "LDL cholesterol mildly elevated",
      detail: "3.4 mmol/L · 0.6 mmol/L above optimal threshold",
      color: "#F4B400",
      tag: "Borderline",
    },
    {
      label: "Vitamin D below optimal range",
      detail: "18 ng/mL · insufficiency defined as < 20 ng/mL",
      color: "#E57373",
      tag: "High",
    },
    {
      label: "Liver profile within normal limits",
      detail: "ALT 28 U/L · AST 24 U/L · bilirubin 0.9 mg/dL",
      color: "#4CAF50",
      tag: "Normal",
    },
  ];

  const steps = [
    "Repeat fasting lipid panel in 3 months",
    "Begin Vitamin D3 supplementation (2 000 IU/day)",
    "Reduce dietary saturated fat (< 7% of kcal)",
    "Schedule follow-up with primary care physician",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#C8D4E0",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "36px 16px 52px",
        fontFamily: "Inter, Helvetica, sans-serif",
      }}
    >
      {/* ── A4 page ── */}
      <div
        style={{
          position: "relative",
          width: "794px",
          height: "1123px",        /* exact A4 so Tabloid waves sit correctly */
          backgroundColor: "#ffffff",
          boxShadow: "0 8px 40px rgba(0,0,0,0.22)",
          overflow: "hidden",
        }}
      >
        {/* ── Tabloid background (patient strip + blobs + wave footer) ── */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "794px",
            height: "1123px",
          }}
        >
          <Tabloid />
        </div>

        {/* ── Report content ── */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            paddingTop: "94px",       /* just below 77px patient strip */
            paddingLeft: "38px",
            paddingRight: "38px",
            paddingBottom: "0",
          }}
        >
          {/* ══ TITLE ══ */}
          <div style={{ textAlign: "center", marginBottom: "22px" }}>
            <h1
              style={{
                margin: 0,
                fontSize: "19px",
                fontWeight: "600",
                color: "#1A2B4A",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Executive Health Summary
            </h1>
            <div
              style={{
                margin: "8px auto 0",
                height: "2px",
                width: "72px",
                background: "linear-gradient(90deg, #2D7DD2 0%, #20BFDD 100%)",
                borderRadius: "2px",
              }}
            />
          </div>

          {/* ══ TWO-COLUMN MAIN ══ */}
          <div
            style={{
              display: "flex",
              gap: "0",
              alignItems: "stretch",
              marginBottom: "0",
            }}
          >
            {/* LEFT — gauge (55%) */}
            <div
              style={{
                flex: "0 0 55%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                paddingRight: "20px",
                paddingBottom: "12px",
              }}
            >
              <RiskGauge score={68} />
            </div>

            {/* Vertical divider */}
            <div
              style={{
                width: "1px",
                backgroundColor: "#E8EEF4",
                flexShrink: 0,
                alignSelf: "stretch",
              }}
            />

            {/* RIGHT — distribution (45%) */}
            <div
              style={{
                flex: "0 0 calc(45% - 1px)",
                paddingLeft: "22px",
                paddingTop: "6px",
                paddingBottom: "12px",
              }}
            >
              <HealthDistribution />
            </div>
          </div>

          <Divider my={18} />

          {/* ══ TOP 3 INSIGHTS ══ */}
          <div style={{ marginBottom: "0" }}>
            <SectionHeading>Top 3 Insights</SectionHeading>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              {insights.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "10px 12px",
                    backgroundColor: item.color + "08",
                    borderLeft: `3px solid ${item.color}`,
                    borderRadius: "0 4px 4px 0",
                  }}
                >
                  {/* Circle number */}
                  <div
                    style={{
                      flexShrink: 0,
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      backgroundColor: item.color + "20",
                      border: `1.5px solid ${item.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: "0px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: "700",
                        color: item.color,
                      }}
                    >
                      {idx + 1}
                    </span>
                  </div>

                  {/* Text */}
                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "12px",
                        fontWeight: "600",
                        color: "#1A2B4A",
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      style={{
                        margin: "3px 0 0",
                        fontSize: "10px",
                        color: "#7A8BAA",
                      }}
                    >
                      {item.detail}
                    </p>
                  </div>

                  {/* Tag badge */}
                  <div
                    style={{
                      flexShrink: 0,
                      padding: "2px 7px",
                      borderRadius: "10px",
                      backgroundColor: item.color + "18",
                      border: `1px solid ${item.color}44`,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "9px",
                        fontWeight: "600",
                        color: item.color,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Divider my={18} />

          {/* ══ WHAT THIS MEANS ══ */}
          <div>
            <SectionHeading>What This Means</SectionHeading>
            <p
              style={{
                margin: 0,
                fontSize: "11.5px",
                color: "#3A4A6B",
                lineHeight: "1.75",
                maxWidth: "640px",
              }}
            >
              Overall health risk is{" "}
              <strong style={{ color: "#E9A84C" }}>moderate</strong>, driven
              primarily by mild lipid imbalance and suboptimal Vitamin D levels.
              Both factors respond well to targeted lifestyle adjustments.
              Cardiovascular and hepatic markers are reassuring. A structured
              3-month re-evaluation is recommended to confirm trend direction.
            </p>
          </div>

          <Divider my={18} />

          {/* ══ RECOMMENDED NEXT STEPS ══ */}
          <div>
            <SectionHeading>Recommended Next Steps</SectionHeading>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "8px 28px",
              }}
            >
              {steps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "9px",
                  }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      border: "1.5px solid #2D7DD2",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginTop: "1px",
                    }}
                  >
                    <div
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        backgroundColor: "#2D7DD2",
                      }}
                    />
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "11px",
                      color: "#3A4A6B",
                      lineHeight: "1.5",
                    }}
                  >
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Divider my={18} />

          {/* ══ DISCLAIMER ══ */}
          <div style={{ textAlign: "center" }}>
            <p
              style={{
                margin: 0,
                fontSize: "8.5px",
                color: "#9AAABF",
                letterSpacing: "0.025em",
                lineHeight: "1.65",
              }}
            >
              This smart report supports health understanding and does not
              replace medical consultation. All values should be interpreted by a
              qualified healthcare professional.
              <br />
              Report generated: Aug 16, 2023 &nbsp;·&nbsp; Lab ID: NG12589
              &nbsp;·&nbsp; Version 1.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
