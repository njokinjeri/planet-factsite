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

        const size = Math.random() < 0.7 ? 1 : Math.random() < 0.5 ? 2 : 3;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;

        containerRef.current.appendChild(star);
        stars.push( { el:star, size });
      }

      stars.forEach(({ el, size }) => {
        const minOpacity = size === 1 ? 0.3 : size === 2 ? 0.5 : 0.7;
        const maxOpacity = 1;

        gsap.to(el, {
          opacity: () => Math.random() * (maxOpacity - minOpacity) + minOpacity,
          scale: () => Math.random() * 0.8 + 0.5,
          duration: () => Math.random() * 1 + 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random(),
        });
      })

      return () => {
        stars.forEach(({ el }) => el.remove());
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-space-blue overflow-hidden -z-10 pointer-events-none"
    />
  );
}
