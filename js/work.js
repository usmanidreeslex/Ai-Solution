// work.html: ek category ya platform ki websites dikhata hai, e.g. work.html?c=wordpress
(() => {
  const PAGES = {
    "real-estate": { tab: "Real Estate", title: "Real Estate Websites", back: "#projects",
      text: "Property, agent and building websites. Click any card to visit the live site.",
      match: (site, category) => category === "Real Estate" },
    "wordpress": { tab: "WordPress", title: "WordPress Websites", back: "#skills",
      text: "Websites built on WordPress. Click any card to visit the live site.",
      match: site => site[2] === "wordpress" },
    "wix": { tab: "Wix", title: "Wix Websites", back: "#skills",
      text: "Websites built on Wix. Click the card to visit the live site.",
      match: site => site[2] === "wix" },
    "squarespace": { tab: "Squarespace", title: "Squarespace Websites", back: "#skills",
      text: "Websites built on Squarespace. Click any card to visit the live site.",
      match: site => site[2] === "squarespace" },
    "shopify": { tab: "Shopify", title: "Shopify Stores", back: "#projects",
      text: "Online stores built on Shopify. Click any card to visit the live store.",
      match: site => site[2] === "shopify" }
  };

  const wanted = new URLSearchParams(location.search).get("c");
  const key = Object.hasOwn(PAGES, wanted) ? wanted : "real-estate";
  const page = PAGES[key];
  const find = selector => document.querySelector(selector);

  const all = Object.entries(SITES).flatMap(([category, list]) => list.map(site => [site, category]));
  const matching = each => all.filter(([site, category]) => each.match(site, category));
  const sites = matching(page);

  document.title = `${page.title} | Muhammad Naveed`;
  find("#work-title").textContent = page.title;
  find("#work-text").textContent = page.text;
  find("#work-back").href = `index.html${page.back}`;
  find(".site-grid").append(...sites.map(([site, category], i) => {
    const card = siteCard(site, category);
    card.style.setProperty("--i", Math.min(i, 8));   // cards appear one after another
    return card;
  }));
  Wipe.fill(find(".wipe.out .wipe-box"), key);
  try { sessionStorage.removeItem("wipe"); } catch {}

  Object.entries(PAGES).forEach(([name, each]) => {
    const link = document.createElement("a");
    const number = document.createElement("small");
    link.href = `work.html?c=${name}`;
    link.textContent = each.tab;
    number.textContent = matching(each).length;
    link.append(number);
    if (name === key) link.setAttribute("aria-current", "page");
    find(".filters").append(link);
  });

  const menu = find(".menu-btn");
  menu.addEventListener("click", () => menu.setAttribute("aria-expanded", find("#nav").classList.toggle("open")));
  find("#year").textContent = new Date().getFullYear();
})();
