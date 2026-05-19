const products = [
  {
    name: "Pantalla multimedia 9 pulgadas",
    category: "multimedia",
    description: "Bluetooth, camara de reversa y conectividad para uso diario.",
    price: "$4,899",
    image: "assets/category-pantallas.png"
  },
  {
    name: "Subwoofer doble bobina 12",
    category: "audio",
    description: "Graves profundos para sistemas de alto rendimiento.",
    price: "$2,650",
    image: "assets/category-bajos.png"
  },
  {
    name: "Amplificador clase D",
    category: "audio",
    description: "Potencia estable para bajos y bocinas con sonido limpio.",
    price: "$3,290",
    image: "assets/category-amplificadores.png"
  },
  {
    name: "Kit LED interior",
    category: "iluminacion",
    description: "Ambiente personalizable para tablero, puertas y piso.",
    price: "$1,150",
    image: "assets/category-led.png"
  },
  {
    name: "Alarma con control remoto",
    category: "seguridad",
    description: "Protección básica con sensores y cierre centralizado.",
    price: "$1,890",
    image: "assets/category-seguridad.png"
  },
  {
    name: "Bocinas coaxiales 6.5",
    category: "audio",
    description: "Mejora clara para puertas delanteras y traseras.",
    price: "$1,420",
    image: "assets/category-audio.png"
  },
  {
    name: "Camara de reversa HD",
    category: "multimedia",
    description: "Visión nocturna y ángulo amplio para maniobras seguras.",
    price: "$990",
    image: "assets/category-pantallas.png"
  },
  {
    name: "Barra LED exterior",
    category: "iluminacion",
    description: "Mayor presencia y visibilidad para rutas nocturnas.",
    price: "$1,760",
    image: "assets/category-led.png"
  }
];

const state = {
  filter: "todos",
  quote: []
};

const productGrid = document.querySelector("#productGrid");
const quoteDrawer = document.querySelector(".quote-drawer");
const quoteItems = document.querySelector("#quoteItems");
const quoteWhatsapp = document.querySelector("#quoteWhatsapp");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

function renderProducts() {
  const visibleProducts = state.filter === "todos"
    ? products
    : products.filter((product) => product.category === state.filter);

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-visual" aria-hidden="true">
        <img src="${product.image}" alt="" loading="lazy" />
      </div>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <strong>${product.price}</strong>
      <button class="button button--ghost" type="button" data-product="${product.name}">Agregar a cotización</button>
    </article>
  `).join("");
}

function renderQuote() {
  if (state.quote.length === 0) {
    quoteItems.innerHTML = "<p>Aún no agregas productos.</p>";
  } else {
    quoteItems.innerHTML = state.quote.map((item) => `
      <div class="quote-item">
        <strong>${item.name}</strong>
        <span>${item.price}</span>
      </div>
    `).join("");
  }

  const list = state.quote.map((item) => `- ${item.name} ${item.price}`).join("%0A");
  quoteWhatsapp.href = `https://wa.me/18099916169?text=Hola%20LS%20AUTO%20ADORNOS,%20quiero%20cotizar:%0A${list || "Asesoria%20para%20mi%20auto"}`;
}

function openQuote() {
  quoteDrawer.classList.add("is-open");
  quoteDrawer.setAttribute("aria-hidden", "false");
}

function closeQuote() {
  quoteDrawer.classList.remove("is-open");
  quoteDrawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.is-active").classList.remove("is-active");
    button.classList.add("is-active");
    state.filter = button.dataset.filter;
    renderProducts();
  });
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product]");
  if (!button) return;

  const product = products.find((item) => item.name === button.dataset.product);
  state.quote.push(product);
  renderQuote();
  openQuote();
});

document.querySelectorAll("[data-open-quote]").forEach((button) => {
  button.addEventListener("click", openQuote);
});

document.querySelector("[data-close-quote]").addEventListener("click", closeQuote);

quoteDrawer.addEventListener("click", (event) => {
  if (event.target === quoteDrawer) closeQuote();
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector("#contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const text = `Hola LS AUTO ADORNOS, soy ${form.get("name")}. Mi auto es ${form.get("vehicle")} y me interesa: ${form.get("service")}.`;
  window.open(`https://wa.me/18099916169?text=${encodeURIComponent(text)}`, "_blank", "noreferrer");
});

renderProducts();
renderQuote();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {
      // The app still works normally if the browser blocks service workers.
    });
  });
}
