export const SHOP_INFO = {
  name: "บ้านแนนคอฟฟี่",
  tagline: "กาแฟแก้วโปรด ใกล้บ้านคุณ",
  subtitle:
    "ร้านกาแฟเล็ก ๆ บรรยากาศอบอุ่น คั่วสดใหม่ทุกแก้ว แวะมานั่งพักหรือทัก LINE สั่งล่วงหน้าได้เลยครับ",
  hours: "08:00 – 17:00 น.",
  closedDay: "หยุดทุกวันพุธ",
  specialNotice: "เปิดพิเศษเฉพาะวันพุธที่จัดโปรฯ ครบรอบ 6 เดือน",
  promoTitle: "โปรฯ ครบรอบ 6 เดือน: ซื้อ 1 แถม 1",
  promoNote: "เงื่อนไขเมนูที่ร่วมรายการรอประกาศเร็ว ๆ นี้",
  lineId: "@baannan",
  lineUrl: "https://line.me/R/ti/p/@baannan",
  mapsUrl: "https://maps.google.com/?q=ร้านกาแฟ", // เปลี่ยนเป็นลิงก์จริงเมื่อคุณแนนส่งมา
};

export const MENU_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80";

export const MENU_ITEMS = [
  {
    id: 1,
    name: "อเมริกาโน่",
    category: "coffee",
    hotPrice: 45,
    icedPrice: 50,
    frappePrice: null,
    isBestSeller: true,
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    name: "ลาเต้",
    category: "coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: true,
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "คาปูชิโน่",
    category: "coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: false,
    image: null, // ยังไม่มีรูป -> ใช้ Placeholder สวย ๆ แทน
  },
  {
    id: 4,
    name: "ชาเขียวมัทฉะ",
    category: "non-coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: true,
    image: null,
  },
  {
    id: 5,
    name: "โกโก้เข้มข้นปั่น",
    category: "frappe",
    hotPrice: null,
    icedPrice: null,
    frappePrice: 60,
    isBestSeller: false,
    image: null,
  },
];

// รูปภาพชั่วคราว (เมื่อคุณแนนส่งรูปร้านจริงวันมะรืน ค่อยนำมาแทนที่ตรงนี้)
export const HERO_GALLERY = [
  {
    id: 1,
    label: "อเมริกาโน่เย็น",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    label: "ลาเต้อาร์ต",
    image:
      "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    label: "กาแฟร้อน",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    label: "มุมกาแฟสบาย ๆ",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    label: "เมนูแนะนำ",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
  },
];
