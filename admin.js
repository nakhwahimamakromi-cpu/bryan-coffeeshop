// ========== PASSWORD ADMIN ==========
// GANTI PASSWORD DI SINI 👇
const ADMIN_PASSWORD = "bryan2024";

function login(e) {
    e.preventDefault();
    const pass = document.getElementById("passInput").value;
    if (pass === ADMIN_PASSWORD) {
        sessionStorage.setItem("bryan_admin", "true");
        showAdmin();
    } else {
        document.getElementById("loginError").classList.add("show");
        setTimeout(() => document.getElementById("loginError").classList.remove("show"), 2000);
    }
}

function showAdmin() {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("adminWrap").style.display = "flex";
    muatPesanan();
}

function logout() {
    sessionStorage.removeItem("bryan_admin");
    location.reload();
}

if (sessionStorage.getItem("bryan_admin") === "true") {
    showAdmin();
}

// ========== MENU DATA ==========
const MENU = [
    { id:1,  nama:"Americano",      harga:15000, cat:"kopi",    img:"img/americano.jpg" },
    { id:2,  nama:"Caffe Latte",    harga:20000, cat:"kopi",    img:"img/latte.jpg" },
    { id:3,  nama:"Cappuccino",     harga:20000, cat:"kopi",    img:"img/cappuccino.jpg" },
    { id:4,  nama:"Caramel Macchiato",harga:23000,cat:"kopi",   img:"img/macchiato.jpg" },
    { id:5,  nama:"Vietnam Drip",   harga:18000, cat:"kopi",    img:"img/vietnam-drip.jpg" },
    { id:6,  nama:"Espresso",       harga:12000, cat:"kopi",    img:"img/espresso.jpg" },
    { id:7,  nama:"Mocha",          harga:22000, cat:"kopi",    img:"img/mocha.jpg" },
    { id:8,  nama:"Affogato",       harga:25000, cat:"kopi",    img:"img/affogato.jpg" },
    { id:9,  nama:"Matcha Latte",   harga:22000, cat:"nonkopi", img:"img/matcha.jpg" },
    { id:10, nama:"Chocolate",      harga:20000, cat:"nonkopi", img:"img/chocolate.jpg" },
    { id:11, nama:"Taro Latte",     harga:22000, cat:"nonkopi", img:"img/taro.jpg" },
    { id:12, nama:"Red Velvet",     harga:23000, cat:"nonkopi", img:"img/redvelvet.jpg" },
    { id:13, nama:"Thai Tea",       harga:18000, cat:"nonkopi", img:"img/thaitea.jpg" },
    { id:14, nama:"Lemon Tea",      harga:15000, cat:"nonkopi", img:"img/lemontea.jpg" },
    { id:15, nama:"Croissant",      harga:18000, cat:"makanan", img:"img/croissant.jpg" },
    { id:16, nama:"French Fries",   harga:15000, cat:"makanan", img:"img/fries.jpg" },
    { id:17, nama:"Donat",          harga:12000, cat:"makanan", img:"img/donat.jpg" },
    { id:18, nama:"Roti Bakar",     harga:16000, cat:"makanan", img:"img/rotibakar.jpg" },
    { id:19, nama:"Pisang Goreng",  harga:14000, cat:"makanan", img:"img/pisanggoreng.jpg" },
    { id:20, nama:"Nasi Goreng",    harga:20000, cat:"makanan", img:"img/nasigoreng.jpg" },
];

// ========== HELPERS ==========
function rp(n) { return "Rp " + n.toLocaleString("id-ID"); }

let semuaPesanan = [];

// ========== FIREBASE REALTIME LISTENER ==========
function muatPesanan() {
    db.ref("pesanan").orderByChild("timestamp").on("value", snapshot => {
        semuaPesanan = [];
        snapshot.forEach(child => {
            const p = child.val();
            p._key = child.key;
            semuaPesanan.unshift(p);
        });
        const activePage = document.querySelector(".page.active");
        if (activePage && activePage.id === "pg-dashboard") renderDashboard();
        if (activePage && activePage.id === "pg-pesanan") renderOrders();
    });
}

