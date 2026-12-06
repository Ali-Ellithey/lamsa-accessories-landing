// 1. تشغيل شريط الخصومات العلوي المتحرك
const promoTrack = document.getElementById("promoTrack");
const promoSlidesCount = promoTrack ? promoTrack.children.length : 0;
let promoIndex = 0;

if (promoTrack && promoSlidesCount > 1) {
  setInterval(() => {
    promoIndex = (promoIndex + 1) % promoSlidesCount;
    const isRtl = document.documentElement.dir === "rtl";
    const offset = isRtl ? promoIndex * 100 : -promoIndex * 100;
    promoTrack.style.transform = `translateX(${offset}%)`;
  }, 3500);
}

// 2. تشغيل السلايدر الرئيسي
const slidesEl = document.getElementById("slides");
const totalSlides = slidesEl ? slidesEl.children.length : 0;
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

let currentIndex = 0;

if (slidesEl && totalSlides > 0 && dotsContainer) {
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `الشريحة ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  }

  const dots = Array.from(dotsContainer.children);

  function goToSlide(index) {
    currentIndex = (index + totalSlides) % totalSlides;
    const isRtl = document.documentElement.dir === "rtl";
    const offset = isRtl ? currentIndex * 100 : -currentIndex * 100;
    slidesEl.style.transform = `translateX(${offset}%)`;

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  prevBtn?.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn?.addEventListener("click", () => goToSlide(currentIndex + 1));

  setInterval(() => {
    goToSlide(currentIndex + 1);
  }, 4500);
}

// 3. نسخ معرف InstaPay
const copyIpaBtn = document.getElementById("copyIpaBtn");
const ipaHandle = document.getElementById("ipaHandle");
const copyFeedback = document.getElementById("copyFeedback");

if (copyIpaBtn && ipaHandle && copyFeedback) {
  copyIpaBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ipaHandle.textContent.trim());
      copyFeedback.textContent = "تم نسخ حساب InstaPay بنجاح";
    } catch {
      copyFeedback.textContent = "انسخ الحساب يدوياً: " + ipaHandle.textContent.trim();
    }
  });
}

// 4. نسخ رقم فودافون كاش
const copyVfBtn = document.getElementById("copyVfBtn");
const vfHandle = document.getElementById("vfHandle");
const copyVfFeedback = document.getElementById("copyVfFeedback");

if (copyVfBtn && vfHandle && copyVfFeedback) {
  copyVfBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(vfHandle.textContent.trim());
      copyVfFeedback.textContent = "تم نسخ رقم فودافون كاش بنجاح";
    } catch {
      copyVfFeedback.textContent = "انسخ الرقم يدوياً: " + vfHandle.textContent.trim();
    }
  });
}

// 5. نسخ كود دفع فودافون كاش
const copyVfCodeBtn = document.getElementById("copyVfCodeBtn");
const vfCode = document.getElementById("vfCode");

if (copyVfCodeBtn && vfCode && copyVfFeedback) {
  copyVfCodeBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(vfCode.textContent.trim());
      copyVfFeedback.textContent = "تم نسخ كود فودافون كاش بنجاح";
    } catch {
      copyVfFeedback.textContent = "انسخ الكود يدوياً: " + vfCode.textContent.trim();
    }
  });
}