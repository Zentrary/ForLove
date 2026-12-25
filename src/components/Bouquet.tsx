interface Props {
  /**
   * idle  = หน้ากล่องของขวัญ (ช่อดอกไม้เรืองแสงอยู่ข้างหลังกล่อง)
   * finale = ฉากจบ / ตอนเพลงจบ (ช่อดอกไม้บานอยู่ข้างหลังข้อความ)
   */
  variant?: "idle" | "finale";
}

/**
 * ช่อกุหลาบพิกเซลเรืองแสง — รูปพื้นหลังดำล้วน + mix-blend-mode: screen
 * ทำให้เหลือแค่ดอกไม้กับประกาย บนพื้นเวทีสีเข้มโดยไม่ต้องใช้ PNG โปร่งใส
 */
export default function Bouquet({ variant = "idle" }: Props) {
  return (
    <div className={`bouquet bouquet-${variant}`} aria-hidden="true">
      <img src="/flowers/bouquet.png" alt="" draggable={false} decoding="async" />
    </div>
  );
}
