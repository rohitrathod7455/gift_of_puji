import { Howl } from "howler";

let ambientSound: Howl | null = null;

export const playAmbient = () => {
  if (typeof window === "undefined") return;

  if (!ambientSound) {
    ambientSound = new Howl({
      src: ["/music/ambient.mp3"],
      loop: true,
      volume: 0.5,
      html5: true, // stream large files
    });
  }

  if (!ambientSound.playing()) {
    ambientSound.play();
  }
};

export const fadeOutAmbient = (durationMs: number = 4000) => {
  if (typeof window === "undefined") return;

  if (ambientSound && ambientSound.playing()) {
    // Howler's native fade method: fade(from, to, duration)
    const currentVol = ambientSound.volume();
    ambientSound.fade(currentVol, 0, durationMs);
  }
};
