import { useEffect, useState } from "react";

export default function CatDivider() {
  const [phase, setPhase] = useState("pop"); // "pop" | "walk"
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase("walk");
    }, 1100);

    return () => clearTimeout(timer);
  }, [replayKey]);

  const handleReplay = () => {
    setPhase("pop");
    setReplayKey((k) => k + 1);
  };

  return (
    <div
      aria-hidden="true"
      onClick={handleReplay}
      title="แตะเพื่อให้น้องแมวเด้งอีกที"
      className="relative w-full h-12 overflow-hidden border-y border-[#E8DFD1]/80 bg-[#F4EDE2]/70 select-none cursor-pointer"
    >
      {/* เส้นทางเดินบาง ๆ */}
      <div className="absolute inset-x-0 bottom-2 border-b border-dashed border-[#CBB9A5]" />

      {phase === "pop" ? (
        <div
          key={`pop-${replayKey}`}
          className="h-full flex items-end justify-center sm:justify-start sm:pl-10 pb-1.5"
        >
          <div className="animate-cat-pop inline-flex items-end gap-2">
            <span className="text-2xl leading-none">🐈</span>
            <span className="text-[11px] text-[#7A5C46] bg-[#FAF7F2] border border-[#E2D6C5] px-2 py-0.5 rounded-full whitespace-nowrap shadow-2xs">
              แวะจิบกาแฟก่อนน้า!
            </span>
          </div>
        </div>
      ) : (
        <div
          key={`walk-${replayKey}`}
          className="animate-cat-walk inline-flex items-end gap-2 pt-2"
        >
          <span className="text-2xl leading-none">🐈</span>
          <span className="text-[11px] text-[#7A5C46] bg-[#FAF7F2] border border-[#E2D6C5] px-2 py-0.5 rounded-full whitespace-nowrap shadow-2xs">
            แวะจิบกาแฟก่อนน้า
          </span>
        </div>
      )}
    </div>
  );
}
