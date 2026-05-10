const header = document.getElementById("header");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    header.classList.remove("opacity-0", "-translate-y-10");
  }, 300);
});

// منوی موبایل باز و بسته
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// باز کردن زیرمنوهای موبایل
document.querySelectorAll(".mobile-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const sub = btn.nextElementSibling;
    sub.classList.toggle("hidden");
  });
});

// کنترل منوهای دسکتاپ
document.querySelectorAll("nav .relative button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();

    const dropdown = btn.parentElement.querySelector("div[id$='Dropdown']");
    const icon = btn.querySelector("svg");

    // بستن سایر منوها
    document.querySelectorAll("nav .relative div[id$='Dropdown']").forEach((d) => {
      if (d !== dropdown) d.classList.add("hidden");
    });
    document.querySelectorAll("nav .relative button svg").forEach((i) => {
      if (i !== icon) i.classList.remove("rotate-180");
    });

    dropdown.classList.toggle("hidden");
    icon.classList.toggle("rotate-180");
  });
});

// کلیک بیرون بستن همه
document.addEventListener("click", (e) => {
  if (!e.target.closest("#header")) {
    mobileMenu.classList.add("hidden");
    document.querySelectorAll("nav .relative div[id$='Dropdown']").forEach((d) => d.classList.add("hidden"));
    document.querySelectorAll("nav .relative button svg").forEach((i) => i.classList.remove("rotate-180"));
  }
});





// ========
// (به جای API)

const heroData = [

];


// وقتی Api زده شد این کد اجرا شود و کد بالایی کامنت بشود داداچ
// async function loadSlides(){

//   const res = await fetch("/api/hero");

//   const data = await res.json();

//   renderSlides(data);

//   initSwiper();

// }

// loadSlides();


// ساخت اسلایدها-----------------------

function renderSlides(data){

  const container = document.getElementById("heroSlides");

  data.forEach(item => {

    const slide = document.createElement("div");
    slide.className = "swiper-slide relative";

    slide.innerHTML = `
    
      <img 
        src="${item.image}" 
        class="w-full h-full object-cover"
      />

      <div class="absolute inset-0 bg-black/40 flex items-center justify-center">

        <div class="text-center text-white px-6">

          <h2 class="text-3xl md:text-5xl font-bold">
            ${item.title}
          </h2>

          <p class="mt-4 text-lg">
            ${item.description}
          </p>

        </div>

      </div>

    `;

    container.appendChild(slide);

  });

}


// ============================
// فعال سازی


function initSwiper(){

  new Swiper(".heroSwiper", {

    loop: true,

    autoplay: {
      delay: 4000,
      disableOnInteraction: false
    },

    speed: 1000,

    pagination: {
      el: ".swiper-pagination",
      clickable: true
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev"
    }

  });

}


// ============================
// اجرای اسلایدر
// ============================

renderSlides(heroData);

initSwiper();







// اسلایدر دوم اینجا عامو قاطی نکنی
const AUTOPLAY_DELAY = 4000;

const eventSwiper = new Swiper(".event-swiper", {
  loop: true,
  speed: 800,

  autoplay: {
    delay: AUTOPLAY_DELAY,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".event-pagination",
    clickable: true,

    renderBullet: function (index, className) {
      return `
      <span class="${className}">
        <svg class="progress-ring" width="40" height="40">
          <circle class="progress-ring__bg" cx="20" cy="20" r="17"></circle>
          <circle class="progress-ring__circle" cx="20" cy="20" r="17"></circle>
        </svg>
        <span class="bullet-number">${index + 1}</span>
      </span>
      `;
    },
  },

  on: {
    slideChangeTransitionStart() {

      const bullets = document.querySelectorAll(
        ".event-pagination .swiper-pagination-bullet"
      );

      bullets.forEach((bullet) => {
        const circle = bullet.querySelector(".progress-ring__circle");
        circle.style.transitionDuration = "0ms";
        circle.style.strokeDashoffset = "106.8";
      });

      const activeBullet = bullets[eventSwiper.realIndex];
      const activeCircle = activeBullet.querySelector(".progress-ring__circle");

      activeCircle.style.transitionDuration = AUTOPLAY_DELAY + "ms";
      activeCircle.style.strokeDashoffset = "0";
    },
  },
});


eventSwiper.emit("slideChangeTransitionStart");



