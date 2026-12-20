import { useRef, type ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useFinePointer } from "@/hooks/useFinePointer";

interface TiltCardProps {
  children: ReactNode;
  /** Give this the same border radius as the card inside (e.g. "rounded-xl") so the glow is clipped to it. */
  className?: string;
  /** Maximum tilt in degrees. */
  max?: number;
}

/**
 * Wraps a card so that, with a mouse, it leans toward the cursor, lifts a little and shows a soft
 * spotlight that follows the pointer. On touch screens and for reduced-motion users it renders the card unchanged.
 */
const TiltCard = ({ children, className = "", max = 5 }: TiltCardProps) => {
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 220, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 220, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(220px circle at ${gx}px ${gy}px, hsl(var(--primary) / 0.13), transparent 65%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!fine || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    px.set(x / r.width);
    py.set(y / r.height);
    gx.set(x);
    gy.set(y);
  };
  const onLeave = () => { px.set(0.5); py.set(0.5); };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      whileHover={fine ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      style={fine ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className={`group/tilt relative ${className}`}
    >
      {children}
      {fine && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{ background: glow }}
        />
      )}
    </motion.div>
  );
};

export default TiltCard;
