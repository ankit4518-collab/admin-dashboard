// Date
document.getElementById("dateText").innerText = new Date().toDateString();

// Sidebar mobile toggle + overlay
let menuBtn = document.getElementById("menuBtn");
let sidebar = document.getElementById("sidebar");
let overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

// Page switching
let navItems = document.querySelectorAll(".nav-item");
let pages = document.querySelectorAll(".page");

navItems.forEach((btn) => {
  btn.addEventListener("click", () => {
    navItems.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    let pageName = btn.getAttribute("data-page");
    pages.forEach((p) => p.classList.remove("active"));
    document.getElementById("page-" + pageName).classList.add("active");

    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });
});

// Modal open/close
let modal = document.getElementById("modal");
let openModalBtn = document.getElementById("openModalBtn");
let closeModalBtn = document.getElementById("closeModalBtn");

openModalBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

// USERS DATA
let users = [
  { name: "Ankit Kumar", email: "ankit.kumar@gmail.com", phone: "9876543210", role: "Admin" },
  { name: "Gulsan Yadav", email: "gulsan.yadav@gmail.com", phone: "9123456701", role: "Editor" },
  { name: "Piyush Raj", email: "piyush.raj@gmail.com", phone: "9988776611", role: "User" },
  { name: "Rahul Singh", email: "rahul.singh@gmail.com", phone: "9012345678", role: "User" },
  { name: "Neha Sharma", email: "neha.sharma@gmail.com", phone: "9090909090", role: "Editor" }
];

// FINAL PRODUCTS DATA
let products = [
  { name: "Parle-G", brand: "Parle", category: "Tea Biscuit", mrp: 10, selling: 9, stock: 320 },
  { name: "Marie Gold", brand: "Britannia", category: "Tea Biscuit", mrp: 25, selling: 22, stock: 180 },
  { name: "Good Day", brand: "Britannia", category: "Butter Biscuit", mrp: 20, selling: 18, stock: 210 },
  { name: "Oreo Vanilla", brand: "Cadbury", category: "Cream Biscuit", mrp: 30, selling: 28, stock: 140 },
  { name: "Hide & Seek", brand: "Parle", category: "Chocolate Biscuit", mrp: 35, selling: 32, stock: 90 },
  { name: "Bourbon", brand: "Britannia", category: "Chocolate Biscuit", mrp: 30, selling: 27, stock: 45 },
  { name: "50-50", brand: "Britannia", category: "Salt Biscuit", mrp: 10, selling: 9, stock: 25 },
  { name: "Tiger Crunch", brand: "Britannia", category: "Tea Biscuit", mrp: 10, selling: 9, stock: 60 }
];

// REPORTS DATA
let salesReports = [
  { product: "Parle-G", sold: 120, revenue: 120 * 10 },
  { product: "Oreo Vanilla", sold: 65, revenue: 65 * 30 },
  { product: "Good Day", sold: 80, revenue: 80 * 20 },
  { product: "Hide & Seek", sold: 40, revenue: 40 * 35 },
  { product: "Marie Gold", sold: 55, revenue: 55 * 25 }
];

// Dashboard elements
let totalUsers = document.getElementById("totalUsers");
let revenue = document.getElementById("revenue");
let orders = document.getElementById("orders");
let userTableBody = document.getElementById("userTableBody");

// Update dashboard cards
function updateDashboard() {
  totalUsers.innerText = users.length;

  let totalRevenue = salesReports.reduce((sum, item) => sum + item.revenue, 0);
  revenue.innerText = "₹" + totalRevenue;

  let totalOrders = salesReports.reduce((sum, item) => sum + item.sold, 0);
  orders.innerText = totalOrders;
}

