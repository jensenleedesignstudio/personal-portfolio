"use client";

import { useEffect, useState } from "react";

const hobbies = [
  "play badminton and swim",
  "watch mlb, nhl, and nba",
  "play valorant, overwatch, league, and minecraft",
  "go to the gym",
  "play the piano",
];

export default function HobbyLine() {
  const [text, setText] = useState("...");

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;

    function start() {
      window.clearTimeout(timer);
      if (motion.matches) return;

      let index = -1;
      let phrase = "...";
      let count = phrase.length;
      let deleting = true;
      setText(phrase);

      function tick() {
        count += deleting ? -1 : 1;
        setText(phrase.slice(0, count));
        let delay = deleting ? 35 : 70;
        if (count === 0) {
          index = (index + 1) % hobbies.length;
          phrase = hobbies[index];
          deleting = false;
          delay = 200;
        } else if (count === phrase.length) {
          deleting = true;
          delay = 1800;
        }
        timer = window.setTimeout(tick, delay);
      }

      timer = window.setTimeout(tick, 2600);
    }

    start();
    motion.addEventListener("change", start);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", start);
    };
  }, []);

  return (
    <p className="reveal-line mt-4 leading-relaxed" style={{ animationDelay: "1.4s" }}>
      in my free time i like to{" "}
      <span aria-hidden="true" className="typing-text motion-reduce:hidden">{text}</span>
      <span className="sr-only motion-reduce:not-sr-only">{hobbies.join("; ")}.</span>
    </p>
  );
}
