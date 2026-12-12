const services=[['Website Development','Modern, responsive and performance-focused websites.','<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M1 20h22"/>'],['HR Analytics','Data-driven insights for human resources management.','<path d="m4 20 4-1 12-12-4-4L4 15zM13 6l5 5"/>'],['Digital Products','Website templates and ready-to-use resources.','<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>'],['Business Solutions','Forms, bookings, payments and workflow solutions.','<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>']];
const projects = [

  [
    'AARIO — Fashion E-Commerce',
    'Fashion shopping platform with Firebase, Razorpay and admin dashboard.',
    'aario.png',
    'https://aryandhiman6395-sudo.github.io/Shopping-1/'
  ],

  [
    'Birthday — Wishing Website',
    'Beautiful wishes, joyful animations and unforgettable memories.',
    'birthday.png',
    'https://aryandhiman6395-sudo.github.io/HappyBirthday/'
  ],

  [
    'Habbit Tracker — Dashboard',
    'Local desktop & mobile storage with dashboard and automation.',
    'habbit.png',
    'https://aryandhiman6395-sudo.github.io/habbit/'
  ],

  [
    'Portfolio — Fashion & Design',
    'A stylish, responsive portfolio with premium visuals and seamless navigation.',
    'fashion.png',
    'https://github.com/aryandhiman6395-sudo/honey_portfolio'
  ]

];

const modal=document.querySelector('#modal'), body=document.querySelector('#modalBody');
function show(html){body.innerHTML=html;modal.showModal()}
function enquire(service){document.querySelector('#serviceSelect').value=service;modal.close();location.hash='contact'}
services.forEach(([name,desc,icon],i)=>{const el=document.createElement('button');el.className='card service';el.style.setProperty('--i',i);el.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</svg><h3>${name}</h3><p>${desc}</p>`;el.onclick=()=>{show(`<h2>${name}</h2><p>${desc}</p><p>Tell me your requirements to discuss scope, timeline and pricing.</p><button class="button" id="enquire">Request a quote ↗</button>`);document.querySelector('#enquire').onclick=()=>enquire(name)};document.querySelector('#serviceGrid').append(el)});
projects.forEach(([name, desc, img, url], i) => {

  const el = document.createElement('button');

  el.type = 'button';

  el.className = 'card project';

  el.style.setProperty('--i', i);

  el.innerHTML = `

    ${img
      ? `<img src="assets/${img}"
          alt="${name} concept preview"
          loading="lazy">`
      : '<div class="project-art">AD. Portfolio</div>'
    }

    <div class="project-info">

      <h3>${name}</h3>

      <p>${desc}</p>

      <span class="preview-btn">
        Preview
      </span>

    </div>

  `;

  el.onclick = () => {

    if (!url || url.includes('your-')) {

      show(`
        <h2>${name}</h2>
        <p>Live preview coming soon.</p>
      `);

      return;

    }

    openWebsitePreview(name, url);

  };

  document.querySelector('#projectGrid').append(el);

});

document.querySelector('.close').onclick=()=>modal.close();modal.addEventListener('close',()=>body.replaceChildren());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});document.querySelector('#watch').onclick=()=>show('<h2>Portfolio introduction</h2><video controls autoplay muted playsinline src="assets/intro.mp4"></video><p>Animated portfolio introduction.</p>');
const menu=document.querySelector('.menu'),links=document.querySelector('.links');menu.onclick=()=>{menu.setAttribute('aria-expanded',String(links.classList.toggle('open')))};links.querySelectorAll('a').forEach(a=>a.onclick=()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e))}
document.querySelector('#contactForm').onsubmit=e=>{e.preventDefault();const data=new FormData(e.target);const content=[...data].map(([k,v])=>`${k}: ${v}`).join('\n');const url=URL.createObjectURL(new Blob([content],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='project-enquiry.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);document.querySelector('#formStatus').textContent='Enquiry downloaded. No message has been sent.'};
// =================================
// SHOP PRODUCTS
// =================================

const shopProducts = [

  {
    id: 1,
    name: "Premium Fashion Website",
    category: "ecommerce",
    image: "assets/aura.webp"
  },

  {
    id: 2,
    name: "Digital Agency Website",
    category: "other",
    image: "assets/allhanded.webp"
  },

  {
    id: 3,
    name: "AI Assistant Template",
    category: "other",
    image: "assets/jaarvix.webp"
  },

  {
    id: 4,
    name: "HR Analytics Dashboard",
    category: "excel",
    image: "https://placehold.co/600x450/e5f1e8/176b38?text=Excel+Dashboard"
  },

  {
    id: 5,
    name: "Premium Portfolio Template",
    category: "portfolio",
    image: "https://placehold.co/600x450/f0f0f0/111111?text=Portfolio+Website"
  },

  {
    id: 6,
    name: "Expense Tracker",
    category: "excel",
    image: "https://placehold.co/600x450/e8e3ff/512da8?text=Expense+Tracker"
  }

];

// =================================
// DISPLAY PRODUCTS
// =================================

function renderShopProducts(category = "all") {

  const grid = document.getElementById("shopGrid");

  if (!grid) return;

  const filteredProducts =
    category === "all"
      ? shopProducts
      : shopProducts.filter(
          product => product.category === category
        );

  grid.innerHTML = filteredProducts.map((product, index) => `

    <article class="shop-card"
      style="animation-delay:${index * 80}ms">

      <div class="shop-image">

        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
        >

      </div>

      <div class="shop-content">

        <h3>${product.name}</h3>

        <div class="shop-actions">

          <button type="button" class="shop-btn">
            Buy
          </button>

          <button type="button" class="shop-btn">
            Preview
          </button>

        </div>

      </div>

    </article>

  `).join("");

}

// =================================
// CATEGORY FILTERING
// =================================

document.querySelectorAll(".shop-filter")
.forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".shop-filter")
    .forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    renderShopProducts(button.dataset.filter);

  });

});

renderShopProducts();
