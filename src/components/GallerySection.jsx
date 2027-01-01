import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_GALLERY } from "../data/shopData";

export default function GallerySection() {
  const [index, setIndex] = useState(0);
  const total = HERO_GALLERY.length;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  const current = HERO_GALLERY[index];

  return (
    <section
      id="gallery"
      className="py-14 sm:py-16 bg-[#F3ECE1]/60 border-y border-[#E8DFD1]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#9C6F4C] font-medium mb-1">
              Store Gallery
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#3C2A21]">
              บรรยากาศร้านและแก้วโปรด
            </h2>
          </div>
          <span className="text-xs text-[#7A6557] bg-[#FAF7F2] border border-[#E2D5C3] px-3 py-1 rounded-full">
            เดโม (รอเปลี่ยนรูปร้านจริง)
          </span>
        </div>

        <div className="relative rounded-3xl overflow-hidden bg-[#E5D9C8] aspect-4/3 m:aspect-video shadow-sm">
          <img
            src={current.image}
            alt={current.label}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#2C1E16]/75 to-transparent p-4 sm:p-6 flex items-end justify-between text-white">
            <div>
              <p className="text-xs text-white/80">
                ภาพที่ {index + 1} / {total}
              </p>
              <p className="text-base sm:text-xl font-medium">
                {current.label}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="รูปก่อนหน้า"
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#3C2A21] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="รูปถัดไป"
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#3C2A21] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-4">
          {HERO_GALLERY.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`ไปที่รูปที่ ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === index ? "w-7 bg-[#6B4226]" : "w-2 bg-[#CBB9A5]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
