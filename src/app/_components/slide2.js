"use client";

import { useEffect, useRef } from "react";

export default function Slide2() {
  const chartRef = useRef(null);

  useEffect(() => {
    let myChart = null;

    const initChart = async () => {
      const echarts = (await import("echarts")).default || (await import("echarts"));

      if (!chartRef.current) return;
      myChart = echarts.init(chartRef.current, null, { renderer: "canvas" });

      const option = {
        backgroundColor: "transparent",
        tooltip: { show: false },
        grid: {
          top: "15%",
          left: "15%",
          right: "10%",
          bottom: "20%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: ["Стандарт", "Хувь хүнд суурилсан"],
          axisLine: { lineStyle: { color: "#00F3FF" } },
          axisLabel: {
            color: "#E0E0E0",
            fontFamily: "Inter",
            fontSize: 14,
            margin: 15,
          },
        },
        yAxis: {
          type: "value",
          name: "Сургалтын хурд (x)",
          nameTextStyle: { color: "#E0E0E0", fontSize: 12 },
          splitLine: { lineStyle: { color: "rgba(0, 243, 255, 0.1)" } },
          axisLine: { show: true, lineStyle: { color: "#00F3FF" } },
          axisLabel: { color: "#E0E0E0" },
        },
        series: [
          {
            type: "bar",
            barWidth: "50%",
            data: [
              {
                value: 1,
                itemStyle: {
                  color: "rgba(255, 0, 224, 0.6)",
                  borderColor: "#FF00E0",
                  borderWidth: 2,
                },
              },
              {
                value: 2,
                itemStyle: {
                  color: "rgba(0, 243, 255, 0.6)",
                  borderColor: "#00F3FF",
                  borderWidth: 2,
                  shadowBlur: 15,
                  shadowColor: "#00F3FF",
                },
                label: {
                  show: true,
                  position: "top",
                  formatter: "2x ХУРДАН",
                  color: "#00F3FF",
                  fontFamily: "Orbitron",
                  fontSize: 16,
                  fontWeight: "bold",
                  distance: 10,
                },
              },
            ],
          },
        ],
      };

      myChart.setOption(option);
    };

    initChart();

    const handleResize = () => myChart?.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      myChart?.dispose();
    };
  }, []);

  return (
    <div
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{
        backgroundImage: "radial-gradient(circle at 50% 50%, #1a1b26 0%, #0d0d0d 100%)",
        color: "#E0E0E0",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Title Region */}
      <div
        className="flex flex-col items-start mx-10 mt-6 mb-2 px-6 py-3 rounded-sm border-l-[5px] border-[#00F3FF] bg-[#1A1B26]/90"
        style={{ boxShadow: "0 0 15px rgba(0, 243, 255, 0.3)" }}
      >
        <h2
          className="m-0 text-[24px] font-bold uppercase tracking-[2px] text-[#00F3FF]"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Боловсролын салбарын &quot;Нэг хэв загвар&quot; хямрал
        </h2>
        <div className="mt-1 text-[12px] uppercase tracking-[1px] text-[#FF00E0]">
          AI EDUCATION 2.0 // FUTURE FRAMEWORK
        </div>
      </div>

      {/* Alert Banner */}
      <div
        className="mx-10 px-5 py-2 border-l-[3px] border-[#FF00E0] text-[#FF00E0] text-[14px]"
        style={{
          fontFamily: "Orbitron, sans-serif",
          background: "linear-gradient(90deg, rgba(255,0,224,0.2) 0%, transparent 100%)",
        }}
      >
        📊 НЭГ АРГА БАРИЛ... 100% АЛДДАГ
      </div>

      {/* Main Content */}
      <div className="flex flex-row flex-1 gap-[30px] mx-10 mt-4 mb-8 items-stretch">

        {/* Left Column - Cards */}
        <div className="flex-1 flex flex-col justify-center gap-5">

          {/* Card 1 */}
          <div
            className="bg-[#1A1B26] border border-[#00F3FF]/20 border-l-4 border-l-[#FF00E0] p-5 rounded-[4px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,224,0.2)] hover:border-[#FF00E0]"
          >
            <div className="flex items-center gap-4 mb-2">
              <i className="fas fa-globe text-[#00F3FF] text-[20px]" />
              <span
                className="text-[16px] text-[#00F3FF] tracking-[1px]"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                ДЭЛХИЙН ХЯМРАЛ
              </span>
            </div>
            <p className="text-[15px] leading-[1.5] text-[#E0E0E0] m-0">
              UNESCO:{" "}
              <span className="text-[#FF00E0] font-bold">300 сая+</span> хүүхэд
              сургуулиас хоцрогдсон. Сурагчдын{" "}
              <span className="text-[#FF00E0] font-bold">65%</span> нь уламжлалт
              арга барилд тохирдоггүй.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1A1B26] border border-[#00F3FF]/20 border-l-4 border-l-[#FF00E0] p-5 rounded-[4px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,224,0.2)] hover:border-[#FF00E0]">
            <div className="flex items-center gap-4 mb-2">
              <i className="fa-solid fa-map text-[#00F3FF] text-[20px]" />
              <span
                className="text-[16px] text-[#00F3FF] tracking-[1px]"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                МОНГОЛ УЛС (PISA)
              </span>
            </div>
            <p className="text-[15px] leading-[1.5] text-[#E0E0E0] m-0">
              Математик, унших чадвараар OECD-ийн дунджаас{" "}
              <span className="text-[#FF00E0] font-bold">~59 оноогоор</span>{" "}
              доогуур (489 vs 430).
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1A1B26] border border-[#00F3FF]/20 border-l-4 border-l-[#FF00E0] p-5 rounded-[4px] transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,0,224,0.2)] hover:border-[#FF00E0]">
            <div className="flex items-center gap-4 mb-2">
              <i className="fas fa-user-slash text-[#00F3FF] text-[20px]" />
              <span
                className="text-[16px] text-[#00F3FF] tracking-[1px]"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                ИДЭВХ ОРОЛЦОО
              </span>
            </div>
            <p className="text-[15px] leading-[1.5] text-[#E0E0E0] m-0">
              Gallup: Сурагчдын зөвхөн{" "}
              <span className="text-[#FF00E0] font-bold">28%</span> нь хичээлдээ
              идэвхтэй, сонирхолтой байдаг.
            </p>
          </div>
        </div>

        {/* Right Column - Chart */}
        <div className="flex-1 flex flex-col justify-center bg-[#1A1B26]/40 border border-[#00F3FF]/10 rounded-lg px-5 py-4">
          <div ref={chartRef} className="w-full h-[456px]" />
          <div
            className="text-center mt-3 text-[14px] text-[#00F3FF]"
            style={{ fontFamily: "Orbitron, sans-serif" }}
          >
            MCKINSEY: ХУВИЙН ЗААВАРЧИЛГААНЫ ҮР ДҮН
          </div>
        </div>
      </div>
    </div>
  );
}