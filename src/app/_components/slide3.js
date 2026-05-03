"use client";

export default function Slide3() {
  const steps = [
    {
      icon: "fas fa-child",
      title: "Сурагч",
      desc: "Хэрэглэгч системд бүртгүүлнэ",
    },
    {
      icon: "fas fa-clipboard-list",
      title: "MBTI Тест",
      desc: "Сэтгэл зүйн онцлогийг тодорхойлно",
    },
    {
      icon: "fas fa-brain",
      title: "AI Профайл",
      desc: "Хувийн сургалтын загвар үүсгэнэ",
    },
    {
      icon: "fas fa-chart-line",
      title: "Дасан зохицох алгоритм",
      desc: "Явцын дагуу арга барилаа өөрчилнө",
    },
  ];

  const mbtiCards = [
    {
      icon: "fas fa-microscope",
      type: "INTJ",
      desc: "Логик бүтэц, онолын гүн судалгаа болон бие даан суралцах стратегийг чухалчилна.",
    },
    {
      icon: "fas fa-lightbulb",
      type: "ENFP",
      desc: "Бүтээлч проект, хамтын ажиллагаа болон сонирхолтой нээлтүүдэд суурилна.",
    },
    {
      icon: "fas fa-list-ol",
      type: "ISFJ",
      desc: "Алхам алхмаар дараалласан, дэмжлэгтэй орчин болон тодорхой зааварт төвлөрнө.",
    },
    {
      icon: "fas fa-gamepad",
      type: "ESTP",
      desc: "Практик туршилт, тоглоомын дасгал болон шууд үр дүнг харах арга барил ашиглана.",
    },
  ];

  return (
    <div
      className="w-full h-full bg-[#0D0D0D] flex flex-col relative overflow-hidden"
      style={{ color: "#E0E0E0", fontFamily: "Inter, sans-serif" }}
    >
      {/* Title Region */}
      <div
        className="flex flex-col items-start mx-10 mt-4 mb-2 px-6 py-3 rounded-sm border-l-[5px] border-[#00F3FF] bg-[#1A1B26]/90"
        style={{ boxShadow: "0 0 15px rgba(0, 243, 255, 0.3)" }}
      >
        <h2
          className="m-0 text-[24px] font-bold uppercase tracking-[2px] text-[#00F3FF]"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          MBTI-д суурилсан AI багш: Хувийн сургалтын шийдэл
        </h2>
        <div className="mt-1 text-[12px] uppercase tracking-[1px] text-[#FF00E0]">
          AI EDUCATION 2.0 // FUTURE FRAMEWORK
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-row items-stretch px-10 pb-6 gap-[30px] pt-2">

        {/* Left Column - Process */}
        <div className="flex-[2] flex flex-col justify-center bg-[#1A1B26]/40 rounded-xl px-6 py-5 border border-[#00F3FF]/10">
          <div
            className="text-[18px] text-[#00F3FF] mb-5 text-center tracking-[1px]"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            СУРГАЛТЫН ПРОЦЕСС
          </div>

          <div className="flex flex-col gap-0">
            {steps.map((step, i) => (
              <div key={i}>
                <div className="flex items-center px-4 py-3 bg-[#1A1B26]/80 rounded-lg border border-[#FF00E0]/20">
                  <div
                    className="w-[45px] h-[45px] flex items-center justify-center bg-[#00F3FF] text-[#0D0D0D] rounded-full text-[20px] mr-5 shrink-0"
                    style={{ boxShadow: "0 0 10px rgba(0, 243, 255, 0.5)" }}
                  >
                    <i className={step.icon} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[16px] text-[#E0E0E0] mb-[2px]">
                      {step.title}
                    </div>
                    <div className="text-[13px] text-[#A0A0A0]">{step.desc}</div>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="h-[10px] w-[2px] ml-9"
                    style={{
                      background: "linear-gradient(to bottom, #00F3FF, #FF00E0)",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - MBTI */}
        <div className="flex-[3] flex flex-col justify-center">
          <div
            className="text-[18px] text-[#FF00E0] mb-5 text-center"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            ЗАН ЧАНАРТ ТОХИРОХ СУРГАЛТ
          </div>

          <div className="grid grid-cols-2 grid-rows-2 gap-5 flex-1">
            {mbtiCards.map((card, i) => (
              <div
                key={i}
                className="bg-[#1A1B26]/80 p-5 rounded-xl border-t-[3px] border-[#FF00E0] flex flex-col justify-center transition-all duration-300"
                style={{ boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)" }}
              >
                <div
                  className="text-[20px] text-[#FF00E0] mb-3 flex items-center gap-3"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  <i className={card.icon} />
                  {card.type}
                </div>
                <div className="text-[14px] leading-[1.5] text-[#E0E0E0]">
                  {card.desc}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-6 px-4 py-4 rounded-lg border border-dashed border-[#00F3FF] text-center text-[14px] font-semibold text-[#00F3FF] tracking-[0.5px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,243,255,0.1), rgba(255,0,224,0.1))",
            }}
          >
            <i className="fas fa-globe mr-2" />
            ДЭЛХИЙД АНХ УДАА: MBTI + AI ХОСЛОЛЫГ БОЛОВСРОЛД АШИГЛАВ
          </div>
        </div>
      </div>

      {/* Bottom Decoration */}
      <div className="px-10 pb-4">
        <div
          className="h-[2px] w-full"
          style={{
            background: "linear-gradient(90deg, transparent, #00F3FF, transparent)",
          }}
        />
        <div
          className="text-[10px] text-right mt-2"
          style={{
            color: "rgba(160,160,160,0.5)",
            fontFamily: "Orbitron, sans-serif",
          }}
        >
          SYSTEM STATUS: PERSONALIZED LEARNING ACTIVE // 2026.05.03
        </div>
      </div>
    </div>
  );
}