// ---------- Navigation ----------
function showPage(id){
  document.querySelectorAll("section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ---------- Product Data ----------
const products = [
  { name:"Smart Watch", price:1999, rating:4 },
  { name:"Wireless Earbuds", price:1499, rating:5 },
  { name:"Backpack", price:899, rating:4 },
  { name:"Keyboard", price:799, rating:3 },
  { name:"Running Shoes", price:1599, rating:5 }
];

// ---------- Display Products ----------
const productContainer = document.getElementById("productContainer");
function renderProducts(list){
  productContainer.innerHTML = "";
  list.forEach(p=>{
    const div = document.createElement("div");
    div.className="product";
    div.innerHTML=`<h4>${p.name}</h4><p>₹${p.price}</p><p>⭐ ${p.rating}</p>`;
    productContainer.appendChild(div);
  });
}
renderProducts(products);

// ---------- Search Filter ----------
document.getElementById("searchInput").addEventListener("input", e=>{
  const search = e.target.value.toLowerCase();
  const filtered = products.filter(p=>p.name.toLowerCase().includes(search));
  renderProducts(filtered);
});

// ---------- Contact Form ----------
document.getElementById("contactForm").addEventListener("submit", e=>{
  e.preventDefault();
  document.getElementById("formMsg").textContent="✅ Message sent successfully!";
  e.target.reset();
});

// ---------- Performance Optimization ----------
window.addEventListener("load",()=>{
  if("requestIdleCallback" in window){
    requestIdleCallback(()=>console.log("App optimized and ready!"));
  } else {
    setTimeout(()=>console.log("Optimized fallback"),500);
  }
});
