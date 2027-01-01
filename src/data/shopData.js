import ameImg from "../assets/ame.jpg";
import latteImg from "../assets/latte.jpg";
import capImg from "../assets/cap.jpg";
import matchaImg from "../assets/matcha.jpg";
import chocoFrappeImg from "../assets/chocho-milk.jpg";
import iceCoffeeImg from "../assets/ice-coffee.jpg";
import latteArtImg from "../assets/latte.jpg";
import hotCoffeeImg from "../assets/coffee.jpg";
import coffeeShopImg from "../assets/coffee-shop.jpg";
import bekeryImg from "../assets/bekery-1.jpg";

export const SHOP_INFO = {
  name: "บ้านแนนคอฟฟี่",
  tagline: "กาแฟแก้วโปรด ใกล้บ้านคุณ",
  subtitle:
    "ร้านกาแฟเล็ก ๆ บรรยากาศอบอุ่น คั่วสดใหม่ทุกแก้ว แวะมานั่งพักหรือทัก LINE สั่งล่วงหน้าได้เลยครับ",
  hours: "08:00 – 17:00 น.",
  closedDay: "หยุดทุกวันพุธ",
  specialNotice: "เปิดพิเศษเฉพาะวันพุธที่จัดโปรฯ ครบรอบ 6 เดือน",
  promoTitle: "ซื้อ 1 แถม 1 เฉพาะเครื่องดื่มเย็น 50 แก้วแรก",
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
    image: ameImg,
  },
  {
    id: 2,
    name: "ลาเต้",
    category: "coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: true,
    image: latteImg,
  },
  {
    id: 3,
    name: "คาปูชิโน่",
    category: "coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: false,
    image: capImg,
  },
  {
    id: 4,
    name: "ชาเขียวมัทฉะ",
    category: "non-coffee",
    hotPrice: 50,
    icedPrice: 55,
    frappePrice: null,
    isBestSeller: true,
    image: matchaImg,
  },
  {
    id: 5,
    name: "โกโก้เข้มข้นปั่น",
    category: "frappe",
    hotPrice: null,
    icedPrice: null,
    frappePrice: 60,
    isBestSeller: false,
    image: chocoFrappeImg,
  },
];

// รูปภาพชั่วคราว (เมื่อคุณแนนส่งรูปร้านจริงวันมะรืน ค่อยนำมาแทนที่ตรงนี้)
export const HERO_GALLERY = [
  {
    id: 1,
    label: "อเมริกาโน่เย็น",
    image: iceCoffeeImg,
  },
  {
    id: 2,
    label: "ลาเต้ร้อน",
    image: latteArtImg,
  },
  {
    id: 3,
    label: "กาแฟดำร้อน",
    image: hotCoffeeImg,
  },
  {
    id: 4,
    label: "มุมนั่งจิบกาแฟสบาย ๆ",
    image: coffeeShopImg,
  },
  {
    id: 5,
    label: "เบเกอรี่แนะนำ",
    image: bekeryImg,
  },
];
