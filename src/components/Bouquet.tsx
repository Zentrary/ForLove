interface Props {
  /**
   * idle  = หน้ากล่องของขวัญ (ช่อดอกไม้เรืองแสงโอบอยู่รอบกล่อง)
   * finale = ฉากจบ / ตอนเพลงจบ (ช่อเต็มบานอยู่ข้างหลังข้อความ)
   */
  variant?: "idle" | "finale";
}

/** หน้ากล่องใช้เฉพาะส่วนดอก (ตัดแจกัน) เพื่อไม่ให้ทับข้อความด้านล่างของกล่อง */
const SRC = {
  idle: "/flowers/bouquet-crown.png",
  finale: "/flowers/bouquet.png",
} as const;

/**
 * ช่อกุหลาบพิกเซลเรืองแสง — เป็น PNG พื้นหลังโปร่งใสจริง
 * จึงวางซ้อนกับพื้นเวทีสีเข้มได้โดยไม่มีกรอบดำ และไม่ต้องใช้ mix-blend-mode
 */
export default function Bouquet({ variant = "idle" }: Props) {
  return (
    <div className={`bouquet bouquet-${variant}`} aria-hidden="true">
      <img src={SRC[variant]} alt="" draggable={false} decoding="async" />
    </div>
  );
}
