<!-- ======================= -->
<!-- FILE 2: script.js -->
<!-- ======================= -->

// ====== GANTI LINK DI SINI ======
const shopeeLink = "https://s.shopee.co.id/4AvrlV419c?share_channel_code=1";
const driveLink = "https://drive.google.com/file/d/1wwZOjQbFJqbMVmrbfHWu2BHLhPztAr22/view?usp=sharing";

// ====== TOMBOL DOWNLOAD ======
let clickCount = 0;

const btn = document.getElementById("ctaBtn");
const modal = document.getElementById("rewardModal");

if (btn) {
  btn.addEventListener("click", () => {
    clickCount++;

    if (clickCount === 1) {
      // buka Shopee dulu
      window.open(shopeeLink, "_blank");
    } else {
      // tampilkan popup download
      modal.classList.add("active");
      playSuccessCheck();
    }
  });
}

// ====== DOWNLOAD MANUAL ======
function goDownload() {
  window.location.href = driveLink;
}

// ====== TESTIMONI LIVE ======
const track = document.getElementById("liveTrack");

const names = [
  "Andi","Budi","Rina","Siti","Dewi","Ayu","Putri","Rizki","Fajar",
  "Agus","Yudi","Bayu","Dimas","Arif","Doni","Rio","Kevin","Alif",
  "Nanda","Indra","Ilham","Farhan","Hendra","Wahyu","Eko","Rendi",
  "Bagas","Iqbal","Akbar","Reza"
];

function randomName() {
  return names[Math.floor(Math.random() * names.length)] + "***";
}

function randomTime() {
  const times = ["Baru saja","10 detik lalu","1 menit lalu","2 menit lalu"];
  return times[Math.floor(Math.random() * times.length)];
}

function createLiveItem() {
  const item = document.createElement("div");
  item.className = "live-item";
  item.innerHTML = `
    <div class="live-info">
      <strong>${randomName()}</strong>
      <small>Baru download ebook</small>
    </div>
    <div class="live-amount">
      <small>${randomTime()}</small>
    </div>
  `;

  track.prepend(item);
  if (track.children.length > 6) track.lastElementChild.remove();
}

if (track) {
  for (let i = 0; i < 4; i++) createLiveItem();
  setInterval(createLiveItem, 3000);
}

// ====== LOTTIE SUCCESS ======
function playSuccessCheck() {
  const el = document.getElementById("successLottie");
  if (!el) return;

  el.innerHTML = "";
  lottie.loadAnimation({
    container: el,
    renderer: "svg",
    loop: false,
    autoplay: true,
    path: "https://assets5.lottiefiles.com/packages/lf20_xlkxtmul.json"
  });
}
