import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

gsap.registerPlugin(useGSAP)

export default function AstronautLoader() {
  const astronautRef = useRef(null);

  useGSAP(() => {
    gsap.to(astronautRef.current, {
      y: -20,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="flex flex-col items-center gap-6">
        <img
            ref={astronautRef}
            src="/images/astronaut.png"
            alt="Loading"
            className="w-full"
        />
        <p className="text-white tracking-widest text-lg uppercase">
            Loading Universe...
        </p>
      </div>
    </div>
  );
}

