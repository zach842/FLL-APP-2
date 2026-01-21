const pages = {
  "Fossils": { title: "Fossils", src: "slides/Fossils.png" },
  "Shark Teeth": { title: "Shark Teeth", src: "slides/Shark Teeth.png" },
  "Arrowheads": { title: "Arrowheads", src: "slides/Arrowheads.png" },
  "Obsidian": { title: "Obsidian", src: "slides/Obsidian.png" },
  "Historical House Items": { title: "Historical House Items", src: "slides/Historical House Items.png" },
  "Precious Stones": { title: "Precious Stones", src: "slides/Precious Stones.png" }
};

const home = document.getElementById("home");
const viewer = document.getElementById("viewer");
const img = document.getElementById("img");
const titleEl = document.getElementById("title");
const back = document.getElementById("back");

function showHome(){
  viewer.style.display = "none";
  home.style.display = "block";
  location.hash = "#home";
}

function showPage(key){
  const p = pages[key];
  if(!p) return;
  img.src = p.src;
  titleEl.textContent = p.title;
  home.style.display = "none";
  viewer.style.display = "block";
  location.hash = "#" + encodeURIComponent(key);
}

document.querySelectorAll("button[data-key]").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.key));
});

back.addEventListener("click", showHome);

window.addEventListener("hashchange", () => {
  const raw = location.hash.replace("#","");
  const key = decodeURIComponent(raw);
  if(!raw || key === "home") return showHome();
  if(pages[key]) return showPage(key);
  showHome();
});

// initial
(function init(){
  if(location.hash && location.hash !== "#home"){
    const key = decodeURIComponent(location.hash.replace("#",""));
    if(pages[key]) return showPage(key);
  }
  showHome();
})();

if("serviceWorker" in navigator){
  navigator.serviceWorker.register("sw.js");
}
