const teams = [
  {
    name: "Троянычи",
    city: "Москва",
    players: ["Alex", "Kira", "Vortex", "Nox", "Rift"],
    rating: 1840,
    image: "images/images.jpg",
    match: {
      date: "25.12.2026",
      time: "15:00",
      stage: "1",
      streamUrl: "#stream-troyanychi",
      streamLabel: "Трансляция - Троянычи"
    }
  },
  {
    name: "Cyber Wolves",
    city: "Санкт-Петербург",
    players: ["Fenrir", "Dusk", "Marrow", "Cinder", "Gloom"],
    rating: 1925,
    image: "images/images.jpg",
    match: {
      date: "25.12.2026",
      time: "16:30",
      stage: "1",
      streamUrl: "#stream-cyber-wolves",
      streamLabel: "Трансляция - Cyber Wolves"
    }
  },
  {
    name: "Iron Pulse",
    city: "Алматы",
    players: ["Nomad", "Volt", "Sable", "Korsak", "Echo"],
    rating: 1790,
    image: "images/images.jpg",
    match: {
      date: "25.12.2026",
      time: "18:00",
      stage: "1",
      streamUrl: "#stream-iron-pulse",
      streamLabel: "Трансляция - Iron Pulse"
    }
  },
  {
    name: "Neon Vanguard",
    city: "Казань",
    players: ["Prism", "Zero", "Synth", "Hex", "Trace"],
    rating: 1880,
    image: "images/images.jpg",
    match: {
      date: "26.12.2026",
      time: "15:00",
      stage: "2",
      streamUrl: "#stream-neon-vanguard",
      streamLabel: "Трансляция - Neon Vanguard"
    }
  },
  {
    name: "Steppe Raiders",
    city: "Астана",
    players: ["Khan", "Breeze", "Onyx", "Tengri", "Lynx"],
    rating: 1815,
    image: "images/images.jpg",
    match: {
      date: "26.12.2026",
      time: "16:30",
      stage: "2",
      streamUrl: "#stream-steppe-raiders",
      streamLabel: "Трансляция - Steppe Raiders"
    }
  },
  {
    name: "Cobalt Zero",
    city: "Екатеринбург",
    players: [" Frost", "Arc", "Cobalt", "Puck", "Nova"].map((p) => p.trim()),
    rating: 1760,
    image: "images/images.jpg",
    match: {
      date: "26.12.2026",
      time: "18:00",
      stage: "2",
      streamUrl: "#stream-cobalt-zero",
      streamLabel: "Трансляция - Cobalt Zero"
    }
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const cardList = document.querySelector(".cardlist");
  const templateCard = cardList ? cardList.querySelector(".card") : null;
  const table = document.getElementById("table");

  if (!cardList || !templateCard || !table) return;

  cardList.innerHTML = "";
  teams.forEach((team) => {
    const card = templateCard.cloneNode(true);

    const img = card.querySelector("img");
    img.src = team.image;
    img.alt = team.name;

    const nameEl = card.querySelector('[name="name"]');
    const cityEl = card.querySelector('[name="city"]');
    const playersEl = card.querySelector('[name="players"]');
    const ratingEl = card.querySelector('[name="rating"]');

    if (nameEl) nameEl.textContent = team.name;
    if (cityEl) cityEl.textContent = `Город: ${team.city}`;
    if (playersEl) playersEl.textContent = `Состав: ${team.players.join(", ")}`;
    if (ratingEl) ratingEl.textContent = `Рейтинг: ${team.rating}`;

    cardList.appendChild(card);
  });

  const headerRow = table.querySelector("tr");
  table.innerHTML = "";
  if (headerRow) {
    table.appendChild(headerRow);
  }

  teams.forEach((team) => {
    const tr = document.createElement("tr");

    const dateTd = document.createElement("td");
    dateTd.textContent = team.match.date;

    const timeTd = document.createElement("td");
    timeTd.textContent = team.match.time;

    const teamTd = document.createElement("td");
    teamTd.textContent = team.name;

    const stageTd = document.createElement("td");
    stageTd.textContent = team.match.stage;

    const streamTd = document.createElement("td");
    const link = document.createElement("a");
    link.href = team.match.streamUrl;
    link.textContent = team.match.streamLabel;
    streamTd.appendChild(link);

    tr.append(dateTd, timeTd, teamTd, stageTd, streamTd);
    table.appendChild(tr);
  });
});