"use client";

export default function Slide7() {
  const stats = [
    { label: "ОЙЛГОЛТЫН ХУРД", value: "+65%", desc: "Сэдвийг бүрэн эзэмших хугацаа багассан", color: "#CF0" },
    { label: "ХИЧЭЭЛЭЭ ДУУСГАХ ТҮВШИН", value: "92%", desc: "Уламжлалт e-learning ердөө 30% байдаг", color: "#00F3FF" },
    { label: "СЭТГЭЛ ХАНАМЖ / ДОПАМИН", value: "4.8/5", desc: "Суралцах үйл явц тоглоом шиг санагдсан", color: "#FF00E0" },
  ];

  return (
    <div className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden" style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}>
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#CF0]/10 blur-[100px] rounded-full"></div>

      {/* Title */}
      <div className="flex flex-col items-start mx-10 mt-8 mb-6 px-6 py-3 border-l-[5px] border-[#CF0] bg-[#1A1B26]/60">
        <h2 className="m-0 text-[24px] font-bold uppercase tracking-[2px] text-[#CF0]" style={{ fontFamily: "Orbitron, sans-serif" }}>
          ӨГӨГДӨЛД СУУРИЛСАН ҮР ДҮН
        </h2>
        <div className="mt-1 text-[12px] uppercase tracking-[1px] text-gray-400">
          PERFORMANCE METRICS & LEARNING EFFICACY
        </div>
      </div>

      <div className="flex-1 flex px-10 gap-10 items-center pb-10">
        {/* Left: Big Impact Statement */}
        <div className="flex-1">
          <h3 className="text-4xl font-bold leading-tight mb-6">
            "Нэг хэвэнд цутгасан боловсрол нь хүүхдийн <span className="text-[#FF00E0]">потенциалыг 40%</span> хүртэл дарж байдаг."
          </h3>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed text-justify">
            Сэтгэл судлал болон Хиймэл оюуныг хослуулснаар бид суралцагч бүрийн "Танин мэдэхүйн түлхүүр"-ийг олсон. Хувь хүний зан чанарт тохирсон контент нь тархины эсэргүүцлийг бууруулж, мэдээлэл хүлээж авах сувгийг дээд зэргээр нээдэг байна.
          </p>
          <div className="inline-flex items-center gap-4 bg-[#1A1B26] border border-white/10 px-6 py-3 rounded-full">
            <div className="w-3 h-3 bg-[#CF0] rounded-full animate-ping"></div>
            <span className="font-mono text-sm tracking-widest text-[#CF0]">RESEARCH_DATA_VERIFIED</span>
          </div>
        </div>

        {/* Right: Metrics Grid */}
        <div className="w-[500px] flex flex-col gap-6 z-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-[#1A1B26]/80 p-6 rounded-xl border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all">
              <div className="absolute right-0 top-0 w-2 h-full" style={{ backgroundColor: stat.color }}></div>
              <div className="flex justify-between items-end mb-2">
                <div className="text-[12px] tracking-[2px] font-bold" style={{ color: stat.color, fontFamily: "Orbitron, sans-serif" }}>{stat.label}</div>
                <div className="text-4xl font-bold text-white">{stat.value}</div>
              </div>
              <div className="w-full h-[1px] bg-white/10 my-3"></div>
              <div className="text-[13px] text-gray-400">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}