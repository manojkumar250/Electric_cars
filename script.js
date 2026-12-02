// Demo catalogue: replace these illustrative values with verified manufacturer data.
const cars = [
  {id:"nexon",name:"Nexon EV",brand:"Tata Motors",price:12.49,battery:45,range:489,charging:"About 40 min (10–80%)",emoji:"🚙",tag:"Popular choice"},
  {id:"punch",name:"Punch EV",brand:"Tata Motors",price:9.99,battery:35,range:421,charging:"About 56 min (10–80%)",emoji:"🚗",tag:"Budget friendly"},
  {id:"windsor",name:"Windsor EV",brand:"MG Motor",price:14.00,battery:38,range:332,charging:"About 55 min (0–80%)",emoji:"🚘",tag:"Comfort focused"},
  {id:"e-vitara",name:"e VITARA",brand:"Maruti Suzuki",price:17.00,battery:49,range:440,charging:"Variant/charger dependent",emoji:"🚙",tag:"New generation"},
  {id:"creta",name:"CRETA Electric",brand:"Hyundai",price:17.99,battery:51.4,range:473,charging:"About 58 min (10–80%)",emoji:"🚘",tag:"Long range"}
];
let selected = [];

const money = value => `₹${value.toFixed(2)} lakh`;
const carGrid = document.getElementById("carGrid");

function renderCars(){
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const sort = document.getElementById("sortSelect").value;
  let shown = cars.filter(c => `${c.name} ${c.brand}`.toLowerCase().includes(query));
  if(sort==="price") shown.sort((a,b)=>a.price-b.price);
  if(sort==="range") shown.sort((a,b)=>b.range-a.range);
  if(sort==="battery") shown.sort((a,b)=>b.battery-a.battery);
  document.getElementById("resultCount").textContent = `${shown.length} model${shown.length===1?"":"s"} found`;
  carGrid.innerHTML = shown.length ? shown.map(c=>`
    <article class="car-card">
      <div class="car-visual"><span class="tag">${c.tag}</span><span class="emoji">${c.emoji}</span></div>
      <div class="card-content">
        <div class="card-top"><div><h3>${c.name}</h3><div class="brand-name">${c.brand}</div></div><div class="price">${money(c.price)}</div></div>
        <div class="spec-grid">
          <div class="spec"><small>BATTERY CAPACITY</small><strong>${c.battery} kWh</strong></div>
          <div class="spec"><small>CLAIMED RANGE</small><strong>${c.range} km</strong></div>
          <div class="spec"><small>CHARGING TIME</small><strong>${c.charging}</strong></div>
          <div class="spec"><small>STARTING PRICE*</small><strong>${money(c.price)}</strong></div>
        </div>
        <button class="add-button ${selected.includes(c.id)?"selected":""}" data-id="${c.id}" ${selected.length>=3&&!selected.includes(c.id)?"disabled":""}>
          ${selected.includes(c.id)?"✓ Added to comparison":"+ Add to compare"}
        </button>
      </div>
    </article>`).join("") : `<div class="no-results">No cars match your search. Try another name.</div>`;
  carGrid.querySelectorAll(".add-button").forEach(btn=>btn.addEventListener("click",()=>toggleCar(btn.dataset.id)));
}
function toggleCar(id){
  if(selected.includes(id)) selected=selected.filter(x=>x!==id);
  else if(selected.length<3) selected.push(id);
  renderCars(); renderComparison();
}
function renderComparison(){
  const chosen=cars.filter(c=>selected.includes(c.id));
  const empty=chosen.length<2;
  document.getElementById("compareEmpty").classList.toggle("hidden",!empty);
  document.getElementById("comparisonArea").classList.toggle("hidden",empty);
  if(empty){
    document.getElementById("compareEmpty").querySelector("p").textContent =
      chosen.length===1 ? "Add at least one more car to see a comparison." : "Add two or more cars using the cards above.";
    return;
  }
  const rows=[
    ["Starting price",c=>money(c.price)],
    ["Battery capacity",c=>`${c.battery} kWh`],
    ["Claimed driving range",c=>`${c.range} km`],
    ["Charging time",c=>c.charging]
  ];
  document.getElementById("comparisonTable").innerHTML=
    `<thead><tr><th>Specification</th>${chosen.map(c=>`<th>${c.name}</th>`).join("")}</tr></thead><tbody>`+
    rows.map(([label,fn])=>`<tr><td>${label}</td>${chosen.map(c=>`<td>${fn(c)}</td>`).join("")}</tr>`).join("")+`</tbody>`;
  const max=Math.max(...chosen.map(c=>c.range));
  document.getElementById("rangeChart").innerHTML=chosen.map(c=>`
    <div class="bar-row"><span>${c.name}</span><div class="bar-track"><div class="bar-fill" style="width:${c.range/max*100}%"></div></div><span class="bar-value">${c.range} km</span></div>`).join("");
}
function renderInsights(){
  const cheapest=[...cars].sort((a,b)=>a.price-b.price)[0];
  const longest=[...cars].sort((a,b)=>b.range-a.range)[0];
  const largest=[...cars].sort((a,b)=>b.battery-a.battery)[0];
  const items=[
    ["💰","Lowest demo price",`${cheapest.name} · ${money(cheapest.price)}`],
    ["🛣️","Highest demo range",`${longest.name} · ${longest.range} km`],
    ["🔋","Largest demo battery",`${largest.name} · ${largest.battery} kWh`],
    ["⚡","Charging tip","Check charger power and connector"]
  ];
  document.getElementById("insightGrid").innerHTML=items.map(x=>`<div class="insight"><span>${x[0]}</span><small>${x[1]}</small><strong>${x[2]}</strong></div>`).join("");
}
document.getElementById("searchInput").addEventListener("input",renderCars);
document.getElementById("sortSelect").addEventListener("change",renderCars);
document.getElementById("clearCompare").addEventListener("click",()=>{selected=[];renderCars();renderComparison();});
document.getElementById("car-count").textContent=cars.length;
renderCars();renderComparison();renderInsights();
