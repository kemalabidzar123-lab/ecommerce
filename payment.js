// Layout payment gateway. Muat SETELAH script.js
(() => {
  const NOMOR_WA = "6281234567890"; // ganti dengan nomor asli
  const metode = {
    "QRIS": [["qris", "QRIS (semua e-wallet dan m-banking)"]],
    "Virtual Account": [["va_bca", "BCA"], ["va_bni", "BNI"], ["va_mandiri", "Mandiri"]],
    "E-Wallet": [["gopay", "GoPay"], ["ovo", "OVO"], ["dana", "DANA"]],
    "Di tempat": [["kasir", "Bayar di kasir"]]
  };
  const rp = n => "Rp " + n.toLocaleString("id-ID");
  let order, timer;

  const el = document.createElement("div");
  el.className = "pay";
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-label", "Pembayaran");
  el.innerHTML = `<div class="pay-wrap">
    <div class="pay-head"><h2>Pembayaran</h2><button type="button" id="pay-tutup">Tutup</button></div>
    <form id="pay-form" class="pay-grid" novalidate>
      <div>
        <section class="pay-box">
          <h3>Data pemesan</h3>
          <input class="pay-input" name="nama" placeholder="Nama" aria-label="Nama" autocomplete="name">
          <input class="pay-input" name="wa" placeholder="Nomor WhatsApp" aria-label="Nomor WhatsApp" inputmode="tel" autocomplete="tel">
          <select class="pay-input" name="tipe" aria-label="Tipe pesanan">
            <option>Makan di tempat</option><option>Bawa pulang</option>
          </select>
        </section>
        <section class="pay-box">
          <h3>Metode pembayaran</h3>
          ${Object.entries(metode).map(([grup, list]) => `<fieldset><legend>${grup}</legend>${
            list.map(([id, label]) => `<label class="opsi"><input type="radio" name="metode" value="${id}" data-label="${label}">${label}</label>`).join("")
          }</fieldset>`).join("")}
        </section>
      </div>
      <section class="pay-box">
        <h3>Ringkasan pesanan</h3>
        <div id="pay-items"></div>
        <div class="pay-row total"><span>Total</span><span id="pay-total"></span></div>
        <p class="pay-error" id="pay-error" role="alert"></p>
        <button type="submit" class="utama">Bayar sekarang</button>
      </section>
    </form>
    <div id="pay-status" class="pay-box pay-status" hidden></div>
  </div>`;
  document.body.appendChild(el);

  const $ = s => el.querySelector(s);
  const form = $("#pay-form"), status = $("#pay-status");

  function tutup() {
    clearInterval(timer);
    el.classList.remove("buka");
    document.body.style.overflow = "";
  }
  $("#pay-tutup").onclick = tutup;

  // Menggantikan checkout() lama di script.js
  window.checkout = () => {
    if (!cartItems.length) return alert("Keranjang masih kosong");
    clearInterval(timer);
    document.getElementById("cart-box").style.display = "none";
    $("#pay-items").innerHTML = cartItems.map(i => `<div class="pay-row"><span>${i.name}</span><span>${rp(i.price)}</span></div>`).join("");
    $("#pay-total").textContent = rp(cartItems.reduce((t, i) => t + i.price, 0));
    $("#pay-error").textContent = "";
    form.hidden = false;
    status.hidden = true;
    el.classList.add("buka");
    document.body.style.overflow = "hidden";
  };

  form.onsubmit = e => {
    e.preventDefault();
    const d = new FormData(form);
    const nama = d.get("nama").trim(), wa = d.get("wa").replace(/[\s-]/g, "");
    const pilih = form.querySelector("[name=metode]:checked");
    const error = !nama ? "Isi nama dulu."
      : !/^(\+?62|0)8\d{7,12}$/.test(wa) ? "Isi nomor WhatsApp yang valid, contoh 081234567890."
      : !pilih ? "Pilih metode pembayaran." : "";
    $("#pay-error").textContent = error;
    if (error) return;

    order = {
      id: "LTN-" + Date.now().toString().slice(-8),
      nama, wa, tipe: d.get("tipe"),
      metode: pilih.value, label: pilih.dataset.label,
      items: cartItems.map(i => ({ ...i })),
      total: cartItems.reduce((t, i) => t + i.price, 0)
    };
    tampilInstruksi();
  };

  function tampilInstruksi() {
    // NANTI: panggil backend kamu di sini untuk membuat transaksi asli
    const kasir = order.metode === "kasir";
    const isi = kasir ? `<p>Tunjukkan nomor pesanan ini ke kasir.</p>`
      : order.metode === "qris" ? `<div class="pay-qr">Kode QR dari payment gateway tampil di sini</div>`
      : order.metode.startsWith("va_") ? `<p>Nomor Virtual Account ${order.label}</p><p class="angka">Belum tersedia</p>`
      : `<p>Kamu akan diarahkan ke aplikasi ${order.label}.</p>`;

    status.innerHTML = `<h3>Pesanan ${order.id}</h3>
      <p class="angka">${rp(order.total)}</p>${isi}
      ${kasir ? "" : `<p>Selesaikan dalam <b id="pay-waktu">15:00</b></p><p>Mode simulasi, belum ada uang yang ditarik.</p>`}
      <button type="button" class="utama" id="pay-kirim">Kirim pesanan via WhatsApp</button>`;
    form.hidden = true;
    status.hidden = false;
    el.scrollTop = 0;
    $("#pay-kirim").onclick = kirimWA;

    if (kasir) return;
    const batas = Date.now() + 15 * 60 * 1000;
    timer = setInterval(() => {
      const s = Math.max(0, Math.round((batas - Date.now()) / 1000));
      $("#pay-waktu").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
      if (!s) {
        clearInterval(timer);
        status.innerHTML = `<h3>Waktu pembayaran habis</h3><p>Tutup halaman ini lalu pesan ulang dari keranjang.</p>`;
      }
    }, 1000);
  }

  function kirimWA() {
    const teks = [
      `Halo Latin Coffee and Brunch, pesanan ${order.id}`,
      `Nama: ${order.nama} (${order.wa})`,
      `Tipe: ${order.tipe}`,
      ...order.items.map(i => `- ${i.name}: ${rp(i.price)}`),
      `Total: ${rp(order.total)}`,
      `Metode: ${order.label} (belum dibayar)`
    ].join("\n");
    window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`);
    cartItems.length = 0;
    updateCart();
    form.reset();
    tutup();
  }
})();
