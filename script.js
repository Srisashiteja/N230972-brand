const greeting = document.getElementById("greeting");

if (greeting) {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Good Morning! Welcome to StepUp Dance Studio";
  } else if (hour < 17) {
    greeting.textContent = "Good Afternoon! Welcome to StepUp Dance Studio";
  } else {
    greeting.textContent = "Good Evening! Welcome to StepUp Dance Studio";
  }
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const themeButton = document.getElementById("themeBtn");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
  });
}

const danceServices = [
  { name: "Hip-Hop Dance", price: "₹1500" },
  { name: "Freestyle Dance", price: "₹1200" },
  { name: "Bollywood Dance", price: "₹1800" },
  { name: "Contemporary", price: "₹2000" },
  { name: "Wedding Choreography", price: "₹5000" },
  { name: "Dance Workshop", price: "₹1000" }
];

const productContainer = document.getElementById("product-list");

if (productContainer) {
  danceServices.forEach(function (service) {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
      <h3>${service.name}</h3>
      <p>Price: ${service.price}</p>
      <button class="add-cart">Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });
}

let cartCount = 0;

const cartDisplay = document.getElementById("cart");

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-cart")) {
    cartCount++;

    if (cartDisplay) {
      cartDisplay.textContent = cartCount;
    }

    alert("Service added to cart!");
  }
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("Please fill all the fields!");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      alert("Please enter a valid email!");
      return;
    }

    alert("Thank you! Your message has been submitted.");

    contactForm.reset();
  });
}

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

console.log("StepUp Dance Studio Website Loaded Successfully!");
