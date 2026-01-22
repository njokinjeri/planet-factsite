import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export default function AnimatedBackground() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const STAR_COUNT = 300;
      const stars = [];

      for (let i = 0; i < STAR_COUNT; i++) {
        const star = document.createElement("span");

        star.className =
          "absolute bg-white rounded-full opacity-80";

        const size = Math.random() < 0.8 ? 1 : 2;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;

        containerRef.current.appendChild(star);
        stars.push(star);
      }

      gsap.to(stars, {
        opacity: () => Math.random(),
        duration: () => Math.random() * 1 + 0.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.02,
          from: "random"
        }
      });

      return () => {
        stars.forEach(star => star.remove());
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 bg-[#000029] overflow-hidden"
    />
  );
}
