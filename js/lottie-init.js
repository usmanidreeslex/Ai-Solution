// Lottie animations. Koi animation badalni ho to animations/ folder mein usi naam ki .json file replace kar dein.
(() => {
  if (!window.lottie) return; // player load na ho to simple icons hi dikhte rahenge

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-lottie]").forEach(box => {
    const animation = lottie.loadAnimation({
      container: box,
      renderer: "svg",
      loop: true,
      autoplay: false,
      path: `animations/${box.dataset.lottie}.json`
    });

    animation.addEventListener("DOMLoaded", () => {
      box.classList.add("ready");
      if (reduced) return animation.goToAndStop(Math.round(animation.totalFrames * 0.7), true);

      // only play while on screen
      new IntersectionObserver(([entry]) => entry.isIntersecting ? animation.play() : animation.pause())
        .observe(box);

      // faster while the card is hovered
      const card = box.closest(".card");
      if (card) {
        card.addEventListener("pointerenter", () => animation.setSpeed(1.8));
        card.addEventListener("pointerleave", () => animation.setSpeed(1));
      }
    });
  });
})();
