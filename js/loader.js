// Page loader: the logo draws itself, the bar fills, then the screen slides up.
(() => {
  const loader = document.querySelector("#loader");
  if (!loader) return;
  // coming back from work.html (index.html#projects): go straight to the section
  if (location.hash) { loader.remove(); return; }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SHOW = still ? 400 : 1500;   // kam se kam itni der loader dikhta hai (ms)
  const LIMIT = 2800;                // slow internet par bhi is se zyada nahi rukta
  const count = loader.querySelector(".loader-count");
  const bar = loader.querySelector(".loader-bar i");
  const started = performance.now();
  let loaded = false;
  let shown = 0;
  let closed = false;

  // draw the pieces from top to bottom, so the mark appears before the name
  const paths = [...loader.querySelectorAll(".w, .y, .s, .f")];
  paths
    .map(path => ({ path, box: path.getBBox() }))
    .sort((a, b) => a.box.y + a.box.height / 2 - (b.box.y + b.box.height / 2) || a.box.x - b.box.x)
    .forEach(({ path }, i) => {
      path.setAttribute("pathLength", "1");
      path.style.setProperty("--d", `${(i / paths.length) * 0.55}s`);
    });
  loader.classList.add("draw");
  document.documentElement.classList.add("is-loading");

  // only the page itself and the main photo: screenshots and icons keep loading behind
  addEventListener("DOMContentLoaded", () => {
    const image = document.querySelector(".portrait img");
    if (!image) { loaded = true; return; }
    image.decode().catch(() => {}).then(() => { loaded = true; });
  });

  function close() {
    if (closed) return;
    closed = true;
    count.textContent = "100%";
    bar.style.scale = "1 1";
    setTimeout(() => {
      loader.classList.add("done");
      document.documentElement.classList.remove("is-loading");
      setTimeout(() => loader.remove(), 1000);
    }, 150);
  }

  // setInterval, not requestAnimationFrame: it also runs when the tab is in the background
  const timer = setInterval(() => {
    const time = performance.now() - started;
    const target = Math.min(loaded ? 100 : 92, (time / SHOW) * 100);
    shown = Math.max(shown, target);
    count.textContent = `${Math.round(shown)}%`;
    bar.style.scale = `${shown / 100} 1`;
    if ((loaded && time >= SHOW) || time >= LIMIT) {
      clearInterval(timer);
      close();
    }
  }, 30);
})();
