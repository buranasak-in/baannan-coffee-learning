import { useState } from "react";
import { Sparkles, Info, Coffee } from "lucide-react";
import { MENU_ITEMS, MENU_FALLBACK_IMAGE } from "../data/shopData";

const CATEGORIES = [
  { key: "all", label: "ทั้งหมด" },
  { key: "coffee", label: "กาแฟ" },
  { key: "non-coffee", label: "ไม่ผสมกาแฟ" },
  { key: "frappe", label: "ปั่น" },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-14 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9C6F4C] font-medium mb-1">
              Menu & Pricing
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#3C2A21]">
              เมนูแนะนำประจำร้าน
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? "bg-[#6B4226] text-[#FAF7F2]"
                      : "bg-[#F2E8DA] text-[#5C473B] hover:bg-[#E7D8C3]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-start gap-2.5 bg-[#F3ECE1] border border-[#E2D4C1] text-[#5A4639] text-xs sm:text-sm px-4 py-3 rounded-xl mb-7">
          <Info className="w-4 h-4 text-[#6B4226] shrink-0 mt-0.5" />
          <p>
            หมายเหตุราคา: เมนูอื่นแบบเย็น <strong>+5 บาท</strong> จากราคาปกติ
            (ยกเว้นเมนูปั่น ราคาตามป้าย ไม่บวกเพิ่ม)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-white/80 border border-[#EAE0D2] rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs"
            >
              <div>
                {/* รูปเมนู (ถ้ามีแสดงรูป / ถ้าไม่มีแสดงกรอบกาแฟเรียบ ๆ) */}
                <div className="aspect-4/3 w-full bg-[#F2E8DA] overflow-hidden">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = MENU_FALLBACK_IMAGE;
                      }}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 text-[#8C6D56]">
                      <Coffee className="w-7 h-7 opacity-75" />
                      <span className="text-[11px]">รออัปเดตรูปเมนู</span>
                    </div>
                  )}
                </div>

                <div className="p-5 pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-medium text-[#3C2A21]">
                      {item.name}
                    </h3>
                    {item.isBestSeller && (
                      <span className="inline-flex items-center gap-1 text-[11px] bg-[#FAF2E6] text-[#8B5A2B] border border-[#E6D2B5] px-2 py-0.5 rounded-full shrink-0">
                        <Sparkles className="w-3 h-3" />
                        ขายดี
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F1EAE0] text-sm">
                  {item.hotPrice !== null && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#FAF7F2] text-[#3C2A21] border border-[#E6DAC9]">
                      ร้อน {item.hotPrice}.-
                    </span>
                  )}
                  {item.icedPrice !== null && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#EFE6D8] text-[#3C2A21] font-medium">
                      เย็น {item.icedPrice}.-
                    </span>
                  )}
                  {item.frappePrice !== null && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#E6D6C3] text-[#3C2A21] font-medium">
                      ปั่น {item.frappePrice}.-
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
