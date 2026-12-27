
/* =====================================
   MUM BROMO - JAVASCRIPT
===================================== */

/* =====================================
   KONFIGURASI WHATSAPP
===================================== */

// Ganti dengan nomor WhatsApp admin.
// Format: 628xxxxxxxxxx (tanpa +, spasi, atau strip)

const whatsappNumber = "6285382920804";

function sendWhatsApp(message) {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}


/* =====================================
   GENERAL WHATSAPP BUTTON
===================================== */

document.querySelectorAll(".wa-link").forEach(button => {
  button.addEventListener("click", function(e) {
    e.preventDefault();

    sendWhatsApp(
      "Halo MUM Bromo! Saya ingin bertanya mengenai layanan Trip Jeep dan Villa / Homestay Bromo. Mohon informasi lebih lanjut. Terima kasih."
    );
  });
});


/* =====================================
   VILLA WHATSAPP
===================================== */

const villaButton = document.querySelector(".wa-villa");

if (villaButton) {
  villaButton.addEventListener("click", function(e) {
    e.preventDefault();

    sendWhatsApp(
      "Halo MUM Bromo! Saya ingin bertanya mengenai ketersediaan Villa / Homestay. Mohon informasi harga, fasilitas, dan tanggal yang tersedia."
    );
  });
}


/* =====================================
   PACKAGE BOOKING
===================================== */

document.querySelectorAll(".package-book").forEach(button => {

  button.addEventListener("click", function() {

    const packageName = this.dataset.package;
    const packagePrice = this.dataset.price;

    const message =
      `Halo MUM Bromo!\n\n` +
      `Saya tertarik untuk memesan:\n` +
      `Paket: ${packageName}\n` +
      `Harga: ${packagePrice}\n\n` +
      `Mohon informasi lebih lanjut mengenai jadwal, fasilitas, dan proses booking. Terima kasih.`;

    sendWhatsApp(message);

  });

});


/* =====================================
   MOBILE NAVBAR
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

  menuToggle.addEventListener("click", function() {

    navbar.classList.toggle("open");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("open")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }

  });

  // Tutup menu setelah memilih navigasi

  document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function() {

      navbar.classList.remove("open");

      const icon = menuToggle.querySelector("i");

      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");

    });

  });

  // Tutup menu jika klik di luar navbar

  document.addEventListener("click", function(e) {

    if (
      !navbar.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {

      navbar.classList.remove("open");

      const icon = menuToggle.querySelector("i");

      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");

    }

  });

}


/* =====================================
   ACTIVE NAVBAR ON SCROLL
===================================== */

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 160;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionBottom
    ) {
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }

  });

}

window.addEventListener("scroll", updateActiveNav);


/* =====================================
   SCROLL REVEAL ANIMATION
===================================== */

// Elemen yang akan muncul ketika masuk viewport

const revealElements = document.querySelectorAll(
  ".about-image, .about-content, .section-heading, " +
  ".package-card, .villa-banner, .gallery-item, " +
  ".testimonial-intro, .testimonial-slider"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});


/* =====================================
   GALLERY LIGHTBOX
===================================== */

const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");

let currentImageIndex = 0;

const galleryImages = Array.from(galleryItems).map(item => {
  const img = item.querySelector("img");
  return {
    src: img.src,
    alt: img.alt
  };
});

function showGalleryImage(index) {

  currentImageIndex =
    (index + galleryImages.length) % galleryImages.length;

  const image = galleryImages[currentImageIndex];

  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;

  lightboxCounter.textContent =
    `${currentImageIndex + 1} / ${galleryImages.length}`;

}

function openLightbox(index) {

  showGalleryImage(index);

  lightbox.classList.add("show");
  document.body.style.overflow = "hidden";

}

function closeLightbox() {

  lightbox.classList.remove("show");
  document.body.style.overflow = "";

}

galleryItems.forEach((item, index) => {

  item.addEventListener("click", function() {
    openLightbox(index);
  });

});

lightboxClose.addEventListener("click", closeLightbox);

lightboxPrev.addEventListener("click", function() {
  showGalleryImage(currentImageIndex - 1);
});

lightboxNext.addEventListener("click", function() {
  showGalleryImage(currentImageIndex + 1);
});

// Tutup lightbox dengan klik area luar foto

lightbox.addEventListener("click", function(e) {

  if (e.target === lightbox) {
    closeLightbox();
  }

});

// Keyboard navigation

document.addEventListener("keydown", function(e) {

  if (!lightbox.classList.contains("show")) return;

  if (e.key === "Escape") {
    closeLightbox();
  }

  if (e.key === "ArrowRight") {
    showGalleryImage(currentImageIndex + 1);
  }

  if (e.key === "ArrowLeft") {
    showGalleryImage(currentImageIndex - 1);
  }

});


/* =====================================
   TESTIMONIAL AUTO SLIDER
===================================== */

const testimonialTrack = document.getElementById("testimonialTrack");

const testimonialCards = document.querySelectorAll(
  ".testimonial-card"
);

const testimonialDots = document.getElementById("testimonialDots");

const testimonialPrev = document.getElementById("testimonialPrev");
const testimonialNext = document.getElementById("testimonialNext");

let testimonialIndex = 0;
let testimonialInterval;

const totalTestimonials = testimonialCards.length;


// Membuat titik indikator otomatis

testimonialCards.forEach((card, index) => {

  const dot = document.createElement("button");

  dot.setAttribute("aria-label", `Lihat testimoni ${index + 1}`);

  dot.addEventListener("click", function() {

    goToTestimonial(index);
    restartTestimonial();

  });

  testimonialDots.appendChild(dot);

});


const dots = testimonialDots.querySelectorAll("button");


function goToTestimonial(index) {

  testimonialIndex =
    (index + totalTestimonials) % totalTestimonials;

  testimonialTrack.style.transform =
    `translateX(-${testimonialIndex * 100}%)`;

  dots.forEach((dot, i) => {

    dot.classList.toggle(
      "active",
      i === testimonialIndex
    );

  });

}


// Tombol sebelumnya

testimonialPrev.addEventListener("click", function() {

  goToTestimonial(testimonialIndex - 1);
  restartTestimonial();

});


// Tombol berikutnya

testimonialNext.addEventListener("click", function() {

  goToTestimonial(testimonialIndex + 1);
  restartTestimonial();

});


// Auto slide setiap 5 detik

function startTestimonial() {

  testimonialInterval = setInterval(() => {

    goToTestimonial(testimonialIndex + 1);

  }, 5000);

}


function stopTestimonial() {
  clearInterval(testimonialInterval);
}


function restartTestimonial() {

  stopTestimonial();
  startTestimonial();

}


// Hentikan sementara saat kursor berada di atas slider

const testimonialSlider = document.querySelector(
  ".testimonial-slider"
);

testimonialSlider.addEventListener("mouseenter", stopTestimonial);

testimonialSlider.addEventListener("mouseleave", startTestimonial);


// Inisialisasi

goToTestimonial(0);
startTestimonial();


/* =====================================
   YEAR FOOTER
===================================== */

// Update tahun otomatis

const footerYear = document.querySelector(".footer-bottom span");

if (footerYear) {
  footerYear.textContent =
    `© ${new Date().getFullYear()} MUM Bromo. All Rights Reserved.`;
}


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(
  "%c MUM BROMO ",
  "background:#06452f;color:#ffc928;padding:10px;font-weight:bold;"
);

console.log("Welcome to MUM Homestay and Trip Bromo!");
