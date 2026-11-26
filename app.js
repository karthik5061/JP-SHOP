const products = [
  {id:"clay-vase",name:"Sunday clay vase",category:"home",categoryLabel:"Objects for the home",price:1450,color:"#d9d0c0",badge:"Small batch",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a warm clay vase"><rect width="420" height="445" fill="#e3ded2"/><circle cx="320" cy="97" r="62" fill="#e9c78f"/><path d="M0 303h420v142H0z" fill="#d3cabb"/><path d="M184 156c-1-34 8-55 26-55s27 21 26 55c39 21 58 55 54 118-5 72-34 117-80 117s-75-45-80-117c-4-63 15-97 54-118Z" fill="#a8674c"/><path d="M199 101h22v67h-22z" fill="#965b43"/><ellipse cx="210" cy="101" rx="11" ry="4" fill="#754331"/><path d="M158 282c6 57 24 94 52 94s46-37 52-94" fill="none" stroke="#bb8268" stroke-width="3" opacity=".65"/><path d="M210 166 193 47m17 119 37-91m-37 91-51-64" stroke="#67704e" stroke-width="3" fill="none"/><path d="M193 82c-29 2-43-11-45-35 27-2 42 10 45 35Zm31 21c0-27 13-42 39-46 1 27-12 42-39 46Zm-24-31c-4-25 5-43 29-53 8 26-1 44-29 53Z" fill="#717957"/><path d="M80 375h262" stroke="#c1b9aa" stroke-width="2"/></svg>`},
  {id:"everyday-mug",name:"The everyday mug",category:"table",categoryLabel:"For slow mornings",price:890,color:"#deded2",badge:"Best loved",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a sage ceramic mug"><rect width="420" height="445" fill="#dedfd5"/><circle cx="96" cy="91" r="51" fill="#e9c78f"/><path d="M0 332h420v113H0z" fill="#ceccbf"/><ellipse cx="193" cy="337" rx="112" ry="17" fill="#c2bdad"/><path d="M114 165h160l-12 160c-2 27-24 45-48 45h-38c-24 0-46-18-48-45l-14-160Z" fill="#859078"/><path d="M270 193h26c34 0 49 21 45 52-4 32-24 47-56 43" fill="none" stroke="#75816d" stroke-width="17"/><ellipse cx="194" cy="166" rx="80" ry="12" fill="#6f7965"/><ellipse cx="194" cy="168" rx="69" ry="7" fill="#4b5448"/><path d="M134 204c9-14 23-17 38-10" stroke="#b4bca9" stroke-width="3" fill="none" opacity=".8"/><path d="M134 377h130" stroke="#6e7965" stroke-width="4" stroke-linecap="round"/><path d="M170 116c-8-14 11-21 4-36m35 36c-7-13 12-20 5-35" fill="none" stroke="#a2a18f" stroke-width="2" stroke-linecap="round"/><path d="M67 351h286" stroke="#bcb8aa" stroke-width="2"/></svg>`},
  {id:"amber-candle",name:"After hours candle",category:"home",categoryLabel:"A little evening ritual",price:1190,color:"#e4d9c9",badge:"Hand poured",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of an amber candle"><rect width="420" height="445" fill="#e6dccd"/><circle cx="321" cy="96" r="66" fill="#eac98d"/><path d="M0 332h420v113H0z" fill="#d1c7b8"/><ellipse cx="208" cy="365" rx="108" ry="16" fill="#b9ad9c" opacity=".56"/><rect x="130" y="173" width="156" height="181" rx="25" fill="#a65e3c"/><path d="M139 195h138v116H139z" fill="#b8734c"/><rect x="149" y="240" width="118" height="72" fill="#e8dcc8"/><path d="M209 134c-17 19-17 34 0 48 17-14 17-29 0-48Z" fill="#d59c5e"/><path d="M209 168v27" stroke="#61543f" stroke-width="3"/><text x="208" y="268" text-anchor="middle" fill="#59604d" font-family="Georgia" font-size="13" letter-spacing="3">MORROW</text><text x="208" y="289" text-anchor="middle" fill="#777669" font-family="Arial" font-size="8" letter-spacing="2">CEDAR / FIG</text><path d="M68 374h285" stroke="#bbb1a2" stroke-width="2"/><path d="M118 158c10-15 19-20 34-21m134 22c-7-14-16-19-28-21" stroke="#9c927f" stroke-width="2" fill="none"/></svg>`},
  {id:"market-tote",name:"Market day tote",category:"carry",categoryLabel:"Made to go places",price:1690,color:"#ded8cb",badge:"Everyday essential",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a natural canvas tote bag"><rect width="420" height="445" fill="#e1ddd2"/><circle cx="314" cy="105" r="58" fill="#e7c68e"/><path d="M0 340h420v105H0z" fill="#d2ccbf"/><ellipse cx="211" cy="359" rx="122" ry="15" fill="#bcb6aa" opacity=".55"/><path d="M117 164h188l-18 194H135l-18-194Z" fill="#c3b698"/><path d="M155 174v-48c0-41 24-61 56-61s56 20 56 61v48" fill="none" stroke="#a99b7d" stroke-width="15"/><path d="M153 175v-49c0-32 20-48 42-48s42 16 42 48v49" fill="none" stroke="#d5c9ae" stroke-width="7"/><path d="M143 189h137" stroke="#d9cdb5" stroke-width="3"/><text x="211" y="268" text-anchor="middle" fill="#65705a" font-family="Georgia" font-size="22" letter-spacing="2">morrow</text><path d="M183 282c15 11 42 11 57 0" fill="none" stroke="#85856f" stroke-width="2"/><path d="M145 343h132" stroke="#aa9e83" stroke-width="2"/><path d="M83 379h259" stroke="#c2bcaf" stroke-width="2"/></svg>`},
  {id:"olive-plates",name:"Olive side plates · set of 2",category:"table",categoryLabel:"For sharing, always",price:1850,color:"#d9ded1",badge:"Set of two",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of two olive green stoneware plates"><rect width="420" height="445" fill="#dfe2d7"/><path d="M0 334h420v111H0z" fill="#cccec2"/><ellipse cx="227" cy="247" rx="122" ry="108" fill="#a1a48b"/><ellipse cx="227" cy="247" rx="93" ry="81" fill="#d9d5c7"/><ellipse cx="227" cy="247" rx="77" ry="66" fill="#e4e0d3"/><ellipse cx="161" cy="300" rx="87" ry="74" fill="#788166"/><ellipse cx="161" cy="300" rx="64" ry="54" fill="#d4d1c2"/><ellipse cx="161" cy="300" rx="51" ry="43" fill="#e4dfd2"/><path d="M210 167c42 12 74 46 82 87m-169 52c15 27 43 43 73 47" fill="none" stroke="#babaa5" stroke-width="2"/><path d="M71 367h281" stroke="#b6b7a9" stroke-width="2"/><circle cx="91" cy="91" r="41" fill="#e9c78f"/></svg>`},
  {id:"bedside-lamp",name:"Little light table lamp",category:"home",categoryLabel:"For softer evenings",price:2450,color:"#dedbd1",badge:"New arrival",art:`<svg viewBox="0 0 420 445" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a small ceramic table lamp"><rect width="420" height="445" fill="#e2ded4"/><circle cx="312" cy="105" r="66" fill="#e8c890"/><path d="M0 337h420v108H0z" fill="#d0c8ba"/><path d="M210 139v145" stroke="#7d806d" stroke-width="7"/><path d="m138 173 29-76h86l29 76c-39 20-105 20-144 0Z" fill="#bd956b"/><path d="m155 161 20-51h70l20 51c-31 14-78 14-110 0Z" fill="#d6b88c"/><ellipse cx="210" cy="292" rx="61" ry="21" fill="#7a826c"/><path d="M149 292c3 37 28 57 61 57s58-20 61-57" fill="#929a7e"/><ellipse cx="210" cy="349" rx="44" ry="10" fill="#747b64"/><path d="M158 302c15 12 89 13 104 0" fill="none" stroke="#adb39c" stroke-width="2"/><path d="M67 375h286" stroke="#bab3a6" stroke-width="2"/></svg>`}
];

const money = new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0});
const freeShippingAt = 1999;
const deliveryFee = 99;
const grid = document.querySelector("#product-grid");
const cartCount = document.querySelector("#cart-count");
const cartItems = document.querySelector("#cart-items");
const cartFooter = document.querySelector("#cart-footer");
const cartEmpty = document.querySelector("#cart-empty");
const cartDrawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const checkoutModal = document.querySelector("#checkout-modal");
const successModal = document.querySelector("#order-success");
let activeCategory = "all";
let searchTerm = "";
let sortMode = "featured";
let toastTimer;
let cart = readCart();

function readCart(){
  try { const saved=JSON.parse(localStorage.getItem("morrow-cart")||"[]"); return Array.isArray(saved)?saved.filter(line=>products.some(p=>p.id===line.id)&&Number.isInteger(line.quantity)&&line.quantity>0):[]; }
  catch { return []; }
}
function saveCart(){ localStorage.setItem("morrow-cart",JSON.stringify(cart)); }
function productById(id){ return products.find(product=>product.id===id); }
function cartQuantity(){ return cart.reduce((sum,line)=>sum+line.quantity,0); }
function cartSubtotal(){ return cart.reduce((sum,line)=>sum+productById(line.id).price*line.quantity,0); }

function renderProducts(){
  let shown=products.filter(product=>activeCategory==="all"||product.category===activeCategory).filter(product=>`${product.name} ${product.categoryLabel}`.toLowerCase().includes(searchTerm));
  if(sortMode==="low") shown.sort((a,b)=>a.price-b.price);
  if(sortMode==="high") shown.sort((a,b)=>b.price-a.price);
  grid.innerHTML=shown.map(product=>`<article class="product-card"><div class="product-visual" style="background:${product.color}">${product.art}<span class="product-badge">${product.badge}</span><button class="quick-add" data-add="${product.id}" aria-label="Add ${product.name} to bag">Add to bag&nbsp; +</button></div><div class="product-info"><h3>${product.name}</h3><p class="product-price">${money.format(product.price)}</p><p class="product-meta">${product.categoryLabel}</p></div></article>`).join("");
  document.querySelector("#empty-search").hidden=shown.length>0;
}

function renderCart(){
  const quantity=cartQuantity();
  const subtotal=cartSubtotal();
  cartCount.textContent=quantity;
  document.querySelector("#bag-item-count").textContent=`(${quantity})`;
  cartEmpty.classList.toggle("is-visible",quantity===0);
  cartItems.hidden=quantity===0;
  cartFooter.hidden=quantity===0;
  cartItems.innerHTML=cart.map(line=>{const product=productById(line.id);return `<article class="cart-row"><div class="cart-thumb">${product.art}</div><div><h3>${product.name}</h3><p>${money.format(product.price)}</p><div class="quantity-control" aria-label="Quantity for ${product.name}"><button data-quantity="${product.id}" data-delta="-1" aria-label="Remove one ${product.name}">−</button><span>${line.quantity}</span><button data-quantity="${product.id}" data-delta="1" aria-label="Add one ${product.name}">+</button></div><button class="remove-item" data-remove="${product.id}">Remove</button></div><strong class="cart-row-price">${money.format(product.price*line.quantity)}</strong></article>`}).join("");
  document.querySelector("#cart-subtotal").textContent=money.format(subtotal);
  const remaining=Math.max(0,freeShippingAt-subtotal);
  document.querySelector("#shipping-message").textContent=remaining?`Add ${money.format(remaining)} more for complimentary delivery.`:"Lovely. Your delivery is on us.";
  document.querySelector("#shipping-progress").style.width=`${Math.min(100,subtotal/freeShippingAt*100)}%`;
}

function renderCheckout(){
  document.querySelector("#checkout-items").innerHTML=cart.map(line=>{const product=productById(line.id);return `<div class="checkout-item">${product.art}<span><strong>${product.name}</strong><small>Qty ${line.quantity}</small></span><span>${money.format(product.price*line.quantity)}</span></div>`}).join("");
  const subtotal=cartSubtotal();
  const shipping=subtotal===0||subtotal>=freeShippingAt?0:deliveryFee;
  document.querySelector("#checkout-subtotal").textContent=money.format(subtotal);
  document.querySelector("#checkout-shipping").textContent=shipping===0?"Complimentary":money.format(shipping);
  document.querySelector("#checkout-total").textContent=money.format(subtotal+shipping);
}

function showToast(message){
  const toast=document.querySelector("#toast");toast.textContent=message;toast.classList.add("is-visible");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("is-visible"),2100);
}
function openCart(){renderCart();overlay.hidden=false;cartDrawer.classList.add("is-open");cartDrawer.setAttribute("aria-hidden","false");document.body.classList.add("locked");document.querySelector(".close-drawer").focus();}
function closeCart(){cartDrawer.classList.remove("is-open");cartDrawer.setAttribute("aria-hidden","true");overlay.hidden=true;if(!checkoutModal.classList.contains("is-open")&&!successModal.classList.contains("is-open"))document.body.classList.remove("locked");}
function openCheckout(){if(cart.length===0){showToast("Your bag is still waiting for its first find.");return;}closeCart();renderCheckout();checkoutModal.classList.add("is-open");checkoutModal.setAttribute("aria-hidden","false");document.body.classList.add("locked");window.scrollTo(0,0);}
function closeCheckout(){checkoutModal.classList.remove("is-open");checkoutModal.setAttribute("aria-hidden","true");document.body.classList.remove("locked");}

grid.addEventListener("click",event=>{
  const button=event.target.closest("[data-add]");if(!button)return;
  const id=button.dataset.add;const line=cart.find(item=>item.id===id);
  if(line)line.quantity++;else cart.push({id,quantity:1});
  saveCart();renderCart();showToast(`${productById(id).name} added to your bag.`);
});
document.querySelectorAll(".category-tab").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab").forEach(tab=>tab.classList.remove("is-active"));button.classList.add("is-active");activeCategory=button.dataset.category;renderProducts();
}));
document.querySelector("#search-input").addEventListener("input",event=>{searchTerm=event.target.value.trim().toLowerCase();renderProducts();});
document.querySelector("#sort-select").addEventListener("change",event=>{sortMode=event.target.value;renderProducts();});
document.querySelector("#search-toggle").addEventListener("click",()=>{document.querySelector("#shop").scrollIntoView({behavior:"smooth"});setTimeout(()=>document.querySelector("#search-input").focus(),350);});
document.querySelector("#cart-trigger").addEventListener("click",openCart);
document.querySelector(".close-drawer").addEventListener("click",closeCart);
document.querySelector("#continue-shopping").addEventListener("click",()=>{closeCart();document.querySelector("#shop").scrollIntoView({behavior:"smooth"});});
overlay.addEventListener("click",closeCart);
cartItems.addEventListener("click",event=>{
  const quantityButton=event.target.closest("[data-quantity]");
  if(quantityButton){const line=cart.find(item=>item.id===quantityButton.dataset.quantity);line.quantity+=Number(quantityButton.dataset.delta);if(line.quantity<=0)cart=cart.filter(item=>item.id!==line.id);saveCart();renderCart();return;}
  const removeButton=event.target.closest("[data-remove]");if(removeButton){cart=cart.filter(item=>item.id!==removeButton.dataset.remove);saveCart();renderCart();}
});
document.querySelector("#checkout-button").addEventListener("click",openCheckout);
document.querySelector(".close-checkout").addEventListener("click",closeCheckout);
document.querySelector("#back-to-bag").addEventListener("click",()=>{closeCheckout();openCart();});
document.querySelector("#checkout-form").addEventListener("submit",event=>{
  event.preventDefault();if(!event.currentTarget.reportValidity())return;
  const reference=`MRW-${Math.random().toString(36).slice(2,7).toUpperCase()}`;
  document.querySelector("#order-number").textContent=reference;
  cart=[];saveCart();renderCart();closeCheckout();successModal.classList.add("is-open");successModal.setAttribute("aria-hidden","false");document.body.classList.add("locked");
});
document.querySelector("#done-button").addEventListener("click",()=>{successModal.classList.remove("is-open");successModal.setAttribute("aria-hidden","true");document.body.classList.remove("locked");document.querySelector("#shop").scrollIntoView({behavior:"smooth"});});
document.querySelector("#newsletter-form").addEventListener("submit",event=>{event.preventDefault();document.querySelector("#newsletter-message").textContent="Thanks — this sample storefront doesn't save email signups.";event.currentTarget.reset();});
document.addEventListener("keydown",event=>{
  if(event.key!=="Escape")return;
  if(successModal.classList.contains("is-open")){successModal.classList.remove("is-open");successModal.setAttribute("aria-hidden","true");document.body.classList.remove("locked");}
  else if(checkoutModal.classList.contains("is-open"))closeCheckout();
  else if(cartDrawer.classList.contains("is-open"))closeCart();
});

renderProducts();renderCart();
