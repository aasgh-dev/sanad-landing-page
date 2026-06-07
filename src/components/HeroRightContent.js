import React, { useEffect, useState } from "react";

function HeroRightContent() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="flex flex-col items-start justify-center max-w-xl text-right dir-rtl p-6">
      <div
        className={`transform transition-all duration-1000 ease-out ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#11323b] leading-tight mb-2">
          لكل خطوةٍ معاملة، ولكل شركةٍ{" "}
          <span className="text-[#1a3b45]">سَنَد ..</span>
        </h1>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#319ca8] leading-tight mb-6">
          منصة رقمية تساندك بكل شي
        </h2>
      </div>

      <p
        className={`text-base md:text-lg text-[#4a5e65] leading-relaxed mb-8 transition-all duration-1000 delay-300 ease-out ${
          animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        من التسجيل وحتى العقود، نوفر لك حلاً رقميًا بسيطًا يقلل الأخطاء ويختصر
        الوقت.
      </p>

      <div
        className={`transition-all duration-1000 delay-500 ease-out ${
          animate ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <button className="bg-gradient-to-l from-[#114a54] to-[#1e7c8a] text-white font-medium px-8 py-3 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
          تعرف على خدماتنا
        </button>
      </div>
    </div>
  );
}

export default HeroRightContent;
