const products = [
  {
    name: "GRID JACKET",
    price: 89,
    desc: "Veste imperméable édition carbone.",
    img: "images/accueil.png",
  },
  {
    name: "TRACK TEE",
    price: 49,
    desc: "T-shirt technique aéré GRIDWEAR.",
    img: "images/accueil.png",
  },
  {
    name: "RACE HOODIE",
    price: 69,
    desc: "Sweat capuche coton premium.",
    img: "images/accueil.png",
  },
  {
    name: "GRID CAP",
    price: 35,
    desc: "Casquette brodée GRIDWEAR signature.",
    img: "images/accueil.png",
  },
  {
    name: "URBAN SHOES",
    price: 120,
    desc: "Sneakers performance inspirées F1.",
    img: "images/accueil.png",
  },
  {
    name: "TRACK PANTS",
    price: 75,
    desc: "Pantalon cargo avec bandes réfléchissantes.",
    img: "images/accueil.png",
  },
];

const grid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartPopup = document.getElementById("cartPopup");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartButton = document.getElementById("cartButton");

let cart = [];

/* Génération des cartes produit */
products.forEach((p, i) => {
  const card = document.createElement("div");
  card.classList.add("product-card");
  card.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <div class="product-info">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <span>${p.price}€</span><br>
      <button onclick="addToCart(${i})">Ajouter au panier</button>
    </div>
  `;
  grid.appendChild(card);
});

/* Ajouter au panier */
function addToCart(index) {
  const item = products[index];
  cart.push(item);
  updateCart();
  showCart();
}

/* Mise à jour du panier */
function updateCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price}€`;
    cartList.appendChild(li);
  });

  cartTotal.textContent = `Total : ${total}€`;
  cartCount.textContent = cart.length;
}

/* Popup panier */
function showCart() {
  cartPopup.style.display = "block";
  setTimeout(() => {
    cartPopup.style.display = "none";
  }, 4000);
}

/* Affichage / masquage */
cartButton.addEventListener("click", () => {
  cartPopup.style.display =
    cartPopup.style.display === "block" ? "none" : "block";
});

/* Fake paiement */
function checkout() {
  alert("Commande validée ! Merci pour votre achat GRIDWEAR 🏁");
  cart = [];
  updateCart();
  cartPopup.style.display = "none";
}