// ========== PAGES ==========
function showPage(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("pg-" + page).classList.add("active");
    document.querySelectorAll(".sb-link[data-page]").forEach(l => l.classList.remove("active"));
    const link = document.querySelector(`.sb-link[data-page="${page}"]`);
    if (link) link.classList.add("active");

    const titles = { dashboard: "Dashboard", pesanan: "Semua Pesanan", menu: "Daftar Menu" };
    document.getElementById("pageTitle").textContent = titles[page] || "Admin";

    if (page === "dashboard") renderDashboard();
    if (page === "pesanan") renderOrders();
    if (page === "menu") renderMenu();

    document.getElementById("sidebar").classList.remove("open");
}

function toggleSB() { document.getElementById("sidebar").classList.toggle("open"); }

// ========== DASHBOARD ==========
function renderDashboard() {
    const data = semuaPesanan;
    const baru = data.filter(p => p.status === "baru").length;
    const proses = data.filter(p => p.status === "diproses").length;
    const selesai = data.filter(p => p.status === "selesai");
    const pendapatan = selesai.reduce((t, p) => t + p.total, 0);

    document.getElementById("sTotal").textContent = data.length;
    document.getElementById("sBaru").textContent = baru;
    document.getElementById("sProses").textContent = proses;
    document.getElementById("sUang").textContent = rp(pendapatan);

    const recent = data.slice(0, 5);
    const el = document.getElementById("recentOrders");
    if (recent.length === 0) {
        el.innerHTML = '<div class="empty"><span>📦</span>Belum ada pesanan</div>';
        return;
    }
    el.innerHTML = recent.map(p => {
        const bc = p.status === "baru" ? "bg-baru" : p.status === "diproses" ? "bg-diproses" : p.status === "selesai" ? "bg-selesai" : "bg-batal";
        const pc = p.pembayaran === "lunas" ? "pay-lunas" : "pay-belum";
        const pl = p.pembayaran === "lunas" ? "💳 Lunas" : "⏳ Belum Bayar";
        return `<div class="o-row">
            <span class="o-id">${p.id}</span>
            <div><div class="o-nama">${p.nama}</div><div class="o-meja">Meja ${p.meja || '-'} · ${p.waktu}</div></div>
            <span class="badge ${bc}">${p.status}</span>
            <span class="badge ${pc}">${pl}</span>
            <span class="o-total">${rp(p.total)}</span>
            <div class="o-actions"><button class="btn-act b-detail" onclick="lihatDetail('${p._key}')">Detail</button></div>
        </div>`;
    }).join("");
}

// ========== ORDERS ==========
function renderOrders() {
    const filter = document.getElementById("filterStatus").value;
    const filtered = filter === "semua" ? semuaPesanan : semuaPesanan.filter(p => p.status === filter);
    const el = document.getElementById("allOrders");

    if (filtered.length === 0) {
        el.innerHTML = '<div class="empty"><span>📋</span>Tidak ada pesanan</div>';
        return;
    }

    el.innerHTML = filtered.map(p => {
        const bc = p.status === "baru" ? "bg-baru" : p.status === "diproses" ? "bg-diproses" : p.status === "selesai" ? "bg-selesai" : "bg-batal";
        const pc = p.pembayaran === "lunas" ? "pay-lunas" : "pay-belum";
        const pl = p.pembayaran === "lunas" ? "💳 Lunas" : "⏳ Belum Bayar";
        let btns = "";
        if (p.status === "baru") btns = `<button class="btn-act b-proses" onclick="ubahStatus('${p._key}','diproses')">Proses</button><button class="btn-act b-batal" onclick="ubahStatus('${p._key}','batal')">Batal</button>`;
        if (p.status === "diproses") btns = `<button class="btn-act b-selesai" onclick="ubahStatus('${p._key}','selesai')">Selesai</button><button class="btn-act b-batal" onclick="ubahStatus('${p._key}','batal')">Batal</button>`;
        if (p.pembayaran !== "lunas") btns += `<button class="btn-act b-lunas" onclick="tandaiLunas('${p._key}')">💳 Lunas</button>`;
        return `<div class="o-row">
            <span class="o-id">${p.id}</span>
            <div><div class="o-nama">${p.nama}</div><div class="o-meja">Meja ${p.meja || '-'} · ${p.waktu}</div></div>
            <span class="badge ${bc}">${p.status}</span>
            <span class="badge ${pc}">${pl}</span>
            <span class="o-total">${rp(p.total)}</span>
            <div class="o-actions">${btns}<button class="btn-act b-detail" onclick="lihatDetail('${p._key}')">Detail</button></div>
        </div>`;
    }).join("");
}

