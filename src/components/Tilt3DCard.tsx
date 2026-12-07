import { ReactNode, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  sheenColor?: string;
}

/**
 * Interactive 3D perspective container with spring-smoothed pointer tracking
 * and a specular light sheen that glides across the surface.
 */
const Tilt3DCard = ({
  children,
  className = "",
  intensity = 10,
  sheenColor = "rgba(201, 169, 118, 0.18)",
}: Tilt3DCardProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawSheenX = useMotionValue(50);
  const rawSheenY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });
  const sheenX = useSpring(rawSheenX, { stiffness: 220, damping: 28 });
  const sheenY = useSpring(rawSheenY, { stiffness: 220, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, ${sheenColor}, transparent 65%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((relX - 0.5) * intensity * 2);
    rawRotateX.set((0.5 - relY) * intensity * 2);
    rawSheenX.set(relX * 100);
    rawSheenY.set(relY * 100);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSheenX.set(50);
    rawSheenY.set(50);
  };

  return (
    <div style={{ perspective: 1200 }} className="w-full">
      <motion.div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
        />
      </motion.div>
    </div>
  );
};

export default Tilt3DCard;
