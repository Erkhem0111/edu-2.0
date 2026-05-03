"use client";

export default function Slide9() {
  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden justify-center items-center" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      {/* Dynamic Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-[#00F3FF]/10 via-[#FF00E0]/10 to-[#CF0]/10 rounded-full blur-[120px] animate-pulse"></div>

      <div className="z-10 text-center flex flex-col items-center">
        <div className="w-20 h-20 mb-8 border-2 border-[#00F3FF] rotate-45 flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.5)]">
          <div className="w-10 h-10 border-2 border-[#FF00E0] -rotate-45 flex items-center justify-center">
             <div className="w-3 h-3 bg-[#CF0]"></div>
          </div>
        </div>

        <h1 className="text-[52px] font-bold uppercase tracking-[5px] text-white mb-6" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ИРЭЭДҮЙН <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F3FF] to-[#FF00E0]">БОЛОВСРОЛ</span>
        </h1>
        
        <p className="text-[20px] text-gray-400 max-w-[800px] leading-relaxed mb-12 font-light">
          "Хүүхэд бүр өөрийн гэсэн ертөнцтэй. Тэр ертөнцийг ойлгодог, яг түүнд зориулагдсан <strong className="text-white font-normal">Хувийн AI Багш</strong> байх нь тансаг хэрэглээ биш, харин маргаашийн суурь хэрэгцээ юм."
        </p>

        <div className="flex gap-6">
          <div className="px-8 py-4 bg-[#00F3FF] text-black font-bold tracking-[2px] rounded uppercase hover:bg-white transition-colors cursor-pointer" style={{ fontFamily: "Orbitron, sans-serif" }}>
            DEMO ҮЗЭХ
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-10 right-10 flex justify-between text-[10px] text-gray-600 font-mono tracking-widest border-t border-white/5 pt-4">
        <div>© 2026 AI EDUCATION 2.0. ALL RIGHTS RESERVED.</div>
        <div>SYSTEM SHUTTING DOWN... <span className="text-[#FF00E0]">GOODBYE</span></div>
      </div>
    </div>
  );
}