// ========== DATA MENU ==========
const MENU = [
    { id:1,  nama:"Americano",      harga:15000, cat:"kopi",    img:"img/americano.jpeg",    emoji:"☕" },
    { id:2,  nama:"Caffe Latte",    harga:20000, cat:"kopi",    img:"img/latte.jpeg",        emoji:"☕" },
    { id:3,  nama:"Cappuccino",     harga:20000, cat:"kopi",    img:"img/cappuccino.jpeg",   emoji:"☕" },
    { id:4,  nama:"Caramel Macchiato",harga:23000,cat:"kopi",   img:"img/macchiato.jpeg",    emoji:"☕" },
    { id:5,  nama:"Vietnam Drip",   harga:18000, cat:"kopi",    img:"img/vietnam-drip.jpeg", emoji:"☕" },
    { id:6,  nama:"Espresso",       harga:12000, cat:"kopi",    img:"img/espresso.jpeg",     emoji:"☕" },
    { id:7,  nama:"Mocha",          harga:22000, cat:"kopi",    img:"img/macchiato.jpeg",        emoji:"☕" },
    { id:8,  nama:"Affogato",       harga:25000, cat:"kopi",    img:"img/affogato.jpeg",     emoji:"🍨" },
    { id:9,  nama:"Matcha Latte",   harga:22000, cat:"nonkopi", img:"img/matcha.jpeg",       emoji:"🍵" },
    { id:10, nama:"Chocolate",      harga:20000, cat:"nonkopi", img:"img/chocolate.jpeg",    emoji:"🍫" },
    { id:11, nama:"Taro Latte",     harga:22000, cat:"nonkopi", img:"img/taro.jpeg",         emoji:"🟣" },
    { id:12, nama:"Red Velvet",     harga:23000, cat:"nonkopi", img:"img/redvelvet.jpeg",    emoji:"❤️" },
    { id:13, nama:"Thai Tea",       harga:18000, cat:"nonkopi", img:"img/thaitea.jpeg",      emoji:"🧋" },
    { id:14, nama:"Lemon Tea",      harga:15000, cat:"nonkopi", img:"img/lemontea.jpeg",     emoji:"🍋" },
    { id:15, nama:"Croissant",      harga:18000, cat:"makanan", img:"img/croissant.jpeg",    emoji:"🥐" },
    { id:16, nama:"French Fries",   harga:15000, cat:"makanan", img:"img/fries.jpeg",        emoji:"🍟" },
    { id:17, nama:"Donat",          harga:12000, cat:"makanan", img:"img/donat.jpeg",        emoji:"🍩" },
    { id:18, nama:"Roti Bakar",     harga:16000, cat:"makanan", img:"img/rotibakar.jpeg",    emoji:"🍞" },
    { id:19, nama:"Pisang Goreng",  harga:14000, cat:"makanan", img:"img/pisanggoreng.jpg", emoji:"🍌" },
    { id:20, nama:"Nasi Goreng",    harga:20000, cat:"makanan", img:"img/nasigoreng.jpeg",   emoji:"🍳" },
];

// ========== STATE ==========
let keranjang = {};
let filterAktif = "semua";

// ========== FORMAT ==========
function rp(n) { return "Rp " + n.toLocaleString("id-ID"); }

// ========== RENDER MENU ==========
function tampilkanMenu() {
    const grid = document.getElementById("menuGrid");
    const items = filterAktif === "semua" ? MENU : MENU.filter(m => m.cat === filterAktif);
    grid.innerHTML = items.map(m => {
        const qty = keranjang[m.id] || 0;
        const catClass = m.cat === "kopi" ? "cat-kopi" : m.cat === "nonkopi" ? "cat-nonkopi" : "cat-makanan";
        const catLabel = m.cat === "kopi" ? "Kopi" : m.cat === "nonkopi" ? "Non-Kopi" : "Makanan";
        const qtyActive = qty > 0 ? "qty-active" : "";
        return `
        <div class="menu-card" data-cat="${m.cat}">
            <div class="mc-visual">
                <img src="${m.img}" alt="${m.nama}" loading="lazy" onerror="this.style.display='none';this.parentElement.querySelector('.mc-emoji').style.display='flex'">
                <div class="mc-emoji" style="display:none">${m.emoji}</div>
                <div class="mc-overlay"></div>
                <span class="mc-cat ${catClass}">${catLabel}</span>
                ${qty > 0 ? `<span class="mc-badge">${qty}</span>` : ""}
            </div>
            <div class="mc-body">
                <div class="mc-info">
                    <div class="mc-name">${m.nama}</div>
                    <div class="mc-price">${rp(m.harga)}</div>
                </div>
                <div class="mc-actions ${qtyActive}">
                    ${qty > 0 ? `<button class="mc-btn mc-minus" onclick="ubah(${m.id},-1)">−</button>
                    <span class="mc-qty">${qty}</span>` : ""}
                    <button class="mc-btn mc-plus" onclick="ubah(${m.id},1)">+</button>
                </div>
            </div>
        </div>`;
    }).join("");
}

// ========== FILTER ==========
function filter(cat) {
    filterAktif = cat;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    event.target.classList.add("active");
    tampilkanMenu();
}

// ========== KERANJANG ==========
function ubah(id, delta) {
    const qty = (keranjang[id] || 0) + delta;
    if (qty <= 0) delete keranjang[id]; else keranjang[id] = qty;
    tampilkanMenu();
    renderCart();
}

function totalHarga() {
    return Object.entries(keranjang).reduce((t, [id, qty]) => {
        const item = MENU.find(m => m.id == id);
        return t + (item ? item.harga * qty : 0);
    }, 0);
}

function totalItem() {
    return Object.values(keranjang).reduce((a, b) => a + b, 0);
}

function renderCart() {
    const el = document.getElementById("cartItems");
    const entries = Object.entries(keranjang);
    document.getElementById("fabCount").textContent = totalItem();

    if (entries.length === 0) {
        el.innerHTML = '<div class="cart-empty"><span>🛒</span>Keranjang kosong</div>';
        document.getElementById("cartTotal").textContent = "Rp 0";
        return;
    }

    el.innerHTML = entries.map(([id, qty]) => {
        const m = MENU.find(x => x.id == id);
        return `<div class="ci">
            <div><div class="ci-name">${m.nama}</div><div class="ci-qty">${qty}x · ${rp(m.harga)}</div></div>
            <div class="ci-price">${rp(m.harga * qty)}</div>
        </div>`;
    }).join("");

    document.getElementById("cartTotal").textContent = rp(totalHarga());
}

// ========== TOGGLE ==========
function toggleCart() {
    document.getElementById("cartOverlay").classList.toggle("open");
    document.getElementById("cartPanel").classList.toggle("open");
}

function toggleNav() {
    document.getElementById("navLinks").classList.toggle("open");
}

// ========== FORM ==========
function showForm() {
    if (totalItem() === 0) return alert("Keranjang masih kosong!");
    toggleCart();
    document.getElementById("formBg").classList.add("open");
    document.getElementById("formModal").classList.add("open");
}

function closeForm() {
    document.getElementById("formBg").classList.remove("open");
    document.getElementById("formModal").classList.remove("open");
}

// ========== SUBMIT KE FIREBASE ==========
let lastOrderKey = null;

function submitOrder(e) {
    e.preventDefault();
    const nama = document.getElementById("fNama").value.trim();
    const meja = document.getElementById("fMeja").value.trim();
    const catatan = document.getElementById("fCatatan").value.trim();
    const totalBayar = totalHarga();

    const items = Object.entries(keranjang).map(([id, qty]) => {
        const m = MENU.find(x => x.id == id);
        return { nama: m.nama, harga: m.harga, qty };
    });

    const pesanan = {
        id: "ORD-" + Date.now().toString(36).toUpperCase(),
        waktu: new Date().toLocaleString("id-ID"),
        timestamp: Date.now(),
        nama, meja, catatan, items,
        total: totalBayar,
        status: "baru",
        pembayaran: "belum"
    };

    // Kirim ke Firebase Realtime Database
    db.ref("pesanan").push(pesanan).then((ref) => {
        lastOrderKey = ref.key;
        keranjang = {};
        document.getElementById("orderForm").reset();
        closeForm();
        tampilkanMenu();
        renderCart();

        // Tampilkan modal pembayaran QRIS
        showPayment(totalBayar);
    }).catch(err => {
        alert("Gagal mengirim pesanan. Coba lagi.");
        console.error(err);
    });
}

// ========== PEMBAYARAN QRIS ==========
function showPayment(total) {
    document.getElementById("payTotal").textContent = rp(total);
    document.getElementById("payStatus").className = "pay-status waiting";
    document.getElementById("payStatus").innerHTML = '<span class="pay-icon">⏳</span><span>Menunggu Pembayaran</span>';
    document.getElementById("payBg").classList.add("open");
    document.getElementById("payModal").classList.add("open");
}

function closePayment() {
    document.getElementById("payBg").classList.remove("open");
    document.getElementById("payModal").classList.remove("open");
}

function konfirmasiBayar() {
    if (!lastOrderKey) return;
    // Update status pembayaran di Firebase
    db.ref("pesanan/" + lastOrderKey).update({ pembayaran: "lunas" }).then(() => {
        document.getElementById("payStatus").className = "pay-status paid";
        document.getElementById("payStatus").innerHTML = '<span class="pay-icon">✅</span><span>Pembayaran Berhasil!</span>';

        // Sembunyikan tombol
        document.querySelector(".pay-buttons").style.display = "none";
        document.querySelector(".pay-instruction").textContent = "Terima kasih! Pesanan Anda sedang diproses.";

        // Tampilkan notifikasi
        const notif = document.getElementById("notif");
        notif.textContent = "✅ Pembayaran berhasil! Pesanan sedang diproses.";
        notif.classList.add("show");
        setTimeout(() => { notif.classList.remove("show"); notif.textContent = "✅ Pesanan berhasil dikirim!"; }, 3000);

        // Tutup modal setelah 2.5 detik
        setTimeout(() => closePayment(), 2500);
    });
}

// ========== INIT ==========
tampilkanMenu();
renderCart();
