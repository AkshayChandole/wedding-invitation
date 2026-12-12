/* Background music: plays assets/song.mp3 on loop with a gentle fade in/out. */
const Music = (() => {
  const audio = new Audio("assets/song.mp3");
  audio.loop = true;
  audio.preload = "auto";
  const VOL = 0.85;
  let fade, on = false;

  function fadeTo(target, ms, done) {
    clearInterval(fade);
    const from = audio.volume, steps = 20, dt = ms / steps; let i = 0;
    fade = setInterval(() => {
      i++;
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * (i / steps)));
      if (i >= steps) { clearInterval(fade); done && done(); }
    }, dt);
  }

  return {
    start() {
      if (on) return;
      on = true;
      audio.volume = 0;
      audio.play().catch(() => { on = false; });
      fadeTo(VOL, 2500);
    },
    stop() {
      on = false;
      fadeTo(0, 500, () => audio.pause());
    },
    get playing() { return on; }
  };
})();
