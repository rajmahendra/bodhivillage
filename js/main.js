document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark / Light Theme Switcher (Default: Dark)
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("bodhi-theme", theme);
    if (themeIcon && themeLabel) {
      if (theme === "dark") {
        themeIcon.textContent = "☀️";
        themeLabel.textContent = "Light";
      } else {
        themeIcon.textContent = "🌙";
        themeLabel.textContent = "Dark";
      }
    }
  };

  applyTheme(root.getAttribute("data-theme") || "dark");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme");
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // 2. Rectangular Hero Image Carousels (when mode: "image")
  const wrappers = document.querySelectorAll(".hero-carousel-wrapper");
  wrappers.forEach((wrapper) => {
    const slides = wrapper.querySelectorAll(".rect-slide");
    const dots = wrapper.querySelectorAll(".carousel-dot");
    const delaySelect = wrapper.querySelector(".hero-delay-select");
    if (!slides.length) return;

    const defaultDelay = Number(wrapper.dataset.delaySeconds) || 5;
    let delaySeconds = defaultDelay;

    let current = 0;
    let timerId = null;

    const showSlide = (index) => {
      slides.forEach((s, i) => s.classList.toggle("active", i === index));
      dots.forEach((d, i) => d.classList.toggle("active", i === index));
      current = index;
    };

    const startRotation = () => {
      if (timerId) clearInterval(timerId);
      if (slides.length > 1) {
        timerId = setInterval(() => {
          const next = (current + 1) % slides.length;
          showSlide(next);
        }, delaySeconds * 1000);
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
        startRotation();
      });
    });

    if (delaySelect) {
      delaySelect.addEventListener("change", (e) => {
        delaySeconds = Number(e.target.value) || 5;
        startRotation();
      });
    }

    startRotation();
  });

  // 3. Scroll-To-Top Button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    const toggleScrollBtn = () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add("visible");
      } else {
        scrollTopBtn.classList.remove("visible");
      }
    };

    window.addEventListener("scroll", toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
