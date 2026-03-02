import React, { useState, useRef, useEffect } from 'react';

export default function DynamicCoverPage() {
  const [brandColor, setBrandColor] = useState('#0ea5e9'); // Default blue
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Pre-defined theme colors
  const themes = [
    { name: 'Blue', hex: '#0ea5e9', rgb: '14 165 233' },
    { name: 'Orange', hex: '#f97316', rgb: '249 115 22' },
    { name: 'Emerald', hex: '#10b981', rgb: '16 185 129' },
    { name: 'Purple', hex: '#8b5cf6', rgb: '139 92 246' },
    { name: 'Rose', hex: '#f43f5e', rgb: '244 63 94' },
  ];

  const currentTheme = themes.find(t => t.hex === brandColor) || themes[0];

  useEffect(() => {
    // We inject the CSS variables directly into the iframe's contentDocument
    if (iframeRef.current && iframeRef.current.contentDocument) {
      const root = iframeRef.current.contentDocument.documentElement;
      root.style.setProperty('--brand', currentTheme.hex);
      root.style.setProperty('--brand-rgb', currentTheme.rgb);
    }
  }, [brandColor, currentTheme]);

  // Original HTML content of the cover page
  const htmlContent = `
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Smart Health Report — Apex BioAnalytics</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

  <style>
    :root {
      --brand:     #0ea5e9;      
      --brand-rgb: 14 165 233;   
    }

    /* Reset */
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: #080f1a;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      min-height: 100vh;
      padding: 0;
    }

    /* ── A4 Page ──────────────────────────────────────────────────── */
    .page {
      position: relative;
      width: 210mm;
      height: 297mm;
      background: white;
      overflow: hidden;
      flex-shrink: 0;
    }

    /* ── Background Layers ─────────────────────────────────────────── */
    .bg-tint {
      position: absolute; inset: 0; z-index: 0;
      background-color: rgb(var(--brand-rgb) / 0.045);
    }
    .bg-dots {
      position: absolute; inset: 0; z-index: 1;
      background-image: radial-gradient(circle, rgb(var(--brand-rgb) / 0.14) 1px, transparent 1px);
      background-size: 9mm 9mm;
    }
    .bg-stripes {
      position: absolute; inset: 0; z-index: 2;
      background-image: repeating-linear-gradient(
        -45deg, transparent, transparent 18px,
        rgb(var(--brand-rgb) / 0.018) 18px,
        rgb(var(--brand-rgb) / 0.018) 19px
      );
    }

    /* ── Top-right Arcs ────────────────────────────────────────────── */
    .deco-arcs {
      position: absolute; top: 0; right: 0;
      width: 130mm; height: 130mm; z-index: 3; pointer-events: none;
    }
    .deco-arcs svg { width: 100%; height: 100%; }
    .arc-1 { stroke: rgb(var(--brand-rgb) / 0.055); stroke-width: 42; fill: none; }
    .arc-2 { stroke: rgb(var(--brand-rgb) / 0.07);  stroke-width: 32; fill: none; }
    .arc-3 { stroke: rgb(var(--brand-rgb) / 0.09);  stroke-width: 24; fill: none; }
    .arc-4 { stroke: rgb(var(--brand-rgb) / 0.12);  stroke-width: 16; fill: none; }
    .arc-5 { stroke: rgb(var(--brand-rgb) / 0.16);  stroke-width: 10; fill: none; }

    /* ── Bottom-left Circles ───────────────────────────────────────── */
    .deco-circles {
      position: absolute; bottom: 0; left: 0;
      width: 90mm; height: 90mm; z-index: 3;
      pointer-events: none; overflow: hidden;
    }
    .deco-circles svg { width: 100%; height: 100%; }
    .circ-1 { stroke: rgb(var(--brand-rgb) / 0.06); stroke-width: 30; fill: none; }
    .circ-2 { stroke: rgb(var(--brand-rgb) / 0.08); stroke-width: 20; fill: none; }
    .circ-3 { stroke: rgb(var(--brand-rgb) / 0.10); stroke-width: 14; fill: none; }

    /* ── Bottom Wave Sweep ─────────────────────────────────────────── */
    .deco-waves {
      position: absolute; bottom: 0; left: 0; right: 0;
      height: 115mm; z-index: 4; pointer-events: none;
    }
    .deco-waves svg { width: 100%; height: 100%; }
    .wave-1 { fill: rgb(var(--brand-rgb) / 0.06); }
    .wave-2 { fill: rgb(var(--brand-rgb) / 0.10); }
    .wave-3 { fill: rgb(var(--brand-rgb) / 0.07); }

    /* ── Side Bars ─────────────────────────────────────────────────── */
    .left-bar {
      position: absolute; top: 0; left: 0; bottom: 0; width: 7mm; z-index: 10;
      background: linear-gradient(to bottom, var(--brand), rgb(var(--brand-rgb) / 0.65));
    }
    .right-line {
      position: absolute; top: 0; right: 0; bottom: 0; width: 1.5mm; z-index: 10;
      background: linear-gradient(
        to bottom, transparent 10%,
        rgb(var(--brand-rgb) / 0.18) 40%,
        rgb(var(--brand-rgb) / 0.25) 70%,
        transparent 95%
      );
    }

    /* ── Content Wrapper ───────────────────────────────────────────── */
    .content {
      position: absolute; inset: 0; z-index: 20;
      display: flex; flex-direction: column;
      padding: 14mm 16mm 0 18mm;
    }

    /* ── Header ────────────────────────────────────────────────────── */
    .header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
    }
    .header-left { display: flex; align-items: center; gap: 12px; }

    .logo-hex-poly { fill: var(--brand); transition: fill 0.4s ease; }
    .logo-hex-ring { fill: none; stroke: rgba(255,255,255,0.18); stroke-width: 1.5; }
    .logo-cross    { fill: white; opacity: 0.96; }
    .logo-ecg      {
      stroke: rgba(255,255,255,0.42); stroke-width: 2.5;
      fill: none; stroke-linecap: round; stroke-linejoin: round;
    }

    .lab-info { display: flex; flex-direction: column; gap: 2px; }
    .lab-name {
      font-size: 15pt; font-weight: 800; color: #0f172a;
      line-height: 1.2; letter-spacing: -0.02em;
    }
    .lab-tagline {
      font-size: 7.5pt; color: #64748b;
      letter-spacing: 0.18em; font-weight: 600; text-transform: uppercase;
    }
    .lab-underline {
      height: 2.5px; width: 32mm; border-radius: 2px; margin-top: 3px;
      background: linear-gradient(to right, var(--brand), rgb(var(--brand-rgb) / 0.3));
    }

    .header-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
    .iso-badge {
      border: 1.5px solid rgb(var(--brand-rgb) / 0.3);
      border-radius: 8px; padding: 5px 10px; text-align: center;
      background: rgb(var(--brand-rgb) / 0.05);
    }
    .iso-badge .iso-num { font-size: 7pt; color: var(--brand); font-weight: 800; letter-spacing: 0.12em; }
    .iso-badge .iso-sub { font-size: 6pt;  color: #94a3b8;   font-weight: 600; letter-spacing: 0.08em; }
    .established   { font-size: 6.5pt; color: #94a3b8; font-weight: 500; letter-spacing: 0.06em; }

    /* ── Separator Line ────────────────────────────────────────────── */
    .separator {
      margin-top: 8mm; height: 1.5px; border-radius: 2px;
      background: linear-gradient(to right, var(--brand), rgb(var(--brand-rgb) / 0.4), rgb(var(--brand-rgb) / 0.1), transparent);
    }

    /* ── Title Block ───────────────────────────────────────────────── */
    .title-block {
      margin-top: 10mm;
      display: flex; flex-direction: column;
      align-items: center; text-align: center;
    }
    .ornament {
      display: flex; align-items: center; gap: 10px; margin-bottom: 5mm;
    }
    .ornament-line-l { width: 28px; height: 1.5px; background: linear-gradient(to left,  var(--brand), transparent); }
    .ornament-line-r { width: 28px; height: 1.5px; background: linear-gradient(to right, var(--brand), transparent); }
    .ornament-dot {
      width: 7px; height: 7px; border-radius: 50%;
      background: rgb(var(--brand-rgb) / 0.3);
      border: 1.5px solid var(--brand);
    }
    .ornament-text { font-size: 7.5pt; color: var(--brand); letter-spacing: 0.28em; font-weight: 700; }

    .title-main   {
      font-size: 40pt; font-weight: 900; color: #0f172a;
      letter-spacing: -0.03em; line-height: 1; text-transform: uppercase;
    }
    .title-accent {
      font-size: 40pt; font-weight: 900; color: var(--brand);
      letter-spacing: -0.03em; line-height: 1.05; text-transform: uppercase;
    }
    .title-rule {
      margin-top: 5mm; width: 50mm; height: 3px; border-radius: 3px;
      background: linear-gradient(to right, transparent, var(--brand), transparent);
    }
    .title-sub1 {
      margin-top: 4mm; font-size: 10.5pt; color: #475569;
      letter-spacing: 0.06em; line-height: 1.5;
    }
    .title-sub2 { margin-top: 2mm; font-size: 8.5pt; color: #94a3b8; letter-spacing: 0.04em; }
    .report-badge {
      margin-top: 5mm; display: inline-block;
      background: rgb(var(--brand-rgb) / 0.08);
      border: 1px solid rgb(var(--brand-rgb) / 0.22);
      border-radius: 30px; padding: 5px 16px;
    }
    .report-badge span {
      font-size: 8pt; color: var(--brand); font-weight: 700; letter-spacing: 0.1em;
    }

    /* ── ECG Wave ──────────────────────────────────────────────────── */
    .ecg-wrap { margin-top: 8mm; opacity: 0.55; }
    .ecg-wrap svg { width: 100%; height: 38px; }
    .ecg-line {
      stroke: var(--brand); stroke-width: 2.2; fill: none;
      stroke-linecap: round; stroke-linejoin: round;
    }

    /* ── Spacer ────────────────────────────────────────────────────── */
    .spacer { flex: 1; }

    /* ── Patient Section ───────────────────────────────────────────── */
    .patient-section { margin-bottom: 14mm; }
    .patient-label-row { display: flex; align-items: center; gap: 8px; margin-bottom: 3mm; }
    .patient-label-pip {
      width: 3.5px; height: 14px; border-radius: 2px; background: var(--brand);
    }
    .patient-label-text {
      font-size: 7pt; color: var(--brand); font-weight: 800;
      letter-spacing: 0.25em; text-transform: uppercase;
    }
    .patient-label-line {
      flex: 1; height: 1px;
      background: linear-gradient(to right, rgb(var(--brand-rgb) / 0.3), transparent);
    }

    /* ── Patient Card ──────────────────────────────────────────────── */
    .patient-card {
      background: rgba(255,255,255,0.92);
      border-radius: 14px;
      border: 1.5px solid rgb(var(--brand-rgb) / 0.18);
      padding: 14px 18px 14px 22px;
      box-shadow: 0 8px 32px rgb(var(--brand-rgb) / 0.1), 0 2px 8px rgba(0,0,0,0.06),
                  inset 0 1px 0 rgba(255,255,255,0.8);
      position: relative; overflow: hidden;
    }
    .card-strip {
      position: absolute; top: 0; left: 0; width: 5px; height: 100%;
      background: linear-gradient(to bottom, var(--brand), rgb(var(--brand-rgb) / 0.6));
      border-radius: 14px 0 0 14px;
    }
    .card-glow {
      position: absolute; top: 0; right: 0; bottom: 0; width: 50%;
      background: linear-gradient(to left, rgb(var(--brand-rgb) / 0.03), transparent);
      border-radius: 0 14px 14px 0; pointer-events: none;
    }
    .card-top {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 10px; padding-left: 4px;
    }
    .pname-label { font-size: 8pt; color: #94a3b8; font-weight: 600; letter-spacing: 0.1em; margin-bottom: 2px; }
    .pname       { font-size: 18pt; font-weight: 800; color: #0f172a; line-height: 1.1; letter-spacing: -0.02em; }
    .pid         { font-size: 7.5pt; color: #64748b; margin-top: 3px; letter-spacing: 0.06em; }
    .pid span    { color: var(--brand); font-weight: 700; }
    .qr-col      { display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .qr-box {
      padding: 6px; border-radius: 8px;
      border: 1px solid rgb(var(--brand-rgb) / 0.15); background: white;
    }
    .qr-label    { font-size: 5.5pt; color: #94a3b8; letter-spacing: 0.12em; font-weight: 600; }

    .card-divider {
      height: 1px; margin-bottom: 10px; margin-left: 4px;
      background: linear-gradient(to right, rgb(var(--brand-rgb) / 0.25), rgb(var(--brand-rgb) / 0.1), transparent);
    }

    /* ── Details Grid ──────────────────────────────────────────────── */
    .details-grid {
      display: grid; grid-template-columns: repeat(5, 1fr);
      gap: 6px 8px; padding-left: 4px;
    }
    .detail-col { border-right: 1px solid rgb(var(--brand-rgb) / 0.1); padding-right: 8px; }
    .detail-col:last-child { border-right: none; }
    .d-label { font-size: 6pt; color: #94a3b8; font-weight: 700; letter-spacing: 0.14em; margin-bottom: 2px; white-space: nowrap; }
    .d-value { font-size: 9pt; color: #1e293b; font-weight: 700; white-space: nowrap; }

    /* ── Doctor Footer Row ─────────────────────────────────────────── */
    .doctor-row {
      margin-top: 10px; margin-left: 4px; padding-top: 8px;
      border-top: 1px dashed rgb(var(--brand-rgb) / 0.14);
      display: flex; justify-content: space-between; align-items: center;
    }
    .dr-ref    { font-size: 6.5pt; color: #94a3b8; font-weight: 600; letter-spacing: 0.1em; }
    .dr-name   { font-size: 8.5pt; color: #334155; font-weight: 700; }
    .verified  { display: flex; align-items: center; gap: 4px; font-size: 6.5pt; color: #94a3b8; font-weight: 600; letter-spacing: 0.06em; }
    .v-dot     { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #22c55e; }

    /* ── Bottom Accent Strip ───────────────────────────────────────── */
    .bottom-strip {
      position: absolute; bottom: 0; left: 0; right: 0; height: 5.5mm; z-index: 30;
      background: linear-gradient(to right, var(--brand) 0%, rgb(var(--brand-rgb) / 0.75) 60%, var(--brand) 100%);
      display: flex; align-items: center; justify-content: center;
    }
    .strip-text {
      font-size: 5.5pt; color: rgba(255,255,255,0.7);
      letter-spacing: 0.25em; font-weight: 600; text-transform: uppercase;
    }
  </style>
</head>
<body>

<div class="page">
  <div class="bg-tint"></div>
  <div class="bg-dots"></div>
  <div class="bg-stripes"></div>

  <div class="deco-arcs">
    <svg viewBox="0 0 370 370" fill="none">
      <circle cx="370" cy="0" r="280" class="arc-1"/>
      <circle cx="370" cy="0" r="210" class="arc-2"/>
      <circle cx="370" cy="0" r="145" class="arc-3"/>
      <circle cx="370" cy="0" r="85"  class="arc-4"/>
      <circle cx="370" cy="0" r="42"  class="arc-5"/>
    </svg>
  </div>

  <div class="deco-circles">
    <svg viewBox="0 0 256 256" fill="none">
      <circle cx="0" cy="256" r="180" class="circ-1"/>
      <circle cx="0" cy="256" r="120" class="circ-2"/>
      <circle cx="0" cy="256" r="70"  class="circ-3"/>
    </svg>
  </div>

  <div class="deco-waves">
    <svg viewBox="0 0 210 115" preserveAspectRatio="none">
      <path d="M -5 38 C 18 22, 48 46, 78 32 Q 108 18, 140 34 Q 172 50, 215 22 L 215 120 L -5 120 Z" class="wave-1"/>
      <path d="M -5 58 C 22 44, 52 65, 85 54 Q 118 43, 152 58 Q 180 68, 215 50 L 215 120 L -5 120 Z" class="wave-2"/>
      <path d="M -5 76 C 30 64, 62 80, 98 72 Q 130 64, 162 76 Q 188 84, 215 72 L 215 120 L -5 120 Z" class="wave-3"/>
    </svg>
  </div>

  <div class="left-bar"></div>
  <div class="right-line"></div>

  <div class="content">

    <div class="header">
      <div class="header-left">
        <svg width="62" height="62" viewBox="0 0 100 100" fill="none">
          <defs>
            <filter id="lsh"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.28"/></filter>
          </defs>
          <polygon points="50,3 93,26.5 93,73.5 50,97 7,73.5 7,26.5" class="logo-hex-poly" filter="url(#lsh)"/>
          <polygon points="50,11 85,30.5 85,69.5 50,89 15,69.5 15,30.5" class="logo-hex-ring"/>
          <rect x="43" y="23" width="14" height="54" rx="4" class="logo-cross"/>
          <rect x="23" y="43" width="54" height="14" rx="4" class="logo-cross"/>
          <path d="M16 64 L26 64 L32 50 L38 77 L44 40 L50 64 L56 64 L62 51 L67 64 L84 64" class="logo-ecg"/>
        </svg>

        <div class="lab-info">
          <div class="lab-name">Apex BioAnalytics</div>
          <div class="lab-tagline">Diagnostics &amp; Health Sciences</div>
          <div class="lab-underline"></div>
        </div>
      </div>

      <div class="header-right">
        <div class="iso-badge">
          <div class="iso-num">ISO 15189</div>
          <div class="iso-sub">ACCREDITED</div>
        </div>
        <div class="established">ESTABLISHED 2012</div>
      </div>
    </div>

    <div class="separator"></div>

    <div class="title-block">
      <div class="ornament">
        <div class="ornament-line-l"></div>
        <div class="ornament-dot"></div>
        <div class="ornament-text">CONFIDENTIAL MEDICAL DOCUMENT</div>
        <div class="ornament-dot"></div>
        <div class="ornament-line-r"></div>
      </div>
      <div class="title-main">SMART HEALTH</div>
      <div class="title-accent">REPORT</div>
      <div class="title-rule"></div>
      <div class="title-sub1">Personalized Health Intelligence Summary</div>
      <div class="title-sub2">Comprehensive Analysis &amp; Clinical Insights</div>
      <div class="report-badge">
        <span>Complete Blood Count (CBC)</span>
      </div>
    </div>

    <!-- ECG Wave -->
    <div class="ecg-wrap">
      <svg viewBox="0 0 520 60" preserveAspectRatio="xMidYMid meet">
        <path d="M0 30 L70 30 L80 30 L92 8 L100 52 L108 4 L116 56 L124 22 L132 30 L155 30 L200 30 L230 30 L242 30 L254 10 L262 50 L270 6 L278 54 L286 24 L294 30 L315 30 L360 30 L375 30 L385 12 L393 50 L401 7 L409 53 L417 25 L425 30 L450 30 L520 30" class="ecg-line"/>
      </svg>
    </div>

    <div class="spacer"></div>

    <div class="patient-section">
      <div class="patient-label-row">
        <div class="patient-label-pip"></div>
        <div class="patient-label-text">Patient Information</div>
        <div class="patient-label-line"></div>
      </div>

      <div class="patient-card">
        <div class="card-strip"></div>
        <div class="card-glow"></div>

        <div class="card-top">
          <div>
            <div class="pname-label">FULL NAME</div>
            <div class="pname">Jonathan Marcus Doe</div>
            <div class="pid">Patient ID: <span>PID-20260228</span></div>
          </div>
          <div class="qr-col">
            <div class="qr-box"><svg width="58" height="58" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="2" width="20" height="20" rx="3" stroke="#0f172a" stroke-width="2.5" fill="none"/>
  <rect x="7" y="7" width="10" height="10" rx="1.5" fill="#0f172a"/>
  <rect x="42" y="2" width="20" height="20" rx="3" stroke="#0f172a" stroke-width="2.5" fill="none"/>
  <rect x="47" y="7" width="10" height="10" rx="1.5" fill="#0f172a"/>
  <rect x="2" y="42" width="20" height="20" rx="3" stroke="#0f172a" stroke-width="2.5" fill="none"/>
  <rect x="7" y="47" width="10" height="10" rx="1.5" fill="#0f172a"/>
  <rect x="26" y="2" width="4" height="4" fill="#0f172a"/>
  <rect x="32" y="2" width="4" height="4" fill="#0f172a"/>
  <rect x="38" y="2" width="4" height="4" fill="#0f172a"/>
</svg></div>
            <div class="qr-label">SCAN TO VERIFY</div>
          </div>
        </div>

        <div class="card-divider"></div>

        <div class="details-grid">
          <div class="detail-col">
            <div class="d-label">AGE</div>
            <div class="d-value">42 Yrs</div>
          </div>
          <div class="detail-col">
            <div class="d-label">GENDER</div>
            <div class="d-value">Male</div>
          </div>
          <div class="detail-col">
            <div class="d-label">BLOOD GROUP</div>
            <div class="d-value">B+</div>
          </div>
          <div class="detail-col">
            <div class="d-label">REPORT DATE</div>
            <div class="d-value">Feb 28, 2026</div>
          </div>
          <div class="detail-col">
            <div class="d-label">LAB ID</div>
            <div class="d-value">APX-2026-992</div>
          </div>
        </div>

        <div class="doctor-row">
          <div>
            <span class="dr-ref">REFERRED BY </span>
            <span class="dr-name">Dr. Priya Menon</span>
          </div>
          <div class="verified">
            <span class="v-dot"></span>
            REPORT VERIFIED &amp; AUTHENTICATED
          </div>
        </div>
      </div>
    </div>

  </div>

  <div class="bottom-strip">
    <span class="strip-text">Apex BioAnalytics &middot; Smart Health Report &middot; Feb 28, 2026 &middot; Confidential</span>
  </div>
</div>

</body>
</html>
    `;

  return (
    <div className="flex flex-col items-center bg-[#f8fafc] w-full min-h-screen">
      {/* Control Panel */}
      <div className="w-full bg-white border-b border-gray-200 p-4 sticky top-0 z-50 shadow-sm flex items-center justify-between px-8">
        <div>
          <h2 className="text-sm font-bold text-gray-800">Apex BioAnalytics Cover Theme</h2>
          <p className="text-xs text-gray-500">Pick a color to instantly transform the entire document.</p>
        </div>

        <div className="flex gap-3">
          {themes.map(theme => (
            <button
              key={theme.name}
              onClick={() => setBrandColor(theme.hex)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${brandColor === theme.hex ? 'scale-125 border-gray-800 shadow-md' : 'border-transparent hover:scale-110'}`}
              style={{ backgroundColor: theme.hex }}
              title={theme.name}
              aria-label={`Select ${theme.name} theme`}
            />
          ))}
        </div>
      </div>

      {/* Document Viewer Frame */}
      <div className="flex flex-1 w-full justify-center p-8 overflow-y-auto">
        <iframe
          ref={iframeRef}
          title="Smart Health Report Cover"
          srcDoc={htmlContent}
          style={{
            width: '210mm',
            height: '297mm',
            border: 'none',
            boxShadow: '0 20px 40px rgba(0,0,0,0.15), 0 5px 15px rgba(0,0,0,0.05)',
            backgroundColor: '#fff'
          }}
        />
      </div>
    </div>
  );
}