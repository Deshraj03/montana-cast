
document.querySelector('.announcement-close-btn').addEventListener('click', function () {
  document.querySelector('.announcement-banner').style.display = 'none';
});

// search button
document.addEventListener("DOMContentLoaded", function () {
  const searchBtn = document.querySelector(".Search");
  const searchBar = document.querySelector(".search-bar");
  const closeBtn = document.querySelector(".close-search");

  if (searchBtn && searchBar && closeBtn) {
    // Toggle on search button
    searchBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      searchBar.classList.toggle("hidden");
      if (!searchBar.classList.contains("hidden")) {
        searchBar.querySelector("input").focus();
      }
    });

    // Close on close button
    closeBtn.addEventListener("click", function () {
      searchBar.classList.add("hidden");
    });

    // Click outside closes
    document.addEventListener("click", function (e) {
      if (!searchBar.contains(e.target) && !searchBtn.contains(e.target)) {
        searchBar.classList.add("hidden");
      }
    });
  }
});


// Banner-slider

document.addEventListener('DOMContentLoaded', function () {
  const splide = new Splide('#banner-slider', {
    type: 'loop',
    perPage: 1,
    arrows: false,
    pagination: false,
    autoplay: true,
    interval: 4000,
  }).mount();

  document.querySelector('.custom-prev').addEventListener('click', () => {
    splide.go('<');
  });

  document.querySelector('.custom-next').addEventListener('click', () => {
    splide.go('>');
  });
});

// product-slider

document.addEventListener('DOMContentLoaded', function () {
  const splide = new Splide('#product-slider', {
    type: 'loop',
    perPage: 1,
    arrows: false,
    pagination: false,
    autoplay: true,
    interval: 4000,
  }).mount();

  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => splide.go('<'));
    nextBtn.addEventListener('click', () => splide.go('>'));
  } else {
    console.warn('Custom buttons not found!');
  }
});


document.addEventListener('DOMContentLoaded', function () {
  new Splide('.testimonial-slider .splide', {
    type: 'fade',
    rewind: true,
    perPage: 1,
    arrows: false,
    pagination: false,
    autoplay: true,
    interval: 5000,
  }).mount();
});

// hamburger
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-left");
  const navItems = document.querySelectorAll(".nav-left li");

  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const expanded = navToggle.getAttribute("aria-expanded") === "true" || false;
    navToggle.setAttribute("aria-expanded", !expanded);
  });

  navItems.forEach(item => {
    const link = item.querySelector(":scope > a");
    if (item.querySelector("ul")) {
      link.addEventListener("click", e => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle("open");
        }
      });
    }
  });
});


document.querySelectorAll(".accordion-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    let content = toggle.nextElementSibling;

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

 
  // Scroll to top 
document.addEventListener("DOMContentLoaded", () => {
  const scrollBtn = document.querySelector(".scrollup");

  if (!scrollBtn) return;  
 
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  });


  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

