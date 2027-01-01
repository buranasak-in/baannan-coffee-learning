import { ArrowDownRight, CalendarHeart, MessageCircle } from "lucide-react";
import { SHOP_INFO, HERO_GALLERY } from "../data/shopData";

export default function Hero() {
  return (
    <section id="top" className="pt-10 pb-12 sm:pt-16 sm:pb-16 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* ป้ายโปรฯ ครบรอบ 6 เดือน */}
        <div className="inline-flex items-center gap-1.5 bg-[#F2E8DA] text-[#6B4226] text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-4">
          <CalendarHeart className="w-4 h-4 shrink-0" />
          <span>{SHOP_INFO.promoTitle}</span>
        </div>

        {/* หัวข้อหลัก */}
        <h1 className="font-serif-display text-3xl sm:text-5xl md:text-6xl font-semibold text-[#3C2A21] leading-tight tracking-tight mb-4">
          {SHOP_INFO.tagline}
        </h1>

        {/* คำอธิบายสั้น ๆ */}
        <p className="max-w-xl mx-auto text-sm sm:text-base text-[#665347] leading-relaxed mb-4">
          {SHOP_INFO.subtitle}
        </p>

        {/* แจ้งเตือนสำคัญ: เปิดพิเศษวันพุธ */}
        <p className="inline-block bg-amber-50 border border-amber-200 text-amber-800 text-xs sm:text-sm px-3.5 py-1.5 rounded-lg mb-7">
          {SHOP_INFO.specialNotice} (ปกติ{SHOP_INFO.closedDay})
        </p>

        {/* ปุ่ม CTA คู่ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#6B4226] hover:bg-[#56341E] text-[#FAF7F2] text-sm font-medium px-7 py-3 rounded-lg transition-colors shadow-sm"
          >
            <span>ดูเมนู & ราคา</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <a
            href={SHOP_INFO.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5EFE6] text-[#3C2A21] border border-[#D8CBBE] text-sm font-medium px-7 py-3 rounded-lg transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#06C755]" />
            <span>ทัก LINE สั่งล่วงหน้า</span>
          </a>
        </div>

        {/* แถวรูปกรอบโค้งมน (แบบที่ 1) — มือถือปัดซ้ายขวาได้, คอมฯ เรียง 5 รูป */}
        <div className="flex md:grid md:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
          {HERO_GALLERY.map((item) => (
            <div
              key={item.id}
              className="snap-center shrink-0 w-44 sm:w-52 md:w-auto aspect-3/4 rounded-tl-[40px] rounded-br-[40px] rounded-tr-lg rounded-bl-lg overflow-hidden bg-[#EAE0D2] shadow-sm group"
            >
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
