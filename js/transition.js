// Icon ya website card par click: pehle click animation, phir screen bharti hai aur naya page khulta hai.
const Wipe = (() => {
  const PAGES = {
    "real-estate": ["Real Estate", "https://api.iconify.design/solar/home-2-bold.svg?color=%23ffc400"],
    "wordpress": ["WordPress", "https://cdn.simpleicons.org/wordpress/ffc400"],
    "wix": ["Wix", "https://cdn.simpleicons.org/wix/ffc400"],
    "squarespace": ["Squarespace", "https://cdn.simpleicons.org/squarespace/ffc400"],
    "shopify": ["Shopify", "https://cdn.simpleicons.org/shopify/ffc400"]
  };

  // icon + name + line shown in the middle of the covering screen
  function fill(box, key) {
    const [name, source] = PAGES[key];
    const image = document.createElement("img");
    const label = document.createElement("b");
    image.src = source;
    image.alt = "";
    label.textContent = name;
    box.replaceChildren(image, label, document.createElement("i"));
  }

  const cards = 'a.project[href^="work.html"], .stack a[href^="work.html"]';
  if (document.querySelector(cards)) Object.values(PAGES).forEach(([, source]) => { new Image().src = source; });

  document.addEventListener("click", event => {
    const link = event.target.closest(cards);
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const key = new URL(link.href).searchParams.get("c");
    if (!PAGES[key]) return;
    event.preventDefault();
    if (link.classList.contains("clicked")) return;
    link.classList.add("clicked");

    // the screen grows from the icon, or from where the card was clicked
    const icon = link.matches(".stack a") ? link.querySelector("img").getBoundingClientRect() : null;
    const box = link.getBoundingClientRect();
    const x = icon ? icon.left + icon.width / 2 : event.clientX || box.left + box.width / 2;
    const y = icon ? icon.top + icon.height / 2 : event.clientY || box.top + box.height / 2;

    setTimeout(() => {
      const wipe = document.createElement("div");
      const content = document.createElement("div");
      wipe.className = "wipe in";
      wipe.setAttribute("aria-hidden", "true");
      wipe.style.setProperty("--x", `${x}px`);
      wipe.style.setProperty("--y", `${y}px`);
      content.className = "wipe-box";
      fill(content, key);
      wipe.append(content);
      document.body.append(wipe);
    }, 260);

    setTimeout(() => {
      try { sessionStorage.setItem("wipe", "1"); } catch {}
      location.href = link.href;
    }, 900);
  });

  // the browser's Back button can bring the page back exactly as it was left: clear the screen
  addEventListener("pageshow", event => {
    if (!event.persisted) return;
    document.querySelectorAll(".wipe.in").forEach(node => node.remove());
    document.querySelectorAll(".clicked").forEach(node => node.classList.remove("clicked"));
  });

  return { fill };
})();
