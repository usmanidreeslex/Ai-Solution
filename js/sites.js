// Websites ki list. Main page aur work.html dono yahin se parhte hain.
// Nayi website: sahi category mein ["Name", "https://...", "platform"] ki line likh dein.
// platform: "wordpress", "wix", "squarespace" ya "shopify". Koi aur ho to teesri cheez chhor dein.
const SITES = {
  "Real Estate": [
    ["Smith & Associates", "https://www.smithandassociates.com/"],
    ["Jason Obeirne", "https://jasonobeirne.com/"],
    ["Liona Constructions", "https://www.lionaconstructions.com.au/", "wordpress"],
    ["LVD Group", "https://lvdgroup.com.au/", "wordpress"],
    ["Home Seekers Australia", "https://homeseekersaustralia.com.au/"],
    ["New Era One", "https://www.neweraone.com/", "squarespace"]
  ],
  "NDIS": [
    ["Zimcare", "https://zimcare.com.au/", "wordpress"],
    ["We Support VIC", "https://wesupportvic.com.au/", "wordpress"],
    ["Flourish Life Care", "https://flourishlifecare.com.au/", "wordpress"],
    ["Kaia Group", "https://kaiagroup.com.au/"]
  ],
  "Health": [
    ["Gippy Osteo", "https://gippyosteo.com.au/", "wordpress"],
    ["KSB Dentures", "https://ksbdentures.com/", "wordpress"],
    ["Sydney Shiatsu Clinic", "https://www.sydneyshiatsuclinic.com/", "wix"],
    ["NuVue Body Sculpting", "https://nuvuebodysculpting.com.au/"]
  ],
  "Cleaning": [
    ["Maid 2 Perfection", "https://m2pcleaningservices.com/"],
    ["Hawa Cleaning Services", "https://hawacleaningservices.com/", "wordpress"],
    ["M & B Cleaning Group", "https://mbcleaninggroup.com.au/", "wordpress"],
    ["DR Clean GC", "https://drcleangc.com.au/", "wordpress"]
  ],
  "Consultancy": [
    ["Australian Advisory", "https://australianadvisory.com.au/", "wordpress"],
    ["Innovative Psychology", "https://www.innovativepsychology.com.au/", "squarespace"],
    ["Consilium Advice", "https://consiliumadvice.com.au/", "wordpress"],
    ["Caring Joy", "https://caringjoy.com.au/"],
    ["Brad Moran", "https://www.bradmoran.au/", "squarespace"],
    ["MR Electrical Services", "https://mesnsw.com/", "wordpress"]
  ],
  "Construction": [
    ["Sid and Jazz Concreters", "https://sidandjazzconcreters.com.au/", "wordpress"],
    ["Watson Projects", "https://watsonprojects.com.au/", "wordpress"],
    ["Santo Engineering", "https://santoeng.com/"],
    ["CSC Infrastructure", "https://cscinfrastructure.com.au/", "wordpress"]
  ],
  "Shopify Stores": [
    ["ICE Jewellery", "https://iceonline.com.au/", "shopify"],
    ["Mondo The Label", "https://mondothelabel.com/", "shopify"],
    ["GAIA Parfums", "https://gaiaparfums.com/", "shopify"],
    ["Yours Kindly", "https://yourskindly.in/", "shopify"],
    ["Arabian Galleria", "https://arabiangalleria.com.au/", "wordpress"],
    ["Buvy Jewellery", "https://buvy.com.au/", "shopify"],
    ["Jordan Taylor Collections", "https://jordantaylorcollections.com/", "shopify"],
    ["FIRLE Watches", "https://firlewatches.com/", "shopify"]
  ]
};

// Website card banata hai (dono pages par ek jaisa)
const siteCard = (() => {
  // In sites ki automatic tasveer nahi banti, is liye naam wala card dikhta hai
  const NO_PREVIEW = ["https://homeseekersaustralia.com.au/"];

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

  return ([name, url], category) => {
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
  };
})();
