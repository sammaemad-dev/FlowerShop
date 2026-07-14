
// let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

// // مكان عرض المنتجات
// let allProducts = document.querySelector(".products");

// function drawCartProducts() {
//     if (cartItems.length === 0) {
//         allProducts.innerHTML = `<h2 style="text-align:center;margin-top:50px;">Your cart is empty 🙁</h2>`;
//         return;
//     }

//     let y = cartItems.map((item) => {
//         return `
//             <div class="product_item">
//                 <img class="product_item_img" src="${item.imageUrl}" alt="">
//                 <h2>${item.title}</h2>
//                 <p>Where beauty and Elegence meets perfection.</p>
//                 <span>Made with love</span>

//                 <div class="product_item_action">
//                     <button class="add_to_cart" onclick="removeFromCart(${item.id})">
//                         Remove From Cart
//                     </button>
//                 </div>
//             </div>
//         `;
//     });

//     allProducts.innerHTML = y.join("");
// }

// drawCartProducts();

// // حذف عنصر من السلة
// function removeFromCart(id) {
//     cartItems = cartItems.filter((item) => item.id !== id);

//     localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));

//     drawCartProducts();
// }

// let allProducts = document.querySelector(".products");

// function drawCartProducts() {
//   let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];

//   if (cartItems.length === 0) {
//     allProducts.innerHTML = `<h2 style="text-align:center;margin-top:50px;">Your cart is empty 🙁</h2>`;
//     return;
//   }

//   let totalPrice = 0;

//   let y = cartItems.map((item) => {
//     totalPrice += item.price * item.qty;

//     return `
//       <div class="product_item">
//           <img class="product_item_img" src="${item.imageUrl}" alt="">
//           <h2>${item.title}</h2>
//           <p>Price: $${item.price}</p>
//           <p>Quantity: ${item.qty}</p>
//           <div class="product_item_action">
//               <button class="add_to_cart" onclick="removeFromCart(${item.id})">Remove From Cart</button>
//           </div>
//       </div>
//     `;
//   });

//   y.push(`<h3 style="margin-top: 20px;">Total Price: $${totalPrice.toFixed(2)}</h3>`);

//   allProducts.innerHTML = y.join("");
// }

// drawCartProducts();

// function removeFromCart(id) {
//   let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
//   cartItems = cartItems.filter((item) => item.id !== id);
//   localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
//   drawCartProducts();
// }


let allProducts = document.querySelector(".products");
let totalPriceEl = document.createElement("p");
totalPriceEl.style.fontWeight = "bold";
totalPriceEl.style.fontSize = "18px";

function drawCartProducts() {
  let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  if (cart.length === 0) {
    allProducts.innerHTML = "<p>Your cart is empty.</p>";
    totalPriceEl.innerHTML = "";
    return;
  }

  let productsHtml = cart.map(item => {
    return `
      <div class="product_item">
        <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
        <h2>${item.title}</h2>
        <p>Price: $${item.price}</p>
        <p>Quantity: 
          <button onclick="changeQty(${item.id}, -1)">-</button>
          ${item.qty}
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </p>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join("");

  allProducts.innerHTML = productsHtml;

  // حساب السعر الكلي
  let totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  totalPriceEl.innerHTML = `Total Price: $${totalPrice.toFixed(2)}`;

  allProducts.appendChild(totalPriceEl);
}

function changeQty(id, change) {
  let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  let product = cart.find(item => item.id === id);
  if (!product) return;

  product.qty += change;
  if (product.qty < 1) product.qty = 1; // الكمية لا تقل عن 1

  localStorage.setItem("ProductsInCart", JSON.stringify(cart));
  drawCartProducts();
  updateCartBadge();
}

function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("ProductsInCart", JSON.stringify(cart));
  drawCartProducts();
  updateCartBadge();
}

// في بداية تحميل الصفحة نرسم المنتجات
drawCartProducts();
