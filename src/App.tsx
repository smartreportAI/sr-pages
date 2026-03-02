import React, { useState, useEffect } from 'react';
import { SmartReportPage as HowToReadPageV1 } from '../howtoreadpagev1';
import { SmartReportPage as HowToReadPageV2 } from '../howtoreadpagev2';
import { MedicalReport as InDetailedPageV1 } from '../indeatiledpagev1';
import HealthSummaryPage from '../healthsummarypage';
import HealthOverviewPage from '../healthoverviewpage';
import { X, FileText, ChevronRight, Scaling, LayoutTemplate } from 'lucide-react';
import SlidersPage from '../sliders';
import DynamicCoverPage from '../components/DynamicCoverPage';

export default function App() {
    const [selectedPage, setSelectedPage] = useState<string | null>(null);

    const pages = [
        {
            id: 'howtoread1',
            title: 'How to Read Your Smart Report',
            version: 'v1.0',
            description: 'An elegant overview explaining how to interpret the smart report data.',
            component: <HowToReadPageV1 />,
            color: 'from-blue-500 to-cyan-400'
        },
        {
            id: 'howtoread2',
            title: 'How to Read Your Smart Report',
            version: 'v2.0',
            description: 'A refreshed layout with updated typography and structural elements.',
            component: <HowToReadPageV2 />,
            color: 'from-purple-500 to-indigo-500'
        },
        {
            id: 'indetailed1',
            title: 'In-Detailed Page',
            version: 'v1.0',
            description: 'A comprehensive, deep-dive view into patient diagnostics and charts.',
            component: <InDetailedPageV1 />,
            color: 'from-emerald-400 to-teal-500'
        },
        {
            id: 'healthsummary',
            title: 'Executive Health Summary',
            version: 'v1.0',
            description: 'A summary page focusing on overall health tracking and highlights.',
            component: <HealthSummaryPage />,
            color: 'from-pink-500 to-rose-400'
        },
        {
            id: 'healthoverview',
            title: 'Master Health Report',
            version: 'v1.0',
            description: 'A comprehensive wellness analysis page featuring system score tracking.',
            component: <HealthOverviewPage />,
            color: 'from-orange-400 to-red-500'
        },
        {
            id: 'dynamiccover',
            title: 'Dynamic Cover Page Portal',
            version: 'v2.0',
            description: 'Interactive dynamic cover page with color theme configuration.',
            component: <DynamicCoverPage />,
            color: 'from-indigo-500 to-purple-600'
        },
        {
            id: 'sliders',
            title: 'Health Gauge System',
            version: 'v1.0',
            description: '8 Indicator Styles with Color Zones for data representation.',
            component: <SlidersPage />,
            color: 'from-amber-400 to-orange-500'
        }
    ];

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedPage) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; }
    }, [selectedPage]);

    // Escape key to close modal
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedPage(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const activePageComponent = pages.find(p => p.id === selectedPage)?.component;

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-900 pb-20">
            {/* Background gradients */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/30 to-transparent pointer-events-none" />
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

            {/* Header */}
            <header className="relative z-10 pt-16 pb-12 px-6 max-w-7xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6 animate-fade-in-up">
                    <LayoutTemplate size={16} />
                    <span>Smart Report Viewer</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 tracking-tight mb-4">
                    Report Gallery
                </h1>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                    Explore the collection of creative A4-format report pages. Click any card below to preview the design precisely as intended.
                </p>
            </header>

            {/* Grid */}
            <main className="relative z-10 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {pages.map((page, index) => (
                        <button
                            key={page.id}
                            onClick={() => setSelectedPage(page.id)}
                            className="group text-left relative overflow-hidden rounded-2xl glass p-1 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] cursor-pointer outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                            <div className="bg-slate-800/80 rounded-xl p-6 h-full flex flex-col relative z-10 border border-white/5 group-hover:border-white/10 transition-colors">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${page.color} flex items-center justify-center mb-6 shadow-lg`}>
                                    <FileText className="text-white drop-shadow-sm" size={24} />
                                </div>

                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-700 text-slate-300">
                                        {page.version}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                                    {page.title}
                                </h3>
                                <p className="text-sm text-slate-400 mb-6 flex-grow leading-relaxed">
                                    {page.description}
                                </p>

                                <div className="mt-auto flex items-center text-sm font-semibold text-blue-400 opacity-80 group-hover:opacity-100 transition-opacity">
                                    View Full A4 Page
                                    <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </main >

            {/* A4 Modal Popup */}
            {
                selectedPage && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 animate-in fade-in duration-200">
                        <div
                            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
                            onClick={() => setSelectedPage(null)}
                        />

                        <div className="relative z-10 flex flex-col max-h-[100vh] w-full max-w-[900px]">
                            {/* Toolbar */}
                            <div className="flex items-center justify-between p-4 bg-slate-800 border-b border-slate-700/50 rounded-t-2xl shadow-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                        <Scaling size={16} />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-white">
                                            {pages.find(p => p.id === selectedPage)?.title}
                                        </h3>
                                        <p className="text-xs text-slate-400">A4 Document Viewer</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedPage(null)}
                                    className="w-10 h-10 rounded-full bg-slate-700/50 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                                    aria-label="Close"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Scrollable Document Area */}
                            <div className="flex-1 overflow-y-auto overflow-x-auto bg-[#e5e7eb] p-4 sm:p-10 rounded-b-2xl shadow-2xl custom-scrollbar flex justify-center">
                                {/* The "A4 Sheet" wrapper: 794px width (A4 96dpi approx) with a subtle shadow */}
                                <div
                                    className="origin-top animate-in zoom-in-95 duration-300 bg-white"
                                    style={{
                                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                                        width: '794px',
                                        minHeight: '1123px', // Enforce A4 proportions minimum
                                        flexShrink: 0  // Prevent flex from squeezing it
                                    }}
                                >
                                    {/* 
                  The components themselves have 
                  width: 794, minHeight: 1123 hardcoded inside them.
                  We just render it inside this container.
                */}
                                    {activePageComponent}
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
}
