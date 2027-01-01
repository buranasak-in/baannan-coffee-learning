import { Clock, MapPin, MessageCircle } from "lucide-react";
import { SHOP_INFO } from "../data/shopData";

export default function Footer() {
  return (
    <footer id="location" className="pt-14 pb-10 bg-[#FAF7F2]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white/90 border border-[#E6DAC9] rounded-3xl p-6 sm:p-8 shadow-2xs mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#3C2A21]">
                แวะมาหากันที่ {SHOP_INFO.name}
              </h2>

              <div className="flex items-center gap-2.5 text-sm sm:text-base text-[#4B382C]">
                <Clock className="w-4 h-4 text-[#6B4226] shrink-0" />
                <span>
                  เปิด {SHOP_INFO.hours} · {SHOP_INFO.closedDay}
                </span>
              </div>

              <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl">
                {SHOP_INFO.specialNotice} (นอกวันโปรฯ ยังหยุดวันพุธตามปกติ)
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <a
                href={SHOP_INFO.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#06C755] hover:bg-[#05b34c] text-white font-medium py-3.5 px-5 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>ทัก LINE {SHOP_INFO.lineId} สั่งล่วงหน้า</span>
              </a>

              <a
                href={SHOP_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#6B4226] hover:bg-[#56341E] text-[#FAF7F2] font-medium py-3.5 px-5 rounded-xl transition-colors"
              >
                <MapPin className="w-5 h-5" />
                <span>เปิดแผนที่ Google Maps (พิกัดชั่วคราว)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-[#8A7567] space-y-1">
          <p>
            {SHOP_INFO.name} · {SHOP_INFO.promoNote}
          </p>
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
