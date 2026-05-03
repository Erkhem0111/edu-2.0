export default function Slide1 () {
  return (
    <div className="bg-black flex justify-center items-center overflow-hidden w-full h-screen">
      <div className="w-full   h-full bg-[#0D0D0D] font-sans text-[#E0E0E0] flex flex-row overflow-hidden">

        {/* Left Content */}
        <div className="w-[55%] px-20 py-[60px] flex flex-col justify-center gap-10 bg-[#0D0D0D]">

          {/* Accent label */}
          <div className="inline-block px-4 py-2 bg-[#CCFF00]/10 border border-[#CCFF00] text-[#CCFF00] font-orbitron text-xs uppercase tracking-[2px] w-fit">
            Next-Gen EdTech Platform
          </div>

          {/* Main heading */}
          <h1
            className="font-orbitron text-[72px] font-black text-[#00F3FF] m-0 uppercase tracking-[4px] leading-[1.1]"
            style={{ textShadow: "0 0 15px rgba(0, 243, 255, 0.5)" }}
          >
            AI EDUCATION 2.0
          </h1>

          {/* Quote block */}
          <div
            className="bg-[#1A1B26]/90 p-[30px] border-l-[5px] border-[#FF00E0]"
            style={{ boxShadow: "0 0 20px rgba(255, 0, 224, 0.15)" }}
          >
            <p className="text-[26px] leading-[1.4] font-bold text-white m-0 italic">
              &quot;Хүн бүр суут ухаантан. Гэвч хэрэв чи загасыг модонд авирах
              чадвараар нь дүгнэх юм бол тэр загас бүхий л амьдралынхаа турш
              өөрийгөө тэнэг гэж итгэж амьдарна.&quot;
              <br />
              <span className="not-italic">
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;—
                Альберт Эйнштейн
              </span>
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-lg leading-[1.6] text-[#A0A0A0] max-w-[90%] m-0 tracking-[0.5px]">
            Хүүхэд бүрийн MBTI зан чанарт тулгуурлан хувийн AI багш бүтээх
            боловсролын шинэ платформ.
          </p>

          {/* Footer meta */}
          <div className="mt-5 font-orbitron text-sm text-[#404040] tracking-[3px] uppercase">
            Pitch Deck // 2026.05.04
          </div>
        </div>

        {/* Right Image */}
        <div className="w-[45%] h-[720px]">
          <img
            alt="AI Education Concept"
            className="w-full h-[720px] object-cover border-l-2 border-[#00F3FF]"
            src="https://agents-download.skywork.ai/image/ppt/7456737245417086977/c823cb87d3ad05fafdf54280ac49769e.png"
          />
        </div>
      </div>
    </div>
  );
}