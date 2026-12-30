const $=id=>document.getElementById(id);
let lessons=[], category="All";
function render(){ $("list").replaceChildren(); for(const tab of $("categories").children) tab.setAttribute("aria-pressed",tab.textContent===category); for(const item of lessons.filter(x=>category==="All"||x.category===category)){const b=document.createElement("button");b.textContent=item.category+" · "+item.title;b.onclick=()=>{ for(const row of $("list").children) row.removeAttribute("aria-current"); b.setAttribute("aria-current","true"); $("lessonTitle").textContent=item.title; $("viewer").src=item.path; };$("list").append(b,document.createTextNode(" "));}}
async function load(){try{const r=await fetch("content.json",{cache:"no-store"});if(!r.ok)throw Error("Cannot load catalog");lessons=await r.json();$("categories").replaceChildren();for(const c of ["All",...new Set(lessons.map(x=>x.category))]){const b=document.createElement("button");b.textContent=c;b.onclick=()=>{category=c;render()};$("categories").append(b)}render();$("status").textContent=lessons.length+" lessons available";}catch(e){$("status").textContent=e.message+" — use a web server or GitHub Pages.";}}

window.addEventListener("pageshow", () => {
  if (sessionStorage.getItem("portalSignedIn") !== "yes") {
    location.replace("index.html");
    return;
  }
  $("dashboard").hidden = false;
  load();
});

window.addEventListener("pagehide", () => {
  $("dashboard").hidden = true;
});

$("logout").onclick = () => {
  sessionStorage.removeItem("portalSignedIn");
  location.replace("index.html");
};
$("refresh").onclick = load;