// کد های مربوط به پروگرس بارها
document.querySelectorAll(".progress-circle").forEach(circle => {

    const value = parseFloat(circle.getAttribute("data-value"));

    const radius = 30;      // 👈 کاملاً کوچک‌تر شد
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    circle.innerHTML = `
        <svg>
            <circle class="progress-bg" cx="40" cy="40" r="${radius}" />
            <circle class="progress-value" cx="40" cy="40" r="${radius}" />
        </svg>
        <span>${value}%</span>
    `;

    setTimeout(() => {
        circle.querySelector(".progress-value").style.strokeDashoffset = offset;
    }, 100);
});



/* ------------------------
   TAB SWITCHER
--------------------------*/

/* تصاویر تو */
const fakeGallery = [

];

const galleryWrapper = [

];
const eventsWrapper = [

];


/* رندر اسلاید */
function fillSlides(wrapper, data) {
    const box = document.getElementById(wrapper);
    box.innerHTML = data.map(item => `
        <div class="swiper-slide">
            <div class="slider-card">
                <img src="${item.image}">
                <div class="p-3 text-center text-sm">${item.title}</div>
            </div>
        </div>
    `).join("");
}

/* همه تب‌ها */

/* ساخت سوییپر مثل عکس */
function createSwiper(cls, pag) {
    return new Swiper(cls, {
        loop: true,
        centeredSlides: true,
        slidesPerView: 1.25,
        spaceBetween: 25,
        pagination: {
            el: pag,
            clickable: true
        },
          autoplay: {
            delay: 3000, // هر ۳ ثانیه
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".custom-next",
            prevEl: ".custom-prev"
        },
        breakpoints: {
            768: { slidesPerView: 2.2 },
            1024: { slidesPerView: 2.8 }
        }
    });
}

createSwiper(".news-swiper", ".news-pagination");
createSwiper(".gallery-swiper", ".gallery-pagination");
createSwiper(".events-swiper", ".events-pagination");
createSwiper(".shiraz-swiper", ".shiraz-pagination");

/* TAB switching */
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active-tab"));
        btn.classList.add("active-tab");

        document.querySelectorAll(".tab-panel")
            .forEach(p=>p.classList.add("hidden"));

        document.getElementById(btn.dataset.tab)
            .classList.remove("hidden");
    };
});

/////////////////////////////

// شبیه‌ساز داده‌های دریافتی از API
const apiData = [
    {
        id: 1,
        title: "فرهنگ و هنر",
        desc: "شیراز زادگاه حافظ و سعدی است؛ هر شب دوستداران ادب برای فال و غزل به آرامگاه شاعر محبوب‌شان در حافظیه سر می‌زنند و حال‌وهوای کاملاً فرهنگی را تجربه می‌کنند.",
        image: "./images/cards/tblShirazInfoCards_fldEtelaatShahriImg_1.jpg",
        stats: [
            { label: "فستیوال هنری", value: "۱" },
            { label: "فرهنگستان ادبی", value: "۱۰" },
            { label: "موزه‌ها", value: "+۲۰" }
        ]
    },
    {
        id: 2,
        title: "نقشه گردشگری شیراز",
        desc: "نقشه تعاملی گردشگری شهر، جاذبه‌ها، رستوران‌ها و مسیرهای حمل‌ونقل را یکجا نمایش می‌دهد تا برنامه‌ریزی سفر در تلفن همراهتان ساده و سریع باشد.",
        image: "./images/cards/tblShirazInfoCards_fldFarhangImg_1.jpg",
        stats: [
            { label: "نقشه آفلاین ", value: "۱۷" },
            { label: "دانلود شده", value: "۳" },
            { label: "مساحت برنامه ", value: "۵" }
        ]
    },
    {
        id: 3,
        title: "اطلاعات شهری",
        desc: "شیراز با جمعیتی نزدیک به ۱.۷ میلیون نفر در سال ۲۰۲۵، قلب اداری و تاریخی استان فارس است. شهری که به باغ های باستانی و لقب شهر شعر شهره دارد.",
        image: "./images/cards/tblShirazInfoCards_fldMazahbiImg_1.jpg",
        stats: [
            { label: "مناطق شهرداری", value: "۱۱" },
            { label: "ارباب صنایع", value: "۱۵۰۰" },
            { label: "مساحت شهر", value: "۲۱۰KM" }
        ]
    }
];




// لیست رنگ‌های تم (پاستلی و شیک مطابق عکس)
const themeColors = [
    '#C4B5FD', // بنفش ملایم
    '#FDE047', // زرد خردلی ملایم
    '#67E8F9', // آبی فیروزه‌ای
    '#FDA4AF', // صورتی ملایم
    '#BEF264'  // سبز لیمویی
];

