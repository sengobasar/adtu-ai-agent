import React from 'react';

export function PerformanceSection() {
  return (
    <section id="performance" className="px-6 sm:px-20 max-w-[1440px] mx-auto mb-40">
      <div className="glass-card rounded-[40px] p-8 sm:p-12 overflow-hidden relative shadow-xl">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[200px]">monitoring</span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1a1c1c] mb-6 tracking-tight">
              Benchmarking Reliability
            </h2>
            <p className="text-base sm:text-lg text-[#464554] mb-10 leading-relaxed font-normal">
              ADTU KB AI outperforms standard RAG pipelines by identifying data gaps before they reach the generative stage.
            </p>

            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-[#1a1c1c]">Retrieval Precision</span>
                  <span className="text-[#4441cc] font-bold text-lg">99.2%</span>
                </div>
                <div className="h-3 w-full bg-[#eeeeee] rounded-full overflow-hidden">
                  <div className="h-full w-[99%] neural-progress rounded-full" />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-[#1a1c1c]">Hallucination Reduction</span>
                  <span className="text-[#9026c3] font-bold text-lg">84%</span>
                </div>
                <div className="h-3 w-full bg-[#eeeeee] rounded-full overflow-hidden">
                  <div className="h-full w-[84%] neural-progress rounded-full opacity-80" />
                </div>
              </div>
            </div>
          </div>

          {/* Radial Gauges */}
          <div className="flex flex-row justify-center items-center gap-8 sm:gap-12">
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-[#eeeeee]" cx="96" cy="96" fill="transparent" r="76" stroke="currentColor" strokeWidth="12" />
                <circle
                  className="text-[#4441cc] neural-progress"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="76"
                  stroke="currentColor"
                  strokeDasharray="477.5"
                  strokeDashoffset="38"
                  strokeWidth="12"
                  style={{ strokeLinecap: 'round' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-extrabold text-[#1a1c1c]">92%</span>
                <span className="text-[10px] font-bold text-[#464554] tracking-widest uppercase">EFFICIENCY</span>
              </div>
            </div>

            <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle className="text-[#eeeeee]" cx="96" cy="96" fill="transparent" r="76" stroke="currentColor" strokeWidth="12" />
                <circle
                  className="text-[#9026c3] neural-progress"
                  cx="96"
                  cy="96"
                  fill="transparent"
                  r="76"
                  stroke="currentColor"
                  strokeDasharray="477.5"
                  strokeDashoffset="105"
                  strokeWidth="12"
                  style={{ strokeLinecap: 'round' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-extrabold text-[#1a1c1c]">78%</span>
                <span className="text-[10px] font-bold text-[#464554] tracking-widest uppercase">SPEED UP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

