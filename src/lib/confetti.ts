import confetti from "canvas-confetti";

export function fireConfetti(isLevelUp: boolean = false) {
  if (isLevelUp) {
    // Huge explosion for level up
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#7c3aed", "#f59e0b", "#10b981"]
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#7c3aed", "#f59e0b", "#10b981"]
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  } else {
    // Normal burst for task completion or check-in
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#7c3aed", "#6366f1", "#f59e0b"]
    });
  }
}
