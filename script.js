let count = document.querySelector("#count").textContent;
console.log(count);
const cartBadge = document.querySelector(".cart-badge");

document.querySelector("#minus-button").addEventListener("click", () => {
  if (count > 0) {
    count--;
    document.querySelector("#count").textContent = count;
  }
});
document.querySelector("#plus-button").addEventListener("click", () => {
  count++;
  document.querySelector("#count").textContent = count;
});
document.querySelector(".cart-icon").addEventListener("click", () => {
  document.querySelector(".cart").classList.toggle("opacity");
});
document.querySelector(".add-cart-btn").addEventListener("click", () => {
  if (count > 0) {
    document.querySelector(".cart-content").textContent =
      `${document.querySelector(".product-title").textContent}
      ${document.querySelector(".current-price").textContent.slice(1)}
      x
      ${count};`;
    document.querySelector(".cart-image").classList.add("opacity");
    document.querySelector(".checkout-btn").classList.add("opacity");

    cartBadge.textContent = count; /* ضع عدد المنتجات الحالي داخل الدائرة */
    cartBadge.style.display = "block"; /* قم بإظهار الدائرة البرتقالية */
  } else {
    // إذا ضغط والعداد 0، تختفي العلامة البرتقالية
    document.querySelector(".cart-badge").style.display = "none";
    document.querySelector(".checkout-btn").classList.remove("opacity");
    document.querySelector(".cart-image").classList.remove("opacity");
    document.querySelector(".cart-content").textContent = "Your cart is empty";
  }
});

// ==========================================
// 💡 منطق الـ Lightbox (معرض الصور المتراكب)
// ==========================================

// 1. مصفوفة بمسارات الصور الأربعة (تأكد أن المسارات مطابقة لفولدر الصور عندك)
const productImages = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg",
];

// المتغير المسؤول عن معرفة رقم الصورة المعروضة حالياً (يبدأ من 0 وهي الصورة الأولى)
let currentImgIndex = 0;

// 2. تحديد عناصر الـ DOM الخاصة بالـ Lightbox
const mainImageOnPage = document.querySelector(".main-image"); // الصورة الكبيرة الأساسية في الصفحة
const lightboxOverlay = document.querySelector("#lightbox"); // الغلاف الرمادي الشفاف للمعرض
const lightboxMainImg = document.querySelector(
  ".lightbox-content .active-image",
); // الصورة الكبيرة داخل المعرض
const closeLightbox = document.querySelector(".close-lightbox"); // زر الإغلاق X
const prevButton = document.querySelector(".prev-btn"); // سهم الخلف
const nextButton = document.querySelector(".next-btn"); // سهم الأمام
const lightboxThumbnails = document.querySelectorAll(".thumbnails-grid img"); // كل الصور المصغرة داخل المعرض

// 3. دالة سحرية موحدة لتحديث الصورة النشطة والإطار البرتقالي
function updateLightboxDisplay() {
  // تحديث مسار (src) الصورة الكبيرة بناءً على الاندكس الحالي
  lightboxMainImg.src = productImages[currentImgIndex];

  // المرور على الصور المصغرة داخل المعرض وإضافة كلاس active للنشطة فقط
  lightboxThumbnails.forEach((thumb, index) => {
    if (index === currentImgIndex) {
      thumb.classList.add("active");
    } else {
      thumb.classList.remove("active");
    }
  });
}

// 4. فتح المعرض عند الضغط على الصورة الرئيسية في الصفحة
mainImageOnPage.addEventListener("click", () => {
  lightboxOverlay.classList.add("open"); // كلاس open في الـ CSS هو المسؤول عن جعل الكارت مرئي opacity: 1
  updateLightboxDisplay(); // لتحديث الصورة المصغرة النشطة فور الفتح
});

// 5. إغلاق المعرض عند الضغط على زر الـ X
closeLightbox.addEventListener("click", () => {
  lightboxOverlay.classList.remove("open");
});

// ميزة احترافية: إغلاق المعرض أيضاً لو المستخدم ضغط في الخلفية الرمادية (بره الصندوق الأبيض)
lightboxOverlay.addEventListener("click", (e) => {
  if (e.target === lightboxOverlay) {
    lightboxOverlay.classList.remove("open");
  }
});

// 6. تشغيل سهم الأمام (Next Button)
nextButton.addEventListener("click", () => {
  currentImgIndex++;
  // لو وصلنا لآخر صورة وضغطنا Next، نرجع للملف الأول (Loop)
  if (currentImgIndex >= productImages.length) {
    currentImgIndex = 0;
  }
  updateLightboxDisplay();
});

// 7. تشغيل سهم الخلف (Prev Button)
prevButton.addEventListener("click", () => {
  currentImgIndex--;
  // لو كنا عند أول صورة وضغطنا Prev، ننتقل لآخر صورة في المصفوفة
  if (currentImgIndex < 0) {
    currentImgIndex = productImages.length - 1;
  }
  updateLightboxDisplay();
});

// 8. تنقل سريع عند الضغط على أي صورة مصغرة مباشرة داخل الـ Lightbox
lightboxThumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    currentImgIndex = index; // جعل الاندكس الحالي هو نفس اندكس الصورة التي ضُغط عليها
    updateLightboxDisplay();
  });
});
