"use client";

import { useState, type ReactNode } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import styles from "./SkillsMarquee.module.css";

export default function SkillsMarquee({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`container ${styles.marquee}`}>
      <div className={styles.viewport}>
        <div className={styles.track} data-paused={paused}>
          <ul aria-label="Skills and tools">{children}</ul>
          <ul aria-hidden="true">{children}</ul>
        </div>
      </div>
      <button
        type="button"
        aria-label={paused ? "Play skills animation" : "Pause skills animation"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <FiPlay /> : <FiPause />}
      </button>
    </div>
  );
}
