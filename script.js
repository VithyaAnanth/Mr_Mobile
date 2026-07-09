
const darkBtn = document.getElementById("darkBtn");

// Apply saved preference as soon as the page loads
if (localStorage.getItem("mrMobileDarkMode") === "on") {
  document.body.classList.add("dark-mode");
  if (darkBtn) darkBtn.textContent = "☀️ Light Mode";
}

if (darkBtn) {
  darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("mrMobileDarkMode", "on");
      darkBtn.textContent = "☀️ Light Mode";
    } else {
      localStorage.setItem("mrMobileDarkMode", "off");
      darkBtn.textContent = "🌙 Dark Mode";
    }
  });
}


/* ============================================================
   HOME PAGE: WELCOME MESSAGE BUTTON
============================================================ */
const message = document.getElementById("message");

function showMessage() {
  if (message) {
    message.textContent = "Welcome! Check out our latest deals on smartphones and accessories.";
  }
}


/* ============================================================
    HOME PAGE: LIVE CLOCK
============================================================ */
const timeDisplay = document.getElementById("time");

if (timeDisplay) {
  function updateTime() {
    const now = new Date();
    timeDisplay.textContent = "Current time: " + now.toLocaleTimeString();
  }
  updateTime();
  setInterval(updateTime, 1000);
}


/* ============================================================
   4. PRODUCTS PAGE: SEARCH / FILTER
============================================================ */
const searchInput = document.getElementById("searchInput");
const productGrid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");

if (searchInput && productGrid && noResults) {

  // Get all product cards as an array so we can loop through them
  const productCards = Array.from(productGrid.getElementsByClassName("product-card"));

  // Listen for every keystroke in the search box
  searchInput.addEventListener("keyup", function () {

    // Get the text the user typed, lowercase it so search isn't case-sensitive
    const searchTerm = searchInput.value.toLowerCase().trim();

    // Keep track of how many products are visible after filtering
    let visibleCount = 0;

    // Loop through every product card
    productCards.forEach(function (card) {

      // Get the product name from the <h3> inside this card
      const productName = card.querySelector("h3").textContent.toLowerCase();

      // Check if the product name includes the search term
      if (productName.includes(searchTerm)) {
        card.style.display = "block"; // show the card
        visibleCount++;
      } else {
        card.style.display = "none"; // hide the card
      }
    });

    // Show the "no results" message only if nothing matched
    if (visibleCount === 0) {
      noResults.style.display = "block";
    } else {
      noResults.style.display = "none";
    }
  });
}


/* ============================================================
   5. CONTACT PAGE: FORM SUBMISSION
============================================================ */
const contactForm = document.querySelector(".contact-form form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameField = contactForm.querySelector('input[name="name"]');
    const customerName = nameField ? nameField.value : "";

    contactForm.reset();
    contactForm.innerHTML =
      "<p class='form-success'>Thank you" +
      (customerName ? ", " + customerName : "") +
      "! Your message has been received. We'll get back to you soon.</p>";
  });
}
