import { Coffee, MessageCircle } from "lucide-react";
import { SHOP_INFO } from "../data/shopData";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DFD1]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* ซ้าย: โลโก้วงกลมเล็ก + ชื่อร้าน */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-full bg-[#6B4226] text-[#FAF7F2] flex items-center justify-center shadow-sm overflow-hidden">
            {/* เมื่อมีไฟล์โลโก้ของคุณแนน ให้นำ <img> มาวางแทน <Coffee /> ได้เลย */}
            <Coffee className="w-5 h-5" />
          </div>
          <span className="font-semibold text-base sm:text-lg tracking-tight text-[#3C2A21]">
            {SHOP_INFO.name}
          </span>
        </a>

        {/* กลาง: เมนูนำทาง (แสดงบนแท็บเล็ตและคอมฯ) */}
        <nav className="hidden sm:flex items-center gap-6 text-sm text-[#5C473B]">
          <a href="#menu" className="hover:text-[#6B4226] transition-colors">
            เมนูและราคา
          </a>
          <a href="#gallery" className="hover:text-[#6B4226] transition-colors">
            บรรยากาศ
          </a>
          <a
            href="#location"
            className="hover:text-[#6B4226] transition-colors"
          >
            แผนที่ร้าน
          </a>
        </nav>

        {/* ขวา: ปุ่มสั่งผ่าน LINE */}
        <a
          href={SHOP_INFO.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[#06C755] hover:bg-[#05b34c] text-white text-xs sm:text-sm font-medium px-3.5 py-2 rounded-full transition-colors shrink-0 shadow-sm"
        >
          <MessageCircle className="w-4 h-4" />
          <span>สั่งผ่าน LINE</span>
        </a>
      </div>
    </header>
  );
}
