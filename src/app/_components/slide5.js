"use client";

export default function Slide5() {
  const steps = [
    { icon: "fa-check-circle", label: "Даалгавар дуусгах", val: "Амжилт", color: "#00F3FF" },
    { icon: "fa-tint", label: "Ус цуглуулах", val: "+1 Дусал", color: "#00F3FF" },
    { icon: "fa-leaf", label: "Модоо услах", val: "Ургалт", color: "#CF0" }
  ];

  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-row relative overflow-hidden" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      
      {/* Left: UI Widget Concept */}
      <div className="w-[550px] bg-gradient-to-b from-[#0D0D0D] to-[#1A1B26] border-r border-white/5 flex flex-col items-center justify-center p-10 relative">
        <div className="absolute top-10 left-10 text-[10px] text-gray-500 font-mono">HOME_PAGE_WIDGET_V1</div>
        
        {/* Mockup of the Widget */}
        <div className="w-[320px] bg-[#0D0D0D] border border-white/10 rounded-2xl p-6 shadow-[0_10px_40px_rgba(207,255,0,0.1)] relative mt-8">
          <div className="absolute -top-3 -right-3 w-8 h-8 bg-[#00F3FF] rounded-full flex items-center justify-center text-black shadow-[0_0_15px_rgba(0,243,255,0.5)]">
            <i className="fas fa-tint text-sm"></i>
          </div>
          
          <div className="text-center mb-6">
            <div className="text-[12px] text-gray-400 font-mono tracking-widest mb-1">МИНИЙ МОД</div>
            <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-[#CF0] to-transparent mx-auto"></div>
          </div>

          <div className="flex justify-center items-end h-[120px] mb-6">
            {/* Tree Evolution Visual */}
            <div className="flex items-end gap-4 opacity-40">
              <div className="text-4xl pb-1">🌱</div>
              <div className="text-5xl pb-1">🌿</div>
            </div>
            <div className="text-7xl mx-4 drop-shadow-[0_0_30px_rgba(207,255,0,0.4)] hover:scale-110 transition-transform cursor-pointer">
              🌳
            </div>
          </div>

          <button className="w-full py-3 bg-[#1A1B26] border border-[#CF0]/30 text-[#CF0] rounded-xl hover:bg-[#CF0]/10 transition-colors font-bold text-sm tracking-widest" style={{ fontFamily: "Orbitron, sans-serif" }}>
            УСЛАХ (3/3)
          </button>
        </div>

        <h3 className="font-header text-[#CF0] text-[24px] mt-10 tracking-[3px] uppercase" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ӨДӨР ТУТМЫН ДАДАЛ
        </h3>
        <p className="text-center text-gray-400 mt-3 text-sm leading-relaxed italic max-w-[350px]">
          "Том урамшууллаас илүүтэй, жижиг үйлдлээр өөрийнхөө үр дүнг харах нь хүүхдэд дарамтгүй байдаг."
        </p>
      </div>

      {/* Right: Feature Explanation */}
      <div className="flex-1 p-12 flex flex-col justify-center">
        <div className="mb-12">
          <h4 className="text-[#00F3FF] font-header text-sm tracking-[5px] mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>MICRO-INTERACTION</h4>
          <h2 className="text-[38px] font-bold uppercase tracking-tighter leading-tight">
            СУРАЛЦАХЫГ ДАРАМТГҮЙ ЗУРШИЛ БОЛГОХ НЬ
          </h2>
        </div>

        <div className="flex items-center gap-6 mb-12">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center relative">
              <div className="w-16 h-16 bg-[#1A1B26] border border-white/10 rounded-full flex items-center justify-center text-2xl mb-4 shadow-lg z-10" style={{ color: step.color }}>
                <i className={`fas ${step.icon}`} />
              </div>
              <div className="text-white font-bold text-sm mb-1">{step.label}</div>
              <div className="text-xs font-mono" style={{ color: step.color }}>{step.val}</div>
              
              {i < steps.length - 1 && (
                <div className="absolute top-8 left-[60%] w-full h-[2px] bg-gradient-to-r from-white/10 to-transparent -z-10">
                  <i className="fas fa-chevron-right absolute right-4 -top-2 text-white/20 text-xs"></i>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-[#1A1B26]/80 border-l-[4px] border-[#00F3FF] p-6 rounded-r-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 text-[10px] text-[#00F3FF] opacity-50 font-mono">UI/UX PRINCIPLE</div>
          <p className="text-[15px] text-gray-300 leading-relaxed text-justify">
            Нүүр хуудсанд байрлах энэхүү жижиг модуль нь хүүхдийг өрсөлдөөнд (leaderboard, xp) оруулж стресстүүлэхгүй. Зөвхөн өөрийнхөө хичээл зүтгэлээр нэг зүйлийг арчилж, ургуулж байгаа мэдрэмжийг өгөх бөгөөд энэ нь тархинд <strong className="text-[#00F3FF]">"Micro-Dopamine"</strong> ялгаруулж, маргааш дахин орж ирэх сэдлийг төрүүлнэ.
          </p>
        </div>

      </div>
    </div>
  );
}