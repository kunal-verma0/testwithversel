
const PRODUCTS = [
  { id: 1,  name: "Cricket Grip Tape",      category: "Cricket",  sport: "cricket",  equipment: "grip",   price: 199,  oldPrice: 299,  rating: 4.1, icon: "🎗️", level: "Beginner",    feature: "Handle grip support", image: "https://chasecricket.com/cdn/shop/products/Grip-Tape_800x.png?v=1677773775" },
  { id: 2,  name: "Toe Guard",              category: "Cricket",  sport: "cricket",  equipment: "guard",  price: 299,  oldPrice: 399,  rating: 4.2, icon: "🦶", level: "Beginner",    feature: "Bat toe protection",  image: "https://contents.mediadecathlon.com/p2233650/7ab10a0916488765219763b3eccecb40/p2233650.jpg?f=3000x0&format=auto&quality=70" },
  { id: 3,  name: "Leather Cricket Ball",   category: "Cricket",  sport: "cricket",  equipment: "ball",   price: 599,  oldPrice: 799,  rating: 4.5, icon: "🔴", level: "Beginner",    feature: "Training durability", image: "https://commons.wikimedia.org/wiki/Special:FilePath/GandM%20Purist%20156g%20cricket%20ball%20n02.jpg" },
  { id: 4,  name: "Basic Cricket Bat",      category: "Cricket",  sport: "cricket",  equipment: "bat",    price: 899,  oldPrice: 1199, rating: 4.4, icon: "🏏", level: "Beginner",    feature: "Starter bat",         image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20Modern%20Cricket%20Bat.jpg" },
  { id: 5,  name: "Batting Gloves",         category: "Cricket",  sport: "cricket",  equipment: "gloves", price: 1299, oldPrice: 1799, rating: 4.6, icon: "🧤", level: "Intermediate", feature: "Grip cushion",         image: "https://commons.wikimedia.org/wiki/Special:FilePath/Batting%20gloves,%20by%20Kevin%20Favela.png" },
  { id: 6,  name: "Cricket Helmet",         category: "Cricket",  sport: "cricket",  equipment: "helmet", price: 1999, oldPrice: 2499, rating: 4.8, icon: "⛑️", level: "All",          feature: "Impact protection",    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Black%20helmet%20(cricket),%20RR%20Nagar,%20Bangalore%20(2026).jpg" },
  { id: 7,  name: "Practice Net",           category: "Cricket",  sport: "cricket",  equipment: "net",    price: 2499, oldPrice: 2999, rating: 4.3, icon: "🥅", level: "Team",        feature: "Net training zone",    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Practice%20Nets%20Treeton%20Cricket%20Club%20-%20geograph.org.uk%20-%202856020.jpg" },
  { id: 8,  name: "Pro Cricket Bat",        category: "Cricket",  sport: "cricket",  equipment: "bat",    price: 3499, oldPrice: 4500, rating: 4.7, icon: "🏏", level: "Pro",         feature: "English willow feel",  image: "https://commons.wikimedia.org/wiki/Special:FilePath/A%20Modern%20Cricket%20Bat.jpg" },

  { id: 9,  name: "Training Cones (10)",    category: "Football", sport: "football", equipment: "cones",  price: 399,  oldPrice: 599,  rating: 4.3, icon: "🚧", level: "Coach",       feature: "Drill setup",          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Orange%20traffic%20cone.jpg" },
  { id: 10, name: "Shin Guards",            category: "Football", sport: "football", equipment: "guards", price: 499,  oldPrice: 699,  rating: 4.4, icon: "🛡️", level: "All",         feature: "Shin protection",      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Schienbeinsch%C3%BCtzer%20adidas.png" },
  { id: 11, name: "Mini Football",          category: "Football", sport: "football", equipment: "ball",   price: 699,  oldPrice: 899,  rating: 4.2, icon: "⚽", level: "Beginner",    feature: "Practice ball",        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Football%20ball.jpg" },
  { id: 12, name: "Football Jersey",        category: "Football", sport: "football", equipment: "jersey", price: 899,  oldPrice: 1299, rating: 4.6, icon: "👕", level: "All",         feature: "Sweat wicking",        image: "https://commons.wikimedia.org/wiki/Special:FilePath/FAI%20Republic%20of%20Ireland%20Football%20Jersey.jpg" },
  { id: 13, name: "Goalkeeper Gloves",      category: "Football", sport: "football", equipment: "gloves", price: 1099, oldPrice: 1499, rating: 4.5, icon: "🧤", level: "Pro",         feature: "Latex grip",           image: "https://commons.wikimedia.org/wiki/Special:FilePath/Football%20goalkeeper%20gloves%20Select%2034.jpg" },
  { id: 14, name: "Match Football",         category: "Football", sport: "football", equipment: "ball",   price: 1299, oldPrice: 1699, rating: 4.7, icon: "⚽", level: "All",         feature: "FIFA-style grip",      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Football%20ball.jpg" },
  { id: 15, name: "Football Shoes",         category: "Football", sport: "football", equipment: "shoes",  price: 3299, oldPrice: 3999, rating: 4.8, icon: "👟", level: "Pro",         feature: "Lightweight sprint",   image: "https://commons.wikimedia.org/wiki/Special:FilePath/Adidas%20Predator%20Club%20Football%20Shoes.jpg" },

  { id: 16, name: "Hockey Stick",           category: "Hockey",   sport: "hockey",   equipment: "stick",  price: 1499, oldPrice: 1999, rating: 4.5, icon: "🏑", level: "Beginner",    feature: "Good control",         image: "https://commons.wikimedia.org/wiki/Special:FilePath/Carbon%20fibers%20hockey%20stick.jpg" },
  { id: 17, name: "Hockey Ball",            category: "Hockey",   sport: "hockey",   equipment: "ball",   price: 299,  oldPrice: 399,  rating: 4.3, icon: "⚪", level: "All",         feature: "Durable surface",      image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hockeyball.jpg" },
  { id: 18, name: "Hockey Gloves",          category: "Hockey",   sport: "hockey",   equipment: "gloves", price: 999,  oldPrice: 1299, rating: 4.4, icon: "🧤", level: "All",         feature: "Grip support",         image: "https://commons.wikimedia.org/wiki/Special:FilePath/Hockey%20gloves.jpg" },
  { id: 19, name: "Hockey Shin Guards",     category: "Hockey",   sport: "hockey",   equipment: "guards", price: 799,  oldPrice: 999,  rating: 4.2, icon: "🦵", level: "All",         feature: "Leg protection",       image: "https://commons.wikimedia.org/wiki/Special:FilePath/Roller-hockey-(Quad)-Shin-Guard.jpg" }
];

const EQUIPMENT_OPTIONS = {
  cricket: [
    { value: "all", label: "All Cricket Gear" },
    { value: "grip", label: "Grip Tape" },
    { value: "guard", label: "Toe Guard" },
    { value: "ball", label: "Ball" },
    { value: "bat", label: "Bat" },
    { value: "gloves", label: "Gloves" },
    { value: "helmet", label: "Helmet" },
    { value: "net", label: "Practice Net" }
  ],
  football: [
    { value: "all", label: "All Football Gear" },
    { value: "cones", label: "Training Cones" },
    { value: "guards", label: "Shin Guards" },
    { value: "ball", label: "Ball" },
    { value: "jersey", label: "Jersey" },
    { value: "gloves", label: "Goalkeeper Gloves" },
    { value: "shoes", label: "Shoes" }
  ],
  hockey: [
    { value: "all", label: "All Hockey Gear" },
    { value: "stick", label: "Stick" },
    { value: "ball", label: "Ball" },
    { value: "gloves", label: "Gloves" },
    { value: "guards", label: "Shin Guards" }
  ]
};

const state = {
  filter: "all",
  compareLeft: 1,
  compareRight: 9,
  lastQuizItem: null
};

function $(id){ return document.getElementById(id); }
function money(n){ return "₹" + n; }

function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if ((path === "index.html" && href === "index.html") || href === path) a.classList.add("active");
  });
}

function toggleMenu(){
  const nav = $("navLinks");
  if (nav) nav.classList.toggle("open");
}

function renderHomeHighlights(){
  const grid = $("highlightsGrid");
  if (!grid) return;
  const items = [
    { badge:"Unique Feature", title:"Gear Finder Quiz", text:"" },
    { badge:"Different", title:"Compare Two Products", text:"" },
    { badge:"Viva Point", title:"Bundle Builder", text:"" },
    { badge:"Skill-Based", title:"For Beginners to Pros", text:"" }
  ];
  grid.innerHTML = items.map(x => `
    <div class="card">
      <span class="badge">${x.badge}</span>
      <h3>${x.title}</h3>
      ${x.text ? `<p>${x.text}</p>` : ``}
    </div>
  `).join("");
}

function renderProducts(list = PRODUCTS, containerId = "productGrid"){
  const grid = $(containerId);
  if (!grid) return;
  let data = list.slice();
  if (containerId === "productGrid" && state.filter !== "all") {
    data = data.filter(p => p.sport === state.filter);
  }

  grid.innerHTML = data.map(p => `
    <div class="product">
      <div class="product-top"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <div class="product-meta">${p.category} • ${p.level} • ${p.feature}</div>
        <div class="price-row">
          <div class="price">${money(p.price)}</div>
          <div class="old">${money(p.oldPrice)}</div>
        </div>
        <div class="small">Rating: ★ ${p.rating}</div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="addToKit(${p.id})">Add to Kit</button>
          <button class="btn btn-ghost" onclick="quickView(${p.id})">Quick View</button>
        </div>
      </div>
    </div>
  `).join("");
}

function bindFilterButtons(){
  const btns = document.querySelectorAll("[data-filter]");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.filter = btn.getAttribute("data-filter");
      renderProducts();
    });
  });
}

function addToKit(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const current = JSON.parse(localStorage.getItem("sportarena_kit") || "[]");
  current.push(p);
  localStorage.setItem("sportarena_kit", JSON.stringify(current));
  if ($("kitMessage")) $("kitMessage").textContent = p.name + " added to your kit.";
  renderKit();
}

function quickView(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  alert(p.name + "\nPrice: " + money(p.price) + "\nRating: " + p.rating + "\nSpecial: " + p.feature);
}

function renderKit(){
  const box = $("kitList");
  if (!box) return;
  const kit = JSON.parse(localStorage.getItem("sportarena_kit") || "[]");
  if (!kit.length){
    box.innerHTML = '<p class="small">Your custom kit is empty. Add items from the shop.</p>';
    if ($("kitTotal")) $("kitTotal").textContent = money(0);
    return;
  }
  const total = kit.reduce((sum,p)=>sum+p.price,0);
  box.innerHTML = kit.map((p,i)=>`
    <div class="kit-item">
      <div><b>${i+1}. ${p.name}</b><div class="small">${p.feature}</div></div>
      <div>${money(p.price)}</div>
    </div>
  `).join("");
  if ($("kitTotal")) $("kitTotal").textContent = money(total);
}

function clearKit(){
  localStorage.removeItem("sportarena_kit");
  renderKit();
}

function renderCompare(){
  const left = PRODUCTS.find(p => p.id === state.compareLeft);
  const right = PRODUCTS.find(p => p.id === state.compareRight);
  if (!left || !right || !$("compareTable")) return;

  $("leftSelect").value = left.id;
  $("rightSelect").value = right.id;

  $("compareTable").innerHTML = `
    <tr><th>Feature</th><th>${left.name}</th><th>${right.name}</th></tr>
    <tr><td>Category</td><td>${left.category}</td><td>${right.category}</td></tr>
    <tr><td>Price</td><td>${money(left.price)}</td><td>${money(right.price)}</td></tr>
    <tr><td>Rating</td><td>★ ${left.rating}</td><td>★ ${right.rating}</td></tr>
    <tr><td>Best For</td><td>${left.level}</td><td>${right.level}</td></tr>
    <tr><td>Special Feature</td><td>${left.feature}</td><td>${right.feature}</td></tr>
  `;
}

function bindCompare(){
  const l = $("leftSelect"), r = $("rightSelect");
  if (!l || !r) return;
  l.innerHTML = PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
  r.innerHTML = PRODUCTS.map(p => `<option value="${p.id}">${p.name}</option>`).join("");
  l.value = state.compareLeft;
  r.value = state.compareRight;
  l.addEventListener("change", ()=>{ state.compareLeft = Number(l.value); renderCompare(); });
  r.addEventListener("change", ()=>{ state.compareRight = Number(r.value); renderCompare(); });
  renderCompare();
}

function renderEquipmentOptions(){
  const sport = $("quizSport").value;
  const equipment = $("quizEquipment");
  if (!equipment) return;
  equipment.innerHTML = EQUIPMENT_OPTIONS[sport].map(item =>
    `<option value="${item.value}">${item.label}</option>`
  ).join("");
}

function getQuizSuggestion(){
  const sport = $("quizSport").value;
  const equipment = $("quizEquipment").value;
  const experience = $("quizExperience").value;
  const budget = Number($("quizBudget").value);

  let matches = PRODUCTS.filter(p => p.sport === sport);
  if (equipment !== "all") {
    matches = matches.filter(p => p.equipment === equipment);
  }

  if (experience !== "all") {
    matches = matches.filter(p => p.level === experience || p.level === "All");
  }

  const withinBudget = matches
    .filter(p => p.price <= budget)
    .sort((a, b) => b.rating - a.rating || b.price - a.price);

  if (!withinBudget.length) {
    state.lastQuizItem = null;
    $("quizResult").innerHTML = "<div class='warn'>No gear found in this budget.</div>";
    const addBtn = $("quizAddBtn");
    if (addBtn) addBtn.style.display = "none";
    return;
  }

  const top = withinBudget[0];
  const others = withinBudget.slice(1, 3);
  state.lastQuizItem = top;

  $("quizResult").innerHTML =
    "<div class='notice'><b>Best choice for " + (experience === "all" ? "any experience" : experience) + " under " + money(budget) + ":</b><br>" +
    "<b>" + top.name + "</b><br>" +
    "<span class='small'>Price: " + money(top.price) + " | Rating: ★ " + top.rating + " | " + top.feature + "</span>" +
    (others.length ? "<br><br><b>Other options:</b><br>" + others.map(p =>
      "<div style='margin-bottom:10px;'><b>" + p.name + "</b><br><span class='small'>" + money(p.price) + " | ★ " + p.rating + " | " + p.feature + "</span></div>"
    ).join("") : "") +
    "</div>";

  const addBtn = $("quizAddBtn");
  if (addBtn) {
    addBtn.style.display = "inline-block";
    addBtn.onclick = function () {
      if (!state.lastQuizItem) return;
      addToKit(state.lastQuizItem.id);
      if ($("kitMessage")) $("kitMessage").textContent = state.lastQuizItem.name + " added from Gear Finder.";
    };
  }
}


function setActiveAuth(name) {
  const tabs = document.querySelectorAll(".auth-tab");
  const panels = document.querySelectorAll(".auth-panel");
  for (const t of tabs) {
    if (t.getAttribute("data-form") === name) t.classList.add("active");
    else t.classList.remove("active");
  }
  for (const p of panels) {
    if (p.id === name + "Form") p.classList.add("active");
    else p.classList.remove("active");
  }
}

function showAuthMessage(msg) {
  const box = $("authMessage");
  if (box) box.textContent = msg;
}

function validateEmail(email) {
  return email.indexOf("@") !== -1 && email.indexOf(".") !== -1;
}

function handleLogin() {
  const email = $("loginEmail").value.trim();
  const pass = $("loginPass").value.trim();

  if (email === "" || pass === "") {
    showAuthMessage("Please fill both login fields.");
    console.warn("Login validation failed: empty fields");
    return;
  }
  if (!validateEmail(email)) {
    showAuthMessage("Enter a valid email.");
    console.error("Login validation failed: invalid email");
    return;
  }
  if (pass.length < 6) {
    showAuthMessage("Password must be at least 6 characters.");
    console.error("Login validation failed: short password");
    return;
  }

  console.log("Login form data:", { email: email, passwordLength: pass.length });
  showAuthMessage("Login successful (demo).");
  alert("Login successful (demo).");
}

function handleSignup() {
  const name = $("signupName").value.trim();
  const email = $("signupEmail").value.trim();
  const pass = $("signupPass").value.trim();

  if (name === "" || email === "" || pass === "") {
    showAuthMessage("Please fill all sign up fields.");
    console.warn("Signup validation failed: empty fields");
    return;
  }
  if (name.length < 3) {
    showAuthMessage("Name should be at least 3 letters.");
    console.warn("Signup validation failed: short name");
    return;
  }
  if (!validateEmail(email)) {
    showAuthMessage("Enter a valid email.");
    console.error("Signup validation failed: invalid email");
    return;
  }
  if (pass.length < 6) {
    showAuthMessage("Password must be at least 6 characters.");
    console.error("Signup validation failed: short password");
    return;
  }

  const preview = [
    { field: "Name", value: name },
    { field: "Email", value: email },
    { field: "Password Length", value: pass.length }
  ];
  console.table(preview);
  console.log("Signup data:", { name: name, email: email, passwordLength: pass.length });
  showAuthMessage("Account created successfully (demo).");
  alert("Sign up successful (demo).");
}

function handleForgot() {
  const email = $("forgotEmail").value.trim();

  if (email === "") {
    showAuthMessage("Please enter your email.");
    console.warn("Forgot password validation failed: empty email");
    return;
  }
  if (!validateEmail(email)) {
    showAuthMessage("Enter a valid email.");
    console.error("Forgot password validation failed: invalid email");
    return;
  }

  console.log("Forgot password email:", email);
  showAuthMessage("Reset link sent (demo).");
  alert("Reset link sent (demo).");
}

function init(){
  setActiveNav();

  const ham = $("hamburger");
  if (ham) ham.addEventListener("click", toggleMenu);

  renderHomeHighlights();
  renderProducts();
  renderProducts(PRODUCTS.filter(p => p.sport === "hockey"), "hockeyGrid");
  bindFilterButtons();
  renderKit();
  bindCompare();

  const sport = $("quizSport");
  const quizBtn = $("quizBtn");
  const clearBtn = $("clearKitBtn");
  const resetBtn = $("resetKitBtn");
  const checkoutBtn = $("checkoutBtn");

  if (sport) {
    renderEquipmentOptions();
    sport.addEventListener("change", () => {
      renderEquipmentOptions();
      const result = $("quizResult");
      if (result) result.innerHTML = "";
      const addBtn = $("quizAddBtn");
      if (addBtn) addBtn.style.display = "none";
      state.lastQuizItem = null;
    });
  }

  if ($("quizEquipment")) {
    $("quizEquipment").addEventListener("change", () => {
      const result = $("quizResult");
      if (result) result.innerHTML = "";
      const addBtn = $("quizAddBtn");
      if (addBtn) addBtn.style.display = "none";
      state.lastQuizItem = null;
    });
  }

  if ($("quizExperience")) {
    $("quizExperience").addEventListener("change", () => {
      const result = $("quizResult");
      if (result) result.innerHTML = "";
      const addBtn = $("quizAddBtn");
      if (addBtn) addBtn.style.display = "none";
      state.lastQuizItem = null;
    });
  }

  if (quizBtn) quizBtn.addEventListener("click", getQuizSuggestion);
  if (clearBtn) clearBtn.addEventListener("click", clearKit);
  if (resetBtn) resetBtn.addEventListener("click", ()=>{ localStorage.removeItem("sportarena_kit"); renderKit(); });
  if (checkoutBtn) checkoutBtn.addEventListener("click", ()=>{
    const kit = JSON.parse(localStorage.getItem("sportarena_kit") || "[]");
    alert(kit.length ? "Checkout total: " + money(kit.reduce((s,p)=>s+p.price,0)) : "Your kit is empty.");
  });

  const authTabs = document.querySelectorAll(".auth-tab");
  for (const tab of authTabs) {
    tab.addEventListener("click", function () {
      setActiveAuth(this.getAttribute("data-form"));
      showAuthMessage("Form switched.");
    });
  }

  if ($("loginBtn")) $("loginBtn").addEventListener("click", handleLogin);
  if ($("signupBtn")) $("signupBtn").addEventListener("click", handleSignup);
  if ($("forgotBtn")) $("forgotBtn").addEventListener("click", handleForgot);
  if ($("authMessage")) showAuthMessage("Choose a form above.");
}
document.addEventListener("DOMContentLoaded", init);