function ubahStatus(key, status) {
    db.ref("pesanan/" + key).update({ status });
}

function tandaiLunas(key) {
    db.ref("pesanan/" + key).update({ pembayaran: "lunas" });
}

function hapusSemua() {
    if (confirm("Hapus SEMUA pesanan? Data tidak bisa dikembalikan.")) {
        db.ref("pesanan").remove();
    }
}

// ========== DETAIL MODAL ==========
function lihatDetail(key) {
    const p = semuaPesanan.find(x => x._key === key);
    if (!p) return;

    const bc = p.status === "baru" ? "bg-baru" : p.status === "diproses" ? "bg-diproses" : p.status === "selesai" ? "bg-selesai" : "bg-batal";

    let btns = "";
    if (p.status === "baru") btns = `<button style="background:var(--blue)" onclick="ubahStatus('${p._key}','diproses');closeModal()">🔄 Proses</button><button style="background:var(--red)" onclick="ubahStatus('${p._key}','batal');closeModal()">❌ Batal</button>`;
    if (p.status === "diproses") btns = `<button style="background:var(--green)" onclick="ubahStatus('${p._key}','selesai');closeModal()">✅ Selesai</button><button style="background:var(--red)" onclick="ubahStatus('${p._key}','batal');closeModal()">❌ Batal</button>`;

    document.getElementById("modalBody").innerHTML = `
        <div class="d-row"><span class="d-label">ID</span><span class="d-val">${p.id}</span></div>
        <div class="d-row"><span class="d-label">Waktu</span><span class="d-val">${p.waktu}</span></div>
        <div class="d-row"><span class="d-label">Nama</span><span class="d-val">${p.nama}</span></div>
        <div class="d-row"><span class="d-label">Meja</span><span class="d-val">${p.meja || '-'}</span></div>
        <div class="d-row"><span class="d-label">Status</span><span class="badge ${bc}">${p.status}</span></div>
        <div class="d-row"><span class="d-label">Pembayaran</span><span class="badge ${p.pembayaran === 'lunas' ? 'pay-lunas' : 'pay-belum'}">${p.pembayaran === 'lunas' ? '💳 Lunas (QRIS)' : '⏳ Belum Bayar'}</span></div>
        ${p.catatan ? `<div class="d-row"><span class="d-label">Catatan</span><span class="d-val">${p.catatan}</span></div>` : ""}
        <div class="d-items">
            <h4>Item Pesanan</h4>
            ${(p.items||[]).map(i => `<div class="d-item"><span>${i.nama} ×${i.qty}</span><span>${rp(i.harga * i.qty)}</span></div>`).join("")}
        </div>
        <div class="d-total"><span>Total</span><span>${rp(p.total)}</span></div>
        ${btns ? `<div class="d-actions">${btns}</div>` : ""}
    `;
    document.getElementById("modalBg").classList.add("open");
    document.getElementById("modal").classList.add("open");
}

function closeModal() {
    document.getElementById("modalBg").classList.remove("open");
    document.getElementById("modal").classList.remove("open");
}

// ========== MENU LIST ==========
function renderMenu() {
    const el = document.getElementById("menuList");
    el.innerHTML = MENU.map((m, i) => {
        const cc = m.cat === "kopi" ? "mc-kopi" : m.cat === "nonkopi" ? "mc-nonkopi" : "mc-makanan";
        return `<div class="m-row">
            <span>${i + 1}</span>
            <img src="${m.img}" alt="${m.nama}" onerror="this.style.display='none'">
            <div><strong>${m.nama}</strong></div>
            <span class="m-cat ${cc}">${m.cat}</span>
            <strong>${rp(m.harga)}</strong>
        </div>`;
    }).join("");
}
