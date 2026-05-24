const grid = document.getElementById("grid");
const search = document.getElementById("search");
const jump = document.getElementById("jump");
const count = document.getElementById("count");

if (!grid || !search || !jump) {
  console.error("Missing HTML elements");
}

if (!Array.isArray(reasons)) {
  throw new Error("reasons array not loaded");
}

let data = reasons;
let favorites = new Set();

count.innerText = reasons.length;

/* =========================
   CREATE CARD
========================= */
function createCard(text, index) {

  const card = document.createElement("div");
  card.className = "card";

  const number = String(index + 1).padStart(4, "0");

  let isOpen = false;

  const front = `
    <div class="heart">🤍</div>
    <b>💌 ${number}</b>
    <div style="opacity:0.7;font-size:11px;margin-top:5px;">Tap to open</div>
  `;

  const back = `
    <div class="heart">🤍</div>
    <b>💌 ${number}</b>
    <div style="margin-top:8px;">${text}</div>
  `;

  card.innerHTML = front;

  function bindHeart() {
    const heart = card.querySelector(".heart");

    heart.addEventListener("click", (e) => {
      e.stopPropagation();

      if (favorites.has(index)) {
        favorites.delete(index);
        card.classList.remove("fav");
        heart.innerText = "🤍";
      } else {
        favorites.add(index);
        card.classList.add("fav");
        heart.innerText = "❤️";
      }
    });
  }

  bindHeart();

  card.addEventListener("click", () => {

    isOpen = !isOpen;

    card.innerHTML = isOpen ? back : front;

    bindHeart();
  });

  return card;
}

/* =========================
   RENDER
========================= */
function render(list) {

  grid.innerHTML = "";

  const fragment = document.createDocumentFragment();

  list.forEach((msg, i) => {
    fragment.appendChild(createCard(msg, i));
  });

  grid.appendChild(fragment);

  count.innerText = list.length;
}

/* initial load */
render(data);

/* =========================
   SEARCH (WHATSAPP STYLE FIXED)
========================= */
search.addEventListener("input", (e) => {

  const value = e.target.value.toLowerCase().trim();
  const cards = document.querySelectorAll(".card");

  let matchCard = null;

  cards.forEach((card, i) => {

    const text = reasons[i].toLowerCase();

    const match = value !== "" && text.includes(value);

    card.style.display = match || value === "" ? "block" : "none";
    card.classList.remove("highlight");

    if (match && !matchCard) {
      matchCard = card;
    }
  });

  if (!matchCard) return;

  // smooth instant scroll first
  matchCard.scrollIntoView({
    behavior: "auto",
    block: "center"
  });

  // wait for layout settle
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {

      matchCard.classList.add("highlight");

      // 💖 LONG HIGHLIGHT (IMPORTANT)
      setTimeout(() => {
        matchCard.classList.remove("highlight");
      }, 6000);

    });
  });
});

/* =========================
   JUMP TO MESSAGE
========================= */
jump.addEventListener("change", (e) => {

  const num = parseInt(e.target.value);

  if (isNaN(num) || num < 1 || num > reasons.length) return;

  const cards = document.querySelectorAll(".card");
  const target = cards[num - 1];

  if (!target) return;

  target.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {

      target.classList.add("highlight");

      setTimeout(() => {
        target.classList.remove("highlight");
      }, 6000);

    });
  });
});