const groups = ["O-","O+","A-","A+","B-","B+","AB-","AB+"];

// Red cell compatibility: patient group -> donor groups
const canReceive = {
  "O-":["O-"], "O+":["O-","O+"], "A-":["O-","A-"], "A+":["O-","O+","A-","A+"],
  "B-":["O-","B-"], "B+":["O-","O+","B-","B+"],
  "AB-":["O-","A-","B-","AB-"], "AB+":groups
};

document.querySelectorAll("select").forEach(select => {
  select.add(new Option("Blood group", ""));
  groups.forEach(g => select.add(new Option(g)));
});

let donors = [];
try { donors = JSON.parse(localStorage.getItem("donors")) || []; } catch {}

function save() {
  try { localStorage.setItem("donors", JSON.stringify(donors)); } catch {}
}

document.querySelector("#add").onsubmit = e => {
  e.preventDefault();
  donors.push(Object.fromEntries(new FormData(e.target)));
  save();
  e.target.reset();
  document.querySelector("#msg").textContent = "Donor saved.";
  document.querySelector("#results").textContent = "";
};

document.querySelector("#find").onsubmit = e => {
  e.preventDefault();
  const { group, area } = Object.fromEntries(new FormData(e.target));
  const clean = text => text.trim().toLowerCase();
  const matches = donors.filter(d =>
    canReceive[group].includes(d.group) && clean(d.area) === clean(area));

  const box = document.querySelector("#results");
  box.textContent = matches.length ? "" : "No matching donors in this area.";

  matches.forEach(d => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = `${d.name}, ${d.group}, ${d.area} `;
    const show = document.createElement("button");
    show.textContent = "Show phone number";
    show.onclick = () => show.textContent = d.phone;
    card.append(show);
    box.append(card);
  });
};