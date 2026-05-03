"use client";

export default function Slide4() {
  const processes = [
    {
      step: "01. ПАРАМЕТР ЦУГЛУУЛАХ",
      title: "Real-time Behavior Analysis",
      desc: "Хэрэглэгчийн бичвэрийн өнгө аяс, хариу үйлдэл үзүүлэх хурд, асуултын бүтцэд үнэлгээ хийж NLP алгоритмаар MBTI-ийн 4 хэмжигдэхүүнийг (E/I, S/N, T/F, J/P) 95%-ийн нарийвчлалтайгаар тодорхойлно.",
      icon: "fa-satellite-dish",
      color: "#00F3FF",
    },
    {
      step: "02. КОНТЕКСТ ҮҮСГЭХ",
      title: "Dynamic Prompt Generation",
      desc: "Тодорхойлогдсон зан чанарт үндэслэн Суурь Моделд (LLM) зориулсан 'Persona System Prompt'-ийг динамикаар угсарна. Энэ нь хиймэл оюуны хариулах өнцөг, үг хэллэг, сэтгэл хөдлөлийн түвшинг тохируулна.",
      icon: "fa-microchip",
      color: "#FF00E0",
    },
    {
      step: "03. МАТЕРИАЛ ОРЧУУЛАХ",
      title: "Cognitive Content Morphing",
      desc: "Уламжлалт академик текстийг тухайн хүүхдийн танин мэдэхүйн онцлогт тохируулан 'Дахин рендер' хийнэ. Уйтгартай онол нь шууд практик туршилт эсвэл гүн ухааны асуулт болон хувирна.",
      icon: "fa-layer-group",
      color: "#CF0",
    },
  ];

  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col items-start mx-10 mt-6 mb-4 px-6 py-3 border-l-[5px] border-[#00F3FF] bg-[#1A1B26]/90 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
        <h2 className="m-0 text-[24px] font-bold uppercase tracking-[2px] text-[#00F3FF]" style={{ fontFamily: "Orbitron, sans-serif" }}>
          СИСТЕМИЙН АЖИЛЛАХ ЗАРЧИМ: AI ТРАНСЛЯЦИ
        </h2>
        <div className="mt-1 text-[12px] uppercase tracking-[1px] text-[#A0A0A0]">
          MBTI EXTRACTION & CONTENT MORPHING PIPELINE
        </div>
      </div>

      <div className="flex-1 px-10 flex gap-8 items-center pt-2 pb-8">
        {/* Core Logic Visual */}
        <div className="w-[400px] h-full flex flex-col justify-center relative">
          <div className="absolute inset-0 border border-[#00F3FF]/20 rounded-xl bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
          <div className="z-10 bg-[#1A1B26]/80 p-6 rounded-xl border border-[#00F3FF]/40 backdrop-blur-sm">
            <div className="text-[14px] text-[#00F3FF] mb-4 tracking-[2px]" style={{ fontFamily: "Orbitron, sans-serif" }}>RAW DATA INPUT</div>
            <div className="text-[12px] font-mono text-gray-400 mb-2">{`{ "topic": "Photosynthesis", "userType": "Pending..." }`}</div>
            <div className="flex justify-center my-6">
              <i className="fas fa-arrow-down text-[#FF00E0] text-2xl animate-bounce"></i>
            </div>
            <div className="bg-black/50 p-4 border border-[#CF0]/50 rounded text-center">
              <div className="text-[#CF0] font-bold tracking-[3px] text-lg">AI TRANSLATOR</div>
              <div className="text-[10px] text-gray-500 mt-1">LATENCY: ~850ms | MODEL: GEMINI</div>
            </div>
            <div className="flex justify-center my-6">
              <i className="fas fa-arrow-down text-[#FF00E0] text-2xl animate-bounce"></i>
            </div>
            <div className="text-[14px] text-[#00F3FF] mb-4 tracking-[2px] text-right" style={{ fontFamily: "Orbitron, sans-serif" }}>PERSONALIZED OUTPUT</div>
            <div className="text-[12px] font-mono text-gray-400 text-right">{`{ "format": "Story", "tone": "Inspiring" }`}</div>
          </div>
        </div>

        {/* Steps */}
        <div className="flex-1 space-y-5">
          {processes.map((proc, i) => (
            <div key={i} className="bg-[#1A1B26]/60 p-5 rounded-lg border-l-[3px] flex gap-5 items-start transition-all duration-300 hover:bg-[#1A1B26]" style={{ borderColor: proc.color }}>
              <div className="w-[60px] h-[60px] rounded bg-black/50 border border-white/10 flex justify-center items-center shrink-0">
                <i className={`fas ${proc.icon} text-3xl`} style={{ color: proc.color }}></i>
              </div>
              <div>
                <div className="text-[11px] font-mono mb-1" style={{ color: proc.color }}>{proc.step}</div>
                <div className="text-[18px] font-bold text-white mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>{proc.title}</div>
                <div className="text-[13px] text-gray-400 leading-relaxed text-justify">{proc.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}