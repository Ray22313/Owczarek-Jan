const planety = [
  ["Merkury", "Najbliższa planeta Słońca."],
  ["Wenus", "Najgorętsza planeta Układu Słonecznego."],
  ["Ziemia", "Nasza planeta, na której żyjemy."],
  ["Mars", "Czerwona planeta."],
  ["Jowisz", "Największa planeta Układu Słonecznego."],
  ["Saturn", "Planeta znana z pięknych pierścieni."],
  ["Uran", "Planeta o niebieskozielonym kolorze."],
  ["Neptun", "Najdalsza planeta od Słońca."]
];

const ciekawostki = [
  "Na Wenus rok trwa krócej niż doba.",
  "Saturn ma pierścienie z lodu i pyłu.",
  "Jowisz jest największą planetą Układu Słonecznego.",
  "Na Marsie znajduje się ogromny wulkan Olympus Mons."
];

for (let i = 0; i < planety.length; i++) {
  const karta = document.createElement("article");
  karta.innerHTML = "<h3>" + planety[i][0] + "</h3><p>" + planety[i][1] + "</p>";
  document.getElementById("lista-planet").appendChild(karta);
}

const numer = Math.floor(Math.random() * ciekawostki.length);
document.getElementById("ciekawostka").textContent = ciekawostki[numer];


document.getElementById("motyw").onclick = function () {
  document.body.classList.toggle("jasny");
  if (document.body.classList.contains("jasny")) {
    this.textContent = "Zmień na ciemne tło";
  } else {
    this.textContent = "Zmień na jasne tło";
  }
};

document.getElementById("formularz").onsubmit = function (zdarzenie) {
  zdarzenie.preventDefault();
  const login = document.getElementById("login").value.trim();
  if (login === "") {
    document.getElementById("powitanie").textContent = "Wpisz login, aby się zalogować.";
  } else {
    document.getElementById("powitanie").textContent = "Witaj " + login + "!";
  }
};
