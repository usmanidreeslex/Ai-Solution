// Website portfolio.
// Nayi website add karni ho to sahi category mein ["Name", "https://..."] ki line likh dein.
(() => {
  const SITES = {
    "Real Estate": [
      ["Smith & Associates", "https://www.smithandassociates.com/"],
      ["Jason Obeirne", "https://jasonobeirne.com/"],
      ["Liona Constructions", "https://www.lionaconstructions.com.au/"],
      ["LVD Group", "https://lvdgroup.com.au/"],
      ["Home Seekers Australia", "https://homeseekersaustralia.com.au/"],
      ["New Era One", "https://www.neweraone.com/"]
    ],
    "NDIS": [
      ["Zimcare", "https://zimcare.com.au/"],
      ["We Support VIC", "https://wesupportvic.com.au/"],
      ["Flourish Life Care", "https://flourishlifecare.com.au/"],
      ["Kaia Group", "https://kaiagroup.com.au/"]
    ],
    "Health": [
      ["Gippy Osteo", "https://gippyosteo.com.au/"],
      ["KSB Dentures", "https://ksbdentures.com/"],
      ["Sydney Shiatsu Clinic", "https://www.sydneyshiatsuclinic.com/"],
      ["NuVue Body Sculpting", "https://nuvuebodysculpting.com.au/"]
    ],
    "Cleaning": [
      ["Maid 2 Perfection", "https://m2pcleaningservices.com/"],
      ["Hawa Cleaning Services", "https://hawacleaningservices.com/"],
      ["M & B Cleaning Group", "https://mbcleaninggroup.com.au/"],
      ["DR Clean GC", "https://drcleangc.com.au/"]
    ],
    "Consultancy": [
      ["Australian Advisory", "https://australianadvisory.com.au/"],
      ["Innovative Psychology", "https://www.innovativepsychology.com.au/"],
      ["Consilium Advice", "https://consiliumadvice.com.au/"],
      ["Caring Joy", "https://caringjoy.com.au/"],
      ["Brad Moran", "https://www.bradmoran.au/"],
      ["MR Electrical Services", "https://mesnsw.com/"]
    ],
    "Construction": [
      ["Sid and Jazz Concreters", "https://sidandjazzconcreters.com.au/"],
      ["Watson Projects", "https://watsonprojects.com.au/"],
      ["Santo Engineering", "https://santoeng.com/"],
      ["CSC Infrastructure", "https://cscinfrastructure.com.au/"]
    ],
    "Shopify Stores": [
      ["ICE Jewellery", "https://iceonline.com.au/"],
      ["Mondo The Label", "https://mondothelabel.com/"],
      ["GAIA Parfums", "https://gaiaparfums.com/"],
      ["Yours Kindly", "https://yourskindly.in/"],
      ["Arabian Galleria", "https://arabiangalleria.com.au/"],
      ["Buvy Jewellery", "https://buvy.com.au/"],
      ["Jordan Taylor Collections", "https://jordantaylorcollections.com/"],
      ["FIRLE Watches", "https://firlewatches.com/"]
    ]
  };

  // In sites ki automatic tasveer nahi banti, is liye naam wala card dikhta hai
  const NO_PREVIEW = ["https://homeseekersaustralia.com.au/"];

  const FIRST = matchMedia("(max-width: 640px)").matches ? 4 : 8; // cards shown before "Show all"
  const grid = document.querySelector(".site-grid");
  if (!grid) return;
  const filters = document.querySelector(".filters");
  const more = document.querySelector("#more-sites");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  // Screenshot comes from WordPress mShots. The first visit can return a "generating" picture,
  // so ask again a few times until the real one is ready.
  function preview(url) {
    const source = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=600&h=450`;
    const image = el("img");
    let tries = 0;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("load", () => {
      const waiting = image.naturalWidth === 400 && image.naturalHeight === 300;
      if (!waiting) image.classList.add("ready");
      else if (tries < 6) setTimeout(() => { image.src = `${source}&retry=${++tries}`; }, 3000 + tries * 2000);
    });
    image.src = source;
    return image;
  }

  function card([name, url], category) {
    const link = el("a", "site");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.dataset.category = category;

    const bar = el("span", "site-bar");
    bar.append(el("i"), el("i"), el("i"));
    const screen = el("span", "site-screen");
    screen.append(el("strong", "", name));
    if (!NO_PREVIEW.includes(url)) screen.append(preview(url));

    const meta = el("span", "site-meta");
    meta.append(el("b", "", name), el("small", "", new URL(url).hostname.replace(/^www\./, "")));
    link.append(bar, screen, meta);
    return link;
  }

  // mix the categories so the "All" view does not start with only one of them
  const groups = Object.entries(SITES);
  const cards = [];
  for (let i = 0; groups.some(([, list]) => i < list.length); i++) {
    groups.forEach(([category, list]) => { if (list[i]) cards.push(card(list[i], category)); });
  }
  grid.append(...cards);

  let current = "All";
  let expanded = false;

  function render() {
    const matches = cards.filter(c => current === "All" || c.dataset.category === current);
    cards.forEach(c => { c.hidden = true; });
    matches.slice(0, expanded ? matches.length : FIRST).forEach(c => { c.hidden = false; });
    more.hidden = matches.length <= FIRST;
    more.textContent = expanded ? "Show fewer" : `Show all ${matches.length} websites`;
    [...filters.children].forEach(b => b.setAttribute("aria-pressed", b.dataset.category === current));
  }

  [["All", cards.length], ...groups.map(([category, list]) => [category, list.length])].forEach(([category, count]) => {
    const button = el("button", "", category);
    button.type = "button";
    button.dataset.category = category;
    button.append(el("small", "", String(count)));
    button.addEventListener("click", () => { current = category; expanded = false; render(); });
    filters.append(button);
  });

  more.addEventListener("click", () => {
    expanded = !expanded;
    render();
    if (!expanded) document.querySelector("#websites").scrollIntoView();
  });

  render();
})();
