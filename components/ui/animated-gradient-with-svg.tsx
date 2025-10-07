import React, { useMemo, useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useDimensions } from "@/components/hooks/use-debounced-dimensions";

interface AnimatedGradientProps {
  colors: string[];
  speed?: number;
  blur?: "light" | "medium" | "heavy";
}

// Predefined values to ensure consistency between server and client
const predefinedValues = [
  { top: 15, left: 20, tx1: 0.2, ty1: -0.3, tx2: -0.4, ty2: 0.1, tx3: 0.3, ty3: -0.2, tx4: -0.1, ty4: 0.4 },
  { top: 35, left: 10, tx1: -0.2, ty1: 0.4, tx2: 0.3, ty2: -0.1, tx3: -0.4, ty3: 0.2, tx4: 0.1, ty4: -0.3 },
  { top: 25, left: 40, tx1: 0.4, ty1: 0.1, tx2: -0.1, ty2: -0.4, tx3: 0.2, ty3: 0.3, tx4: -0.3, ty4: -0.2 },
  { top: 45, left: 30, tx1: -0.3, ty1: -0.2, tx2: 0.2, ty2: 0.4, tx3: -0.1, ty3: -0.3, tx4: 0.4, ty4: 0.1 },
  { top: 10, left: 45, tx1: 0.1, ty1: 0.3, tx2: -0.2, ty2: -0.1, tx3: 0.4, ty3: 0.2, tx4: -0.4, ty4: -0.3 },
];

const randomInt = (min: number, max: number, seed: number) => {
  // Use seed-based pseudo-random for consistency
  const x = Math.sin(seed) * 10000;
  return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
};

const AnimatedGradient: React.FC<AnimatedGradientProps> = ({
  colors,
  speed = 5,
  blur = "light",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useDimensions(containerRef);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const circleSize = useMemo(
    () => Math.max(dimensions.width, dimensions.height),
    [dimensions.width, dimensions.height]
  );

  const blurClass =
    blur === "light"
      ? "blur-2xl"
      : blur === "medium"
      ? "blur-3xl"
      : "blur-[100px]";

  // Don't render on server to prevent hydration mismatch
  if (!isClient) {
    return (
      <div ref={containerRef} className="absolute inset-0 overflow-hidden">
        <div className={cn(`absolute inset-0`, blurClass)}>
          {colors.map((color, index) => (
            <div
              key={index}
              className="absolute w-full h-full opacity-30 dark:opacity-[0.15]"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      <div className={cn(`absolute inset-0`, blurClass)}>
        {colors.map((color, index) => {
          const values = predefinedValues[index % predefinedValues.length];
          return (
            <svg
              key={index}
              className="absolute animate-background-gradient"
              style={
                {
                  top: `${values.top}%`,
                  left: `${values.left}%`,
                  "--background-gradient-speed": `${1 / speed}s`,
                  "--tx-1": values.tx1,
                  "--ty-1": values.ty1,
                  "--tx-2": values.tx2,
                  "--ty-2": values.ty2,
                  "--tx-3": values.tx3,
                  "--ty-3": values.ty3,
                  "--tx-4": values.tx4,
                  "--ty-4": values.ty4,
                } as React.CSSProperties
              }
              width={circleSize * randomInt(0.5, 1.5, index)}
              height={circleSize * randomInt(0.5, 1.5, index)}
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="50"
                fill={color}
                className="opacity-30 dark:opacity-[0.15]"
              />
            </svg>
          );
        })}
      </div>
    </div>
  );
};

export { AnimatedGradient };