function renderCards() {
    const container = document.getElementById('cards-container');
    
    container.innerHTML = apiData.map(item => {
        // انتخاب رنگ رندوم از لیست
        const randomColor = themeColors[Math.floor(Math.random() * themeColors.length)];
        
        return `
            <article class="custom-card" style="--card-theme-color: ${randomColor}">
                <div class="card-bg-glow"></div>
                
                <div class="card-image-wrapper">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                
                <div class="card-body">
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-desc">${item.desc}</p>
                </div>
                
                <div class="card-divider"></div>
                
                <div class="card-footer">
                    <div class="stats-badge">
                        ${item.stats.map(stat => `
                            <div class="stat-item">
                                <span class="stat-value">${stat.value}</span>
                                <span class="stat-label">${stat.label}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="favorite-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                            <path d="M240,94c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,220.66,16,164,16,94a62,62,0,0,1,105.82-44H134.18A62,62,0,0,1,240,94Z"></path>
                        </svg>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

// اجرا کردن تابع بعد از لود شدن صفحه
document.addEventListener('DOMContentLoaded', renderCards);













// مربوط به نستعلیقه 

// شبیه‌سازی داده‌های API
const poems = [
    {
        id: 1,
        hemistich1: "اگر آن ترک شیرازی به دست آرد دل ما را",
        hemistich2: "به خال هندویش بخشم سمرقند و بخارا را"
    },
    {
        id: 2,
        hemistich1: "الا یا ایها الساقی ادر کاسا و ناولها",
        hemistich2: "که عشق آسان نمود اول ولی افتاد مشکل‌ها"
    },
    {
        id: 3,
        hemistich1: "بنی آدم اعضای یکدیگرند",
        hemistich2: "که در آفرینش ز یک گوهرند"
    }
];

let currentPoemIndex = 0; // نگهدارنده ایندکس شعر فعلی

const hemistich1Element = document.getElementById('current-hemistich-1');
const hemistich2Element = document.getElementById('current-hemistich-2');
const prevBtn = document.getElementById('prev-poem-btn');
const nextBtn = document.getElementById('next-poem-btn');

// تابع برای نمایش شعر
function displayPoem(index) {
    // افزودن کلاس برای انیمیشن محو شدن
    hemistich1Element.classList.add('poem-hidden');
    hemistich2Element.classList.add('poem-hidden');

    setTimeout(() => {
        const poem = poems[index];
        hemistich1Element.textContent = poem.hemistich1;
        hemistich2Element.textContent = poem.hemistich2;

        // حذف کلاس برای انیمیشن ظاهر شدن
        hemistich1Element.classList.remove('poem-hidden');
        hemistich2Element.classList.remove('poem-hidden');
    }, 500); // زمان تأخیر برابر با مدت انیمیشن CSS
}

// تابع برای رفتن به شعر بعدی
function nextPoem() {
    currentPoemIndex = (currentPoemIndex + 1) % poems.length; // حلقه زدن بین شعرها
    displayPoem(currentPoemIndex);
}

// تابع برای رفتن به شعر قبلی
function prevPoem() {
    currentPoemIndex = (currentPoemIndex - 1 + poems.length) % poems.length; // حلقه زدن بین شعرها
    displayPoem(currentPoemIndex);
}

// گوش دادن به کلیک دکمه‌ها
nextBtn.addEventListener('click', nextPoem);
prevBtn.addEventListener('click', prevPoem);

// نمایش اولین شعر هنگام بارگذاری صفحه
document.addEventListener('DOMContentLoaded', () => {
    displayPoem(currentPoemIndex);
});

// ********** شبیه‌سازی دریافت داده از API (این بخش رو باید با کد واقعی API خودت جایگزین کنی) **********
async function fetchPoemsFromAPI() {
    try {
        // فرض می‌کنیم API شما یک آرایه از اشعار مشابه ساختار 'poems' بالا برمی‌گرداند
        // const response = await fetch('YOUR_POEMS_API_ENDPOINT');
        // const apiPoems = await response.json();
        // poems = apiPoems; // به‌روزرسانی آرایه poems با داده‌های واقعی

        // بعد از دریافت داده‌ها، اولین شعر رو نمایش بده
        displayPoem(currentPoemIndex);
    } catch (error) {
        console.error("خطا در دریافت اشعار از API:", error);
        // اینجا می‌تونی یک پیام خطا به کاربر نشون بدی
    }
}

// فراخوانی تابع دریافت API (اگر از API واقعی استفاده می‌کنی، این خط رو فعال کن)
// fetchPoemsFromAPI();


