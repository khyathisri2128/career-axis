import React from 'react';

const BrandIdentity = () => {
    return (
        <div className="min-h-screen bg-[#F3F2EF] py-16 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-extrabold text-[#191919] mb-3 tracking-tight">CareerAxis Brand Identity</h1>
                    <p className="text-[#666]">Official logo and typography assets for the CareerAxis platform.</p>
                </div>
                
                <div className="flex flex-col items-center">
                    {/* The Active Logo */}
                    <div className="bg-white p-12 rounded-2xl shadow-sm border border-[#E4E2DF] flex flex-col items-center gap-8 w-full max-w-2xl">
                        <div className="text-xs font-bold text-[#666] uppercase tracking-[0.2em] mb-2 self-center">Primary CareerAxis Brand</div>
                        
                        <div className="flex items-center gap-3 group translate-y-2">
                            <div className="w-14 h-14 rounded-xl bg-[#0A66C2] flex items-center justify-center shadow-xl shadow-[#0A66C2]/20 relative overflow-hidden shrink-0">
                                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <svg viewBox="0 0 24 24" fill="none" className="w-[30px] h-[30px] text-white" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 20h18" />
                                    <path d="M3 14l5-5 4 4 7-7" />
                                    <path d="M15 6h4v4" />
                                </svg>
                            </div>
                            <div className="flex items-center tracking-tight">
                                <span className="text-5xl font-black text-[#191919]">Career</span>
                                <span className="text-5xl font-black text-[#0A66C2]">Axis</span>
                            </div>
                        </div>
                        
                        <div className="mt-10 pt-8 border-t border-[#F3F2EF] w-full text-center">
                            <p className="text-sm font-semibold text-[#191919] mb-3">SVG Source Code:</p>
                            <div className="bg-[#F8F9FA] p-4 rounded-lg text-[11px] font-mono text-[#444] text-left overflow-x-auto whitespace-pre">
{`<svg viewBox="0 0 24 24" fill="none" class="w-8 h-8" stroke="currentColor" stroke-width="2.5">
  <path d="M3 20h18" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M3 14l5-5 4 4 7-7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M15 6h4v4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrandIdentity;
