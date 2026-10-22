/* ====== قائمة الجوال ====== */
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    // إغلاق القائمة عند النقر على رابط داخلي
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ====== سنة الحقوق ====== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});



document.addEventListener("DOMContentLoaded", function () {
  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "عرض الصورة بالحجم الكامل");

  const fullImage = document.createElement("img");
  fullImage.alt = "";

  const closeButton = document.createElement("button");
  closeButton.className = "image-lightbox-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "إغلاق الصورة");
  closeButton.innerHTML = "&times;";

  lightbox.append(closeButton, fullImage);
  document.body.appendChild(lightbox);

  let previousFocus = null;

  function openImage(img) {
    const source = img.currentSrc || img.src;
    if (!source) return;

    previousFocus = document.activeElement;
    fullImage.src = source;
    fullImage.alt = img.alt || "صورة مكبرة";
    lightbox.classList.add("active");
    document.body.classList.add("lightbox-open");
    closeButton.focus();
  }

  function closeImage() {
    lightbox.classList.remove("active");
    document.body.classList.remove("lightbox-open");
    fullImage.removeAttribute("src");

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  document.addEventListener("click", function (event) {
    const img = event.target.closest("img");

    if (!img || lightbox.contains(img)) return;

    // تجاهل الصور الصغيرة والأيقونات وصور عناصر التحكم.
    if (
      img.width < 100 ||
      img.height < 70 ||
      img.closest("button, .no-lightbox, .site-logo, .fab")
    ) {
      return;
    }

    // لا تتدخل إذا كانت الصورة داخل رابط ينقل إلى صفحة أو ملف آخر.
    const link = img.closest("a");
    if (link && link.getAttribute("href") &&
        link.getAttribute("href") !== "#") {
      return;
    }

    openImage(img);
  });

  closeButton.addEventListener("click", closeImage);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox || event.target === fullImage) {
      closeImage();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
      closeImage();
    }
  });
});



document.addEventListener("DOMContentLoaded", function () {
  // منع إنشاء نافذة تكبير مكررة
  if (document.querySelector(".image-lightbox")) return;

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "عرض الصورة بالحجم الكامل");

  lightbox.innerHTML = `
    <button class="image-lightbox-close" type="button"
      aria-label="إغلاق الصورة">&times;</button>
    <img src="" alt="">
  `;

  document.body.appendChild(lightbox);

  const preview = lightbox.querySelector("img");
  const closeButton = lightbox.querySelector(".image-lightbox-close");

  function openImage(img) {
    preview.src = img.currentSrc || img.src;
    preview.alt = img.alt || "صورة مكبرة";
    lightbox.classList.add("active");
    document.body.classList.add("lightbox-open");
  }

  function closeImage() {
    if (!lightbox.classList.contains("active")) return;

    lightbox.classList.remove("active");
    document.body.classList.remove("lightbox-open");
    preview.removeAttribute("src");
  }

  document.querySelectorAll("img").forEach(function (img) {
    if (
      img.closest("a, button, .site-logo, .fab, .no-lightbox") ||
      img === preview
    ) {
      return;
    }

    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () {
      openImage(img);
    });
  });

  // إغلاق من أول ضغطة على X
  closeButton.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();
    closeImage();
  });

  // الإغلاق بالخلفية فقط، وليس عند الضغط على الصورة
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeImage();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeImage();
    }
  });
});

// اضافي لناف بار


document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".main-nav");

    if (!toggle || !nav) return;

    function closeMenu() {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "فتح القائمة");
    }

    toggle.addEventListener("click", function () {
        const isOpen = nav.classList.toggle("is-open");

        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute(
            "aria-label",
            isOpen ? "إغلاق القائمة" : "فتح القائمة"
        );
    });

    nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });
});




// اضافي لناف بار






(function () {
  "use strict";

  // تعطيل قائمة كليك يمين
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  }, true);

  // تعطيل تحديد النصوص خارج حقول الإدخال
  document.addEventListener("selectstart", function (e) {
    if (!e.target.closest("input, textarea, [contenteditable='true']")) {
      e.preventDefault();
    }
  }, true);

  // تعطيل النسخ العادي
  document.addEventListener("copy", function (e) {
    if (!e.target.closest("input, textarea, [contenteditable='true']")) {
      e.preventDefault();
    }
  }, true);

  // تعطيل قص النصوص
  document.addEventListener("cut", function (e) {
    if (!e.target.closest("input, textarea, [contenteditable='true']")) {
      e.preventDefault();
    }
  }, true);
})();
