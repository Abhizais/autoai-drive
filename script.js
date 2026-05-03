
// MOBILE NAVIGATION

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}


// ACTIVE NAV LINK AUTO HIGHLIGHT

const links = document.querySelectorAll(".nav-links a");
const currentPage = window.location.pathname.split("/").pop();

links.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});


// TOAST NOTIFICATION SYSTEM

function showToast(message, color = "#00A6FF") {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.position = "fixed";
  toast.style.bottom = "30px";
  toast.style.right = "30px";
  toast.style.background = color;
  toast.style.color = "white";
  toast.style.padding = "12px 18px";
  toast.style.borderRadius = "8px";
  toast.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
  toast.style.zIndex = "9999";
  toast.style.fontSize = "14px";
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 2500);
}


// CONTACT FORM

const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const msg = document.getElementById("msg");
    if (!name.value || !email.value || !msg.value) {
      showToast("Please fill all fields", "#ff4d4d");
      return;
    }
    if (!email.value.includes("@")) {
      showToast("Enter valid email", "#ff4d4d");
      return;
    }
    showToast("Message sent successfully 🚀");
    contactForm.reset();
  });
}


// TOGGLE BETWEEN LOGIN & REGISTER

const loginCard = document.getElementById("loginCard");
const registerCard = document.getElementById("registerCard");
const showRegisterBtn = document.getElementById("showRegisterBtn");
const showLoginBtn = document.getElementById("showLoginBtn");

if (showRegisterBtn) {
  showRegisterBtn.addEventListener("click", (e) => {
    e.preventDefault();
    loginCard.style.display = "none";
    registerCard.style.display = "block";
  });
}

if (showLoginBtn) {
  showLoginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    registerCard.style.display = "none";
    loginCard.style.display = "block";
  });
}


// REGISTRATION (localStorage)

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPass").value.trim();
    const confirm = document.getElementById("regConfirmPass").value.trim();

    if (!name || !email || !password || !confirm) {
      showToast("Please fill all fields", "#ff4d4d");
      return;
    }
    if (!email.includes("@")) {
      showToast("Enter a valid email", "#ff4d4d");
      return;
    }
    if (password.length < 4) {
      showToast("Password must be at least 4 characters", "#ff4d4d");
      return;
    }
    if (password !== confirm) {
      showToast("Passwords do not match", "#ff4d4d");
      return;
    }

    // Check if email already exists
    let users = JSON.parse(localStorage.getItem("autoai_users")) || [];
    if (users.find(u => u.email === email)) {
      showToast("Email already registered. Please login.", "#ff4d4d");
      return;
    }

    // Save new user
    users.push({ name, email, password });
    localStorage.setItem("autoai_users", JSON.stringify(users));

    showToast("Account created! Please login.", "#00A6FF");

    // Clear register form and switch to login
    registerForm.reset();
    registerCard.style.display = "none";
    loginCard.style.display = "block";
  });
}


// LOGIN (localStorage + hardcoded admin)

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();

    if (!user || !pass) {
      showToast("Fill all fields", "#ff4d4d");
      return;
    }

    // Hardcoded admin (still works)
    if (user === "admin" && pass === "1234") {
      showToast("Login successful (Admin)!");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
      return;
    }

    // Check registered users
    let users = JSON.parse(localStorage.getItem("autoai_users")) || [];
    const foundUser = users.find(u => (u.email === user || u.name === user) && u.password === pass);

    if (foundUser) {
      showToast(`Welcome back ${foundUser.name}!`);
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    } else {
      showToast("Invalid credentials", "#ff4d4d");
    }
  });
}

// SEARCH FUNCTION

const searchForm = document.querySelector(".nav-search");
if (searchForm) {
  searchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = searchForm.querySelector("input").value.toLowerCase();
    if (query.includes("ai")) {
      window.location.href = "how-ai-works.html";
    } else if (query.includes("sensor")) {
      window.location.href = "sensors.html";
    } else if (query.includes("benefit") || query.includes("safety")) {
      window.location.href = "benefits-safety.html";
    } else if (query.includes("contact")) {
      window.location.href = "contact.html";
    } else {
      showToast("No results found", "#ff4d4d");
    }
  });
}

// NAVBAR SHADOW ON SCROLL

const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// SCROLL ANIMATIONS (INCLUDING IMAGES)

const elements = document.querySelectorAll(
  ".card, .review, .intro-section, .about-block, .intro-img"
);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });
elements.forEach(el => observer.observe(el));

// BACK TO TOP BUTTON

const topBtn = document.createElement("button");
topBtn.innerText = "↑";
topBtn.setAttribute("aria-label", "Back to top");
topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.padding = "10px 14px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#00A6FF";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "9999";
topBtn.style.fontSize = "1.2rem";
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});