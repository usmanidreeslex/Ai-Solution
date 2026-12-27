// Hero cursor effects: the yellow bar, photo and text react to the mouse.
(() => {
  const hero = document.querySelector(".hero");
  if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const slab = hero.querySelector(".slab");
  const magnets = [...hero.querySelectorAll(".btn, .find a")];

  // Split the name into letters so each one can react on its own
  const heading = hero.querySelector("h1");
  heading.setAttribute("aria-label", heading.textContent.trim().replace(/\s+/g, " "));
  const letters = [...heading.querySelectorAll("span, em")].flatMap(word => {
    const spans = [...word.textContent].map(char => {
      const span = document.createElement("span");
      span.className = "ch";
      span.textContent = char;
      span.setAttribute("aria-hidden", "true");
      return span;
    });
    word.replaceChildren(...spans);
    return spans;
  });

  const clamp = value => Math.min(1, Math.max(0, value));
  const pointer = { x: 0, y: 0, inside: false };
  const now = { mx: 0, my: 0, near: 0 };
  const lift = letters.map(() => 0);
  let frame = 0;

  function update() {
    frame = 0;
    pull();
    const box = hero.getBoundingClientRect();
    const bar = slab.getBoundingClientRect();
    const barWidth = slab.offsetWidth;
    const rects = letters.map(letter => letter.getBoundingClientRect());
    let moving = false;
    const ease = (from, to) => {
      const next = from + (to - from) * 0.12;
      if (Math.abs(to - next) > 0.002) moving = true;
      return Math.abs(to - next) > 0.002 ? next : to;
    };

    const mx = pointer.inside ? ((pointer.x - box.left) / box.width) * 2 - 1 : 0;
    const my = pointer.inside ? ((pointer.y - box.top) / box.height) * 2 - 1 : 0;
    const distance = Math.abs(pointer.x - (bar.left + bar.width / 2));
    now.mx = ease(now.mx, mx);
    now.my = ease(now.my, my);
    now.near = ease(now.near, pointer.inside ? clamp(1 - distance / 260) : 0);
    hero.style.setProperty("--mx", now.mx.toFixed(3));
    hero.style.setProperty("--my", now.my.toFixed(3));
    slab.style.setProperty("--near", now.near.toFixed(3));

    // light spot on the yellow bar
    if (pointer.inside) {
      slab.style.setProperty("--sx", `${pointer.x - bar.left - (bar.width - barWidth) / 2}px`);
      slab.style.setProperty("--sy", `${pointer.y - bar.top}px`);
    } else {
      slab.style.removeProperty("--sx");
      slab.style.removeProperty("--sy");
    }

    letters.forEach((letter, i) => {
      const r = rects[i];
      const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
      lift[i] = ease(lift[i], pointer.inside ? clamp(1 - d / 130) : 0);
      letter.style.setProperty("--f", lift[i].toFixed(3));
    });

    if (moving) frame = requestAnimationFrame(update);
  }

  const wake = () => { if (!frame) frame = requestAnimationFrame(update); };

  // Buttons and social icons lean towards the cursor when it is close
  function pull() {
    const boxes = magnets.map(el => el.getBoundingClientRect());
    magnets.forEach((el, i) => {
      const r = boxes[i];
      const dx = pointer.x - (r.left + r.width / 2);
      const dy = pointer.y - (r.top + r.height / 2);
      const near = pointer.inside && Math.abs(dx) < r.width / 2 + 24 && Math.abs(dy) < r.height / 2 + 24;
      el.style.setProperty("--tx", near ? `${(dx * 0.18).toFixed(1)}px` : "0px");
      el.style.setProperty("--ty", near ? `${(dy * 0.25).toFixed(1)}px` : "0px");
    });
  }

  hero.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.inside = true;
    wake();
  }, { passive: true });

  hero.addEventListener("pointerleave", () => {
    pointer.inside = false;
    wake();
  });
})();
