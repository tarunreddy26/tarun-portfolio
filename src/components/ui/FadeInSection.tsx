"use client"; // Framer Motion requires client-side JS for animations

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;  // Optional wrapper class (e.g. for layout purposes)
  delay?: number;      // Optional delay in seconds before the animation starts
}

// A wrapper component that fades in and slides up its children when they
// scroll into view. Wrap any section in this to get scroll-triggered animation.
//
// How it works:
// 1. `useRef` attaches to the wrapper div so we can track its position
// 2. `useInView` from Framer Motion watches when the element enters the viewport
// 3. When in view, the `animate` prop transitions from hidden (invisible, shifted down)
//    to visible (fully opaque, in position)
// 4. `once: true` means the animation only plays once — it won't re-animate on scroll up
export default function FadeInSection({
  children,
  className = "",
  delay = 0,
}: FadeInSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  // `amount: 0.15` means the animation triggers when 15% of the element is visible.
  // This feels natural — the section starts animating just as it comes into view.
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      // Initial state: invisible (opacity 0) and shifted down 24px
      initial={{ opacity: 0, y: 24 }}
      // Animate to: fully visible, in its natural position
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{
        duration: 0.6,       // Animation duration in seconds — feels smooth, not slow
        delay,               // Optional delay for staggered animations
        ease: "easeOut",     // Eases out at the end for a natural deceleration
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