// Dashboard table render
function renderDashboardTable(filterText = "") {
  userTableBody.innerHTML = "";

  let filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(filterText.toLowerCase()) ||
    u.email.toLowerCase().includes(filterText.toLowerCase()) ||
    u.phone.includes(filterText) ||
    u.role.toLowerCase().includes(filterText.toLowerCase())
  );

  filteredUsers.forEach((user, index) => {
    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.phone}</td>
      <td>${user.role}</td>
      <td><button class="delete-btn" onclick="deleteUser(${index})">Delete</button></td>
    `;

    userTableBody.appendChild(tr);
  });

  updateDashboard();
}

// Delete user
function deleteUser(index) {
  users.splice(index, 1);
  renderDashboardTable(document.getElementById("searchInput").value);
  renderUsersPage();
}

// USERS PAGE render
function renderUsersPage(filterText = "") {
  let usersPageTable = document.getElementById("usersPageTable");
  usersPageTable.innerHTML = "";

  let filtered = users.filter(u =>
    u.name.toLowerCase().includes(filterText.toLowerCase()) ||
    u.email.toLowerCase().includes(filterText.toLowerCase()) ||
    u.phone.includes(filterText) ||
    u.role.toLowerCase().includes(filterText.toLowerCase())
  );

  filtered.forEach((u, i) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td>${u.phone}</td>
      <td>${u.role}</td>
    `;
    usersPageTable.appendChild(tr);
  });
}

// PRODUCTS PAGE render
function renderProductsPage(filterText = "") {
  let productsTable = document.getElementById("productsTable");
  productsTable.innerHTML = "";

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(filterText.toLowerCase()) ||
    p.brand.toLowerCase().includes(filterText.toLowerCase()) ||
    p.category.toLowerCase().includes(filterText.toLowerCase())
  );

  filtered.forEach((p, i) => {
    let profit = p.selling - p.mrp;

    let status = "In Stock";
    if (p.stock <= 30) status = "Low Stock";
    if (p.stock <= 10) status = "Out Soon";

    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${p.name}</td>
      <td>${p.brand}</td>
      <td>${p.category}</td>
      <td>₹${p.mrp}</td>
      <td>₹${p.selling}</td>
      <td>₹${profit}</td>
      <td>${p.stock}</td>
      <td><span class="status ${status.replace(" ", "-").toLowerCase()}">${status}</span></td>
    `;
    productsTable.appendChild(tr);
  });
}

// REPORTS PAGE render
function renderReportsPage() {
  document.getElementById("totalProducts").innerText = products.length;

  let totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  document.getElementById("totalStock").innerText = totalStock;

  let best = salesReports.reduce((prev, curr) => (curr.sold > prev.sold ? curr : prev));
  document.getElementById("bestProduct").innerText = best.product;

  let reportsTable = document.getElementById("reportsTable");
  reportsTable.innerHTML = "";

  salesReports.forEach((r, i) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${r.product}</td>
      <td>${r.sold}</td>
      <td>₹${r.revenue}</td>
    `;
    reportsTable.appendChild(tr);
  });

  updateDashboard();
}

// Add user form
let userForm = document.getElementById("userForm");

userForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let role = document.getElementById("role").value;

  users.push({ name, email, phone, role });

  userForm.reset();
  modal.style.display = "none";

  renderDashboardTable();
  renderUsersPage();
});

// Search events
document.getElementById("searchInput").addEventListener("input", (e) => {
  renderDashboardTable(e.target.value);
});

document.getElementById("userSearch").addEventListener("input", (e) => {
  renderUsersPage(e.target.value);
});

document.getElementById("productSearch").addEventListener("input", (e) => {
  renderProductsPage(e.target.value);
});

// SETTINGS PAGE
let toast = document.getElementById("toast");

function showToast(text){
  toast.innerText = text;
  toast.style.display = "block";
  setTimeout(() => {
    toast.style.display = "none";
  }, 2000);
}

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Profile Saved ✅");
});

document.getElementById("passwordForm").addEventListener("submit", (e) => {
  e.preventDefault();

  let newPass = document.getElementById("newPass").value;
  let confirmPass = document.getElementById("confirmPass").value;

  if(newPass === "" || confirmPass === ""){
    showToast("Fill all password fields ❌");
    return;
  }

  if(newPass !== confirmPass){
    showToast("Password not match ❌");
    return;
  }

  showToast("Password Updated ✅");
  e.target.reset();
});

document.getElementById("themeToggle").addEventListener("change", (e) => {
  if(e.target.checked){
    showToast("Dark Mode Enabled 🌙");
  }else{
    showToast("Light Mode Enabled ☀️");
  }
});

document.getElementById("saveNotificationBtn").addEventListener("click", () => {
  showToast("Notifications Saved ✅");
});

// Init
renderDashboardTable();
renderUsersPage();
renderProductsPage();
renderReportsPage();





