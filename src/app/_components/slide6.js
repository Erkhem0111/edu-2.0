"use client";

export default function Slide6() {
  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      {/* Title */}
      <div className="flex flex-col items-center mx-10 mt-6 mb-8 px-6 py-3 bg-[#1A1B26]/80 rounded-full border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
        <h2 className="m-0 text-[22px] font-bold tracking-[3px] text-white" style={{ fontFamily: "Orbitron, sans-serif" }}>
          CASE STUDY: <span className="text-[#00F3FF]">SENSOR (S)</span> vs <span className="text-[#FF00E0]">INTUITIVE (N)</span>
        </h2>
        <div className="text-[12px] text-gray-400 mt-1 uppercase tracking-[2px]">Сэдэв: Нарны аймгийн бүтэц ба Гарагууд</div>
      </div>

      <div className="flex-1 px-10 flex gap-6 pb-10">
        {/* Left: Sensor */}
        <div className="flex-1 bg-gradient-to-br from-[#1A1B26] to-[#0D0D0D] rounded-2xl border border-[#00F3FF]/30 p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00F3FF]/10 blur-3xl"></div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <div className="text-[28px] font-bold text-[#00F3FF]" style={{ fontFamily: "Orbitron, sans-serif" }}>МЭДРЭХҮЙ (S)</div>
              <div className="text-[12px] text-gray-400 font-mono mt-1">Төвлөрөл: Бодит байдал, баримт, практик хэрэглээ</div>
            </div>
            <i className="fas fa-microscope text-4xl text-[#00F3FF]"></i>
          </div>
          
          <div className="bg-black/40 p-5 rounded-lg border border-white/5 mb-4">
            <div className="text-[11px] text-[#00F3FF] uppercase tracking-widest mb-2">AI Багшийн арга барил:</div>
            <p className="text-[15px] leading-relaxed">
              "Дэлхийгээс Ангараг хүртэл хэдэн километр вэ? Хэрэв бид 100км/ц хурдтай машинаар явбал хэр удах бол? Хоёулаа хамтдаа тооцоолж үзье. Эхлээд үзэг цаасаа аваад томьёогоо бичээрэй."
            </p>
          </div>
          
          <ul className="space-y-3 mt-6">
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#00F3FF]"></i><span className="text-[14px]">Алхам алхмаар зааварчилгаа өгнө.</span></li>
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#00F3FF]"></i><span className="text-[14px]">Бодит тоо баримт дээр суурилна.</span></li>
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#00F3FF]"></i><span className="text-[14px]">Туршилт хийх, гараар барьж үзэх мэдрэмжийг өдөөх.</span></li>
          </ul>
        </div>

        {/* Right: Intuitive */}
        <div className="flex-1 bg-gradient-to-bl from-[#1A1B26] to-[#0D0D0D] rounded-2xl border border-[#FF00E0]/30 p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-[#FF00E0]/10 blur-3xl"></div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <div className="text-[28px] font-bold text-[#FF00E0]" style={{ fontFamily: "Orbitron, sans-serif" }}>ЗӨН СОВИН (N)</div>
              <div className="text-[12px] text-gray-400 font-mono mt-1">Төвлөрөл: Ирээдүй, концепц, уялдаа холбоо</div>
            </div>
            <i className="fas fa-infinity text-4xl text-[#FF00E0]"></i>
          </div>

          <div className="bg-black/40 p-5 rounded-lg border border-white/5 mb-4">
            <div className="text-[11px] text-[#FF00E0] uppercase tracking-widest mb-2">AI Багшийн арга барил:</div>
            <p className="text-[15px] leading-relaxed">
              "Хэрэв хүн төрөлхтөн Ангараг руу нүүвэл ямар нийгэм байгуулагдах бол? Тэндхийн татах хүч бага учраас хүний бие яаж хувьсах вэ? Ертөнцийн үүслийн талаар чиний төсөөлөл юу вэ?"
            </p>
          </div>

          <ul className="space-y-3 mt-6">
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#FF00E0]"></i><span className="text-[14px]">Том зураглал, ерөнхий ойлголтоос эхэлнэ.</span></li>
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#FF00E0]"></i><span className="text-[14px]">Төсөөлөн бодох, харьцуулах асуулт асууна.</span></li>
            <li className="flex items-center gap-3"><i className="fas fa-check text-[#FF00E0]"></i><span className="text-[14px]">"Яагаад", "Хэрэв" гэдэгт анхаарал хандуулна.</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}