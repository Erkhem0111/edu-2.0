"use client";

export default function Slide8() {
  const techs = [
    { name: "Next.js & React", role: "Frontend UI & Client Logic", icon: "fa-code", type: "FRONTEND" },
    { name: "Gemini API", role: "AI Core & Persona Agent", icon: "fa-brain", type: "AI LAYER" },
    { name: "Cloudflare Workers", role: "Edge Computing & Routing", icon: "fa-cloud", type: "INFRASTRUCTURE" },
    { name: "GraphQL & Drizzle", role: "Data Management & ORM", icon: "fa-database", type: "BACKEND" },
    { name: "Three.js", role: "3D Visualization & Engine", icon: "fa-cube", type: "GRAPHICS" },
  ];

  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(#00F3FF 1px, transparent 1px), linear-gradient(90deg, #00F3FF 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>

      <div className="flex flex-col items-center mx-10 mt-10 mb-10 z-10">
        <h2 className="m-0 text-[32px] font-bold uppercase tracking-[4px] text-white text-center" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ТЕХНОЛОГИЙН ДЭД БҮТЭЦ
        </h2>
        <div className="mt-2 px-4 py-1 bg-[#00F3FF]/10 text-[#00F3FF] border border-[#00F3FF]/30 rounded text-[12px] font-mono tracking-[2px]">
          MODULAR SYSTEM ARCHITECTURE
        </div>
      </div>

      <div className="flex-1 flex justify-center items-center px-10 pb-12 z-10">
        <div className="flex flex-wrap justify-center gap-6 w-full max-w-[1000px]">
          {techs.map((t, i) => (
            <div key={i} className="w-[300px] h-[140px] bg-black/60 backdrop-blur-md border border-[#00F3FF]/40 rounded-xl p-5 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300 shadow-[0_10px_30px_rgba(0,243,255,0.1)]">
              <div className="flex justify-between items-start">
                <div className="text-[10px] text-[#FF00E0] font-mono tracking-widest">{t.type}</div>
                <i className={`fas ${t.icon} text-2xl text-[#00F3FF]`}></i>
              </div>
              <div>
                <div className="text-[18px] font-bold text-white mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>{t.name}</div>
                <div className="text-[12px] text-gray-400">{t.role}</div>
              </div>
            </div>
          ))}
          
          {/* Central Node connecting them conceptually */}
          <div className="w-full flex justify-center mt-6">
            <div className="px-8 py-3 bg-gradient-to-r from-[#00F3FF]/20 to-[#FF00E0]/20 border border-white/20 rounded-full flex gap-4 items-center">
              <span className="w-2 h-2 rounded-full bg-[#CF0] animate-pulse"></span>
              <span className="text-sm font-mono tracking-widest text-white">ALL SYSTEMS OPERATIONAL</span>
              <span className="w-2 h-2 rounded-full bg-[#CF0] animate-pulse"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}