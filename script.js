const categories = [
  { id:"latin-energy", name:"⚡ Latin Energy Series" },
  { id:"black", name:"🖤 Black Series" },
  { id:"non-coffee", name:"🍵 Non Coffee" },
  { id:"mocktail", name:"🍹 Mocktail" },
  { id:"brunch", name:"🥟 Brunch" },
];

const products = [
  { name:"Latin Energy Kopi Susu", best:true, cat:"latin-energy", desc:"Es kopi susu signature Latin, creamy dan nendang.", price:18000, img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
  { name:"Latin Caramel Energy", best:true, cat:"latin-energy", desc:"Kopi susu karamel, manisnya pas.", price:23000, img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" },
  { name:"Latin Hazelnut Energy", best:true, cat:"latin-energy", desc:"Kopi susu hazelnut favorit pelanggan.", price:23000, img:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500" },

  { name:"Americano Black", cat:"black", desc:"Hitam, bold, tanpa gula tambahan.", price:15000, img:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" },
  { name:"Espresso Black", best:true, cat:"black", desc:"Double shot buat yang butuh melek.", price:12000, img:"https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500" },
  { name:"Cold Brew Black", cat:"black", desc:"Diseduh dingin 12 jam, smooth banget.", price:20000, img:"https://images.unsplash.com/photo-1517959105821-eaf2591984ca?w=500" },

  { name:"Matcha Latte", best:true, cat:"non-coffee", desc:"Matcha premium dengan susu segar.", price:22000, img:"https://images.unsplash.com/photo-1536013455962-2b7a5c2b8e0f?w=500" },
  { name:"Red Velvet", best:true, cat:"non-coffee", desc:"Manis, creamy, warna cantik.", price:20000, img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
  { name:"Coklat Latin", best:true, cat:"non-coffee", desc:"Coklat pekat, gak bikin enek.", price:18000, img:"https://images.unsplash.com/photo-1542990253-a781e04c0082?w=500" },

  { name:"Blue Ocean", best:true, cat:"mocktail", desc:"Seger biru-biru kayak laut.", price:20000, img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=500" },
  { name:"Virgin Mojito", best:true, cat:"mocktail", desc:"Mint dan lemon, super fresh.", price:20000, img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500" },

  { name:"Dimsum Ayam (4 pcs)", cat:"brunch", desc:"Dimsum ayam juicy plus saus sambal.", price:18000, img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500" },
  { name:"Pao Salted Egg", best:true, cat:"brunch", desc:"Pao lembut isi telur asin lumer.", price:12000, img:"https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500" },
  { name:"Pao Taro", best:true, cat:"brunch", desc:"Pao taro manis lembut.", price:10000, img:"https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500" },
  { name:"Pao Ayam", best:true, cat:"brunch", desc:"Pao isi ayam gurih.", price:10000, img:"https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500" },
  { name:"Nasi Ayam Sambal Matah", best:true, cat:"brunch", desc:"Ayam crispy sambal matah segar.", sizes:{Reguler:20000,Large:28000}, img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
  { name:"Nasi Ayam Sambal Merah", best:true, cat:"brunch", desc:"Pedas nampol sambal merah.", sizes:{Reguler:18000,Large:26000}, img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
  { name:"Nasi Ayam Sambal Hijau", best:true, cat:"brunch", desc:"Sambal hijau gurih pedas.", sizes:{Reguler:18000,Large:26000}, img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=5₀₀" }
  
];

let cartItems = [];
let kategoriAktif = "all";

const katBox = document.getElementById("kategori");
katBox.innerHTML = `<button class="active" onclick="filterMenu('all',this)">Semua</button>` +
  categories.map(c => `<button onclick="filterMenu('${c.id}',this)">${c.name}</button>`).join("");

function render() {
  const kata = document.getElementById("search").value.toLowerCase();
  const container = document.getElementById("menu-container");
  let ada = false;
  container.innerHTML = "";

  categories.forEach(cat => {
    if (kategoriAktif !== "all" && kategoriAktif !== cat.id) return;
    const items = products.filter(p => p.cat === cat.id && p.name.toLowerCase().includes(kata));
    if (!items.length) return;
    ada = true;

    container.innerHTML += `<h2 class="section-title">${cat.name}</h2>` + items.map(p => {
      const i = products.indexOf(p);
      const price = p.sizes ? p.sizes.Reguler : p.price;
      const size = p.sizes ? `<select id="size-${i}"><option value="Reguler">Reguler - Rp ${p.sizes.Reguler.toLocaleString("id-ID")}</option><option value="Large">Large - Rp ${p.sizes.Large.toLocaleString("id-ID")}</option></select>` : "";
      return `<div class="menu-item">
  <div class="foto-wrap">
    <img src="${p.img}">
    ${p.best ? `<span class="stiker">⭐ BEST<br>SELLER</span>` : ""}
  </div>
        <div class="menu-info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <p class="price">Rp ${price.toLocaleString("id-ID")}</p>
          ${size}
        </div>
        <button class="btn-add" onclick="addToCart(${i})">+</button>
      </div>`;
    }).join("");
  });

  document.getElementById("kosong").style.display = ada ? "none" : "block";
}

function filterMenu(cat, btn) {
  kategoriAktif = cat;
  document.querySelectorAll(".kategori button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  render();
}
function searchMenu(){ render(); }

function addToCart(i){
  const p = products[i];
  let name = p.name, price = p.price;
  if(p.sizes){
    const s = document.getElementById("size-"+i).value;
    name += " ("+s+")"; price = p.sizes[s];
  }
  cartItems.push({name, price});
  updateCart();
}
function updateCart(){
  let total = 0;
  cartItems.forEach(item => total += item.price);
  document.getElementById("cart-count").innerText = cartItems.length;
  document.getElementById("cart-total").innerText = total.toLocaleString("id-ID");
  document.getElementById("cart-total-bar").innerText = total.toLocaleString("id-ID");
  document.getElementById("cart-bar").style.display = cartItems.length ? "flex" : "none";
  document.getElementById("cart-items").innerHTML = cartItems.length
    ? cartItems.map((item,i)=>`<div class="cart-item"><span>${item.name}<br>Rp ${item.price.toLocaleString("id-ID")}</span><button class="hapus" onclick="removeItem(${i})">✕</button></div>`).join("")
    : "Masih kosong";
}
function removeItem(i){ cartItems.splice(i,1); updateCart(); }
function toggleCart(){
  const b=document.getElementById("cart-box");
  b.style.display = b.style.display==="block" ? "none" : "block";
}
function checkout(){
  if(!cartItems.length) return alert("Keranjang kosong kang");
  let total=0, text="Halo Latin Coffee and Brunch, saya mau pesan:%0A";
  cartItems.forEach(item=>{ total+=item.price; text+=`- ${item.name} : Rp ${item.price.toLocaleString("id-ID")}%0A`; });
  text+=`%0ATotal: Rp ${total.toLocaleString("id-ID")}`;
  window.open("https://wa.me/6281234567890?text="+text);
}

let modeForm="login";
function openModal(mode){
  modeForm=mode;
  document.getElementById("nama").style.display = mode==="login" ? "none" : "block";
  document.getElementById("wa").style.display = mode==="member" ? "block" : "none";
  if(mode==="login"){ document.getElementById("modal-title").innerText="Masuk"; document.getElementById("modal-desc").innerText="Masuk ke akun Latin Coffee lo."; }
  if(mode==="register"){ document.getElementById("modal-title").innerText="Daftar Akun"; document.getElementById("modal-desc").innerText="Bikin akun biar pesan lebih cepet."; }
  if(mode==="member"){ document.getElementById("modal-title").innerText="⭐ Daftar Member"; document.getElementById("modal-desc").innerText="Benefit: diskon 10% semua menu, promo ulang tahun, info menu baru duluan."; }
  document.getElementById("modal").style.display="flex";
}
function closeModal(){ document.getElementById("modal").style.display="none"; }
function submitForm(){
  alert(modeForm==="member" ? "Selamat! Lo resmi jadi Member Latin Coffee 🎉" : "Berhasil! Selamat datang di Latin Coffee.");
  closeModal();
}

render();
// === SLIDER AUTO ===
let slideKe = 0;
const slidesEl = document.getElementById("slides");
const totalSlide = slidesEl.children.length;
const dotsEl = document.getElementById("dots");

for (let i = 0; i < totalSlide; i++) {
  const d = document.createElement("i");
  d.onclick = () => pindahSlide(i);
  dotsEl.appendChild(d);
}
function pindahSlide(i) {
  slideKe = i;
  slidesEl.style.transform = `translateX(-${slideKe * 100}%)`;
  [...dotsEl.children].forEach((d, x) => d.classList.toggle("active", x === slideKe));
}
pindahSlide(0);
setInterval(() => pindahSlide((slideKe + 1) % totalSlide), 3000);
// === PROMO BUNDLING ===
const bundles = [
  { name:"Paket Energy Brunch", desc:"Latin Energy Kopi Susu + Dimsum Ayam (4 pcs)", price:30000, coret:36000, img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700" },
  { name:"Paket Kenyang Latin", desc:"Nasi Ayam Sambal Matah Reguler + Americano Black", price:32000, coret:35000, img:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700" },
  { name:"Paket Ngemil Berdua", desc:"Pao Salted Egg + Pao Taro + Matcha Latte", price:38000, coret:44000, img:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=700" },
  { name:"Paket Seger Sore", desc:"Blue Ocean Mocktail + Dimsum Ayam (4 pcs)", price:33000, coret:38000, img:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700" },
];

const track = document.getElementById("bundle-track");
// digandain 2x biar slide-nya nyambung terus gak putus
track.innerHTML = [...bundles, ...bundles].map((b, i) => `
  <div class="bundle-card">
    <img src="${b.img}">
    <h3>${b.name}</h3>
    <p>${b.desc}</p>
    <div class="bundle-price"><s>Rp ${b.coret.toLocaleString("id-ID")}</s><b>Rp ${b.price.toLocaleString("id-ID")}</b></div>
    <button class="btn-bundle" onclick="addBundle(${i % bundles.length})">Ambil Promo Ini</button>
  </div>
`).join("");

function addBundle(i) {
  const b = bundles[i];
  cartItems.push({ name: "🎁 " + b.name, price: b.price });
  updateCart();
  alert(b.name + " masuk keranjang! Hemat Rp " + (b.coret - b.price).toLocaleString("id-ID"));
}