const menuData = {
  snacks: [
    {
      name: "Vada Pav",
      price: "$15.99",
      desc: "Spicy potato fritter sandwich in a bun, served with chutney. Two pieces."
    },
    {
      name: "Bread Pakora",
      price: "$12.99",
      desc: "Stuffed bread slices deep-fried in gram flour batter. Six pieces."
    },
    {
      name: "Noodle Burger",
      price: "$15.99",
      desc: "Desi-style burger with a spicy noodle patty and chutneys."
    },
    {
      name: "Chili Manchurian",
      price: "$18.99",
      desc: "Crispy veggie balls tossed in spicy Indo-Chinese sauce."
    },
    {
      name: "Malai Chaap",
      price: "$18.99",
      desc: "Grilled soya chaap marinated in a rich, creamy malai sauce."
    },
    {
      name: "Spring Roll",
      price: "$15.99",
      desc: "Crispy rolls filled with noodles and vegetables. Two rolls."
    }
  ],
  meals: [
    {
      name: "Butter Chicken Meal",
      price: "$26.99",
      desc: "Chicken in creamy tomato-butter sauce with basmati rice and one garlic naan."
    },
    {
      name: "Garlic Naan",
      price: "$2.99",
      desc: "Freshly baked soft naan brushed with butter, garlic, and cilantro."
    },
    {
      name: "Pav Bhaji",
      price: "$16.99",
      desc: "Mumbai-style mashed vegetable curry with buttery toasted buns."
    },
    {
      name: "Crispy Soya Chaap",
      price: "$22.99",
      desc: "Golden-fried soya chaap with a crisp outside and juicy spiced center."
    }
  ],
  paratha: [
    {
      name: "Aloo Paratha",
      price: "$20.99",
      desc: "Potato-stuffed paratha with onions and spices, served with butter, yogurt, and pickle."
    },
    {
      name: "Gobi Paratha",
      price: "$20.99",
      desc: "Cauliflower-stuffed paratha with onions and spices, served with classic sides."
    },
    {
      name: "Mixed Paratha",
      price: "$20.99",
      desc: "Potato, cauliflower, onions, and spices inside a hearty stuffed paratha."
    }
  ],
  wraps: [
    {
      name: "Chicken Wrap",
      price: "$19.99",
      desc: "Spiced chicken in a warm tortilla with crisp lettuce, vegetables, and house sauce."
    },
    {
      name: "Paneer Wrap",
      price: "$19.99",
      desc: "Seasoned paneer with peppers, onions, fresh greens, and a creamy flavorful sauce."
    }
  ],
  nonveg: [
    {
      name: "Tandoori Chicken",
      price: "$21.99",
      desc: "Bone-in chicken marinated in yogurt and spices, roasted in the tandoor."
    },
    {
      name: "Fish Pakora",
      price: "$18.99",
      desc: "Tender fish pieces batter-fried with Punjabi-style seasoning."
    },
    {
      name: "Chili Chicken",
      price: "$20.99",
      desc: "Boneless chicken tossed in Indo-Chinese sauce with onions and peppers."
    },
    {
      name: "Chicken Pakora",
      price: "$19.99",
      desc: "Crispy, deep-fried chicken fritters spiced with Indian herbs."
    },
    {
      name: "Chicken Wings",
      price: "$20.99",
      desc: "Crispy wings tossed in your choice of sauce with ranch for dipping."
    },
    {
      name: "Chef's Special Whole Fish",
      price: "$21.99",
      desc: "Whole fish marinated with aromatic spices and fried until golden."
    }
  ],
  fries: [
    {
      name: "Peri Peri Fries",
      price: "$7.99",
      desc: "Crispy fries tossed in house peri peri masala."
    },
    {
      name: "French Fries",
      price: "$5.99",
      desc: "Golden, classic, and ready for dipping."
    },
    {
      name: "Onion Rings",
      price: "$10.99",
      desc: "Crispy battered onion rings fried golden and served hot."
    }
  ],
  drinks: [
    {
      name: "Masala Chai",
      price: "$7.99",
      desc: "Warm spiced tea with a rich, comforting finish."
    },
    {
      name: "Mango Lassi",
      price: "$8.99",
      desc: "Creamy yogurt drink blended with real mango pulp."
    },
    {
      name: "Sweet Lassi",
      price: "$8.99",
      desc: "Smooth, refreshing, and lightly sweet."
    },
    {
      name: "Limca",
      price: "$4.99",
      desc: "Bright citrus soda to cool the spice."
    },
    {
      name: "Coca Cola",
      price: "$3.99",
      desc: "Classic chilled soda."
    },
    {
      name: "Water",
      price: "$2.99",
      desc: "Simple, cold, and ready to go."
    }
  ],
  sauces: [
    {
      name: "Smoky Schezwan Mayo",
      price: "$1.99",
      desc: "Creamy mayo with Schezwan spice and smoky chili depth."
    },
    {
      name: "Green Chutney",
      price: "$1.99",
      desc: "Cilantro, mint, green chilies, lemon juice, and spices."
    }
  ]
};

const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const menuPanel = document.querySelector("[data-menu-panel]");
const tabs = Array.from(document.querySelectorAll(".menu-tab"));
const slides = Array.from(document.querySelectorAll(".hero__slide"));
const preloader = document.querySelector(".preloader");

const hidePreloader = () => {
  document.body.classList.add("is-loaded");
  preloader?.classList.add("is-done");
};

window.addEventListener("load", hidePreloader);
setTimeout(hidePreloader, 1400);

const updateHeader = () => {
  header?.classList.toggle("is-stuck", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  document.body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a, .header-actions a").forEach((link) => {
  link.addEventListener("click", () => {
    header?.classList.remove("nav-open");
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

let slideIndex = 0;

const showSlide = (index) => {
  slides.forEach((slide, current) => {
    slide.classList.toggle("is-current", current === index);
  });
};

if (slides.length > 1) {
  setInterval(() => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  }, 5200);
}

const renderMenu = (category = "snacks") => {
  if (!menuPanel) return;

  const items = menuData[category] || menuData.snacks;
  menuPanel.classList.remove("is-switching");
  void menuPanel.offsetWidth;
  menuPanel.classList.add("is-switching");
  menuPanel.innerHTML = items
    .map(
      (item, index) => `
        <article class="menu-item" style="animation-delay: ${index * 45}ms">
          <h3>${item.name}</h3>
          <strong>${item.price}</strong>
          <p>${item.desc}</p>
        </article>
      `
    )
    .join("");
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.category;

    tabs.forEach((candidate) => {
      const active = candidate === tab;
      candidate.classList.toggle("is-active", active);
      candidate.setAttribute("aria-selected", String(active));
    });

    renderMenu(category);
  });
});

renderMenu();

const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );

  revealTargets.forEach((target) => observer.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-in"));
}

const parallaxTargets = [
  { selector: ".photo-card img", property: "--story-shift", base: -7, range: 8 },
  { selector: ".scenic-quote img", property: "--quote-shift", base: -8, range: 10 }
]
  .map((item) => ({ ...item, element: document.querySelector(item.selector) }))
  .filter((item) => item.element);

let ticking = false;

const updateParallax = () => {
  parallaxTargets.forEach(({ element, property, base, range }) => {
    const rect = element.getBoundingClientRect();
    const progress = 1 - Math.min(Math.max(rect.top / window.innerHeight, -1), 1);
    const value = base + progress * range;
    element.style.setProperty(property, `${value}%`);
  });
  ticking = false;
};

window.addEventListener(
  "scroll",
  () => {
    if (!ticking && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  },
  { passive: true }
);
