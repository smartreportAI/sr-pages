import React from 'react';
export function OrganCard({ icon, name, score, status }: { icon: string; name: string; score: number; status: "healthy" | "monitor" | "attention" }) {
    const getColors = () => {
        switch (status) {
            case "healthy": return { text: "#10b981", bg: "#f0fdf4", border: "#10b98130" };
            case "monitor": return { text: "#f59e0b", bg: "#fffbeb", border: "#f59e0b30" };
            case "attention": return { text: "#ef4444", bg: "#fef2f2", border: "#ef444430" };
        }
    };
    const colors = getColors();

    return (
        <div
            className="rounded-xl border p-3 flex flex-col items-start gap-2"
            style={{ backgroundColor: colors.bg, borderColor: colors.border }}
        >
            <div className="flex items-center gap-2">
                <span style={{ fontSize: "16px" }}>{icon}</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#1e293b", letterSpacing: "0.02em" }}>{name}</span>
            </div>
            <div className="w-full flex items-center justify-between mt-1">
                <span style={{ fontSize: "18px", fontWeight: 800, color: colors.text, lineHeight: 1 }}>{score}</span>
                <span style={{ fontSize: "9px", fontWeight: 700, textTransform: "uppercase", color: colors.text, letterSpacing: "0.05em" }}>
                    {status}
                </span>
            </div>
        </div>
    );
}
