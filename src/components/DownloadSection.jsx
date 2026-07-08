import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

export default function DownloadSection({ t, navigate }) {
  return (
    <section className="w-full bg-[#FAF8F2] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-[#C9A84C] text-[28px] md:text-[40px] font-black tracking-tight mb-14">
          {t.download.title}
        </h2>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a href="#" className="bg-black hover:bg-[#0A0A0A] rounded-xl px-6 py-3 min-w-[260px] transition shadow-lg">
            <div className="flex items-center gap-4">
              <FaGooglePlay size={42} className="text-[#C9A84C]" />

              <div className="text-white leading-tight">
                <div className="text-sm">{t.download.getItOn}</div>
                <div className="text-[28px] font-bold">{t.download.googlePlay}</div>
              </div>
            </div>
          </a>

          <a href="#" className="bg-black hover:bg-[#0A0A0A] rounded-xl px-6 py-3 min-w-[260px] transition shadow-lg">
            <div className="flex items-center gap-4">
              <FaApple size={44} className="text-white" />

              <div className="text-white leading-tight">
                <div className="text-sm">{t.download.downloadOn}</div>
                <div className="text-[28px] font-bold">{t.download.appStore}</div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
