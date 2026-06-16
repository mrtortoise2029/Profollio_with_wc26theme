import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";

export default function IntroGate({ entered, onEnter }) {
  const titleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (entered) {
      return undefined;
    }

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
    timeline
      .fromTo(
        panelRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2 },
      )
      .fromTo(
        titleRef.current,
        { letterSpacing: "0.7rem", opacity: 0 },
        { letterSpacing: "0.18rem", opacity: 1, duration: 1.1 },
        "-=0.65",
      );

    return () => timeline.kill();
  }, [entered]);

  useEffect(() => {
    if (entered) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Enter" || event.key === " ") {
        onEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [entered, onEnter]);

  return (
    <motion.div
      animate={{
        opacity: entered ? 0 : 1,
        pointerEvents: entered ? "none" : "auto",
      }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      className="intro-gate"
    >
      <div className="intro-gate__lights" />
      <div className="intro-panel" ref={panelRef}>
        <p className="eyebrow">UEFA Night Energy x Futuristic Developer Showcase</p>
        <h1 ref={titleRef}>ENTER STADIUM</h1>
        <p className="intro-copy">
          Floodlights wake the arena. A match ball crosses the tunnel. Your
          developer identity ignites at midfield.
        </p>
        <button className="start-button" onClick={onEnter} type="button">
          Press Start
        </button>
        <p className="intro-hint">Press Enter to begin Career Mode</p>
      </div>
    </motion.div>
  );
}
