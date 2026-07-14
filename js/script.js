
// let userInfo = document.querySelector("#user_info");
// let userD = document.querySelector("#user");
// let links = document.querySelector("#links");

// if (localStorage.getItem("username")) {
//   if (links) links.remove();
//   if (userInfo && userD) {
//     userInfo.style.display = "flex";
//     userD.innerHTML = localStorage.getItem("username");
//   }
// }
// let logOutBtn = document.querySelector("#logout")
// logOutBtn.addEventListener("click",function(){

//   localStorage.clear();
//   setTimeout(()=>{ 
//     window.location="login.html";
// },1500)
// })



// //////////////////////////////////////////////////////////////////////////
// let allProducts = document.querySelector(".products");
// let products = [
//   { id: 1, title: "Whisper of Love", imageUrl: "images/f4.jpg" },
//   { id: 2, title: "Rosy Heart", imageUrl: "images/f1.jpg" },
//   { id: 3, title: "Morning Joy", imageUrl: "images/f2.jpg" },
//   { id: 4, title: "Romance Night", imageUrl: "images/y1.jpg" },
//   { id: 5, title: "Spring Breeze", imageUrl: "images/y2.jpg" },
//   { id: 6, title: "Scarlet Pulse", imageUrl: "images/i3.jpg" },
//   { id: 7, title: "Queen of the Dayt", imageUrl: "images/i1.jpg" },
//   { id: 8, title: "Jasmine Tale", imageUrl: "images/i2.jpg" },
//   { id: 9, title: "Surprise Bliss", imageUrl: "images/i4.jpg" }
// ];

// function drawItems() {
//   let y = products.map((item) => {
//     return `
//         <div class="product_item">
//             <img class="product_item_img" src="${item.imageUrl}" alt="">
//             <h2>${item.title}</h2>
//             <p>Where beauty and Elegence meets perfection.</p>
//             <span>Made with love</span>

//             <div class="product_item_action">
//                 <i class="far fa-heart fav"></i>
//                 <button class="add_to_cart" onclick="addToCart(${item.id})">Add To Cart</button>
//             </div>
//         </div>
//     `;
//   });
//   if (allProducts) allProducts.innerHTML = y.join("");
// }
// drawItems();


// let badge = document.querySelector(".badge")



//  let addedItem = [];

//   if (localStorage.getItem("username")) {
//     function addToCart(id) {
//   let choosenItem = products.find((item) => item.id === id);
//   if (cartProductDiv && choosenItem) {
//     cartProductDiv.innerHTML += `<p>${choosenItem.title}</p>`;
//     console.log(id); 
//     addedItem = [...addedItem , choosenItem]
//             localStorage.setItem("ProductsInCart" , JSON.stringify(addedItem) )
          
//             let cartProductsLength = document.querySelectorAll(".carts_products div p")
//             // console.log(cartProductsLength.length)
//             badge.style.display ="block";
//             badge.innerHTML = cartProductsLength.length;
//   }
// }
//   } else {
//     window.location = "login.html";
//   }


// let cartProductDiv = document.querySelector(".carts_products div");



// //////////////////////////////////////////////////////////////////////////
// let shoppingCartIcon = document.querySelector(".shopping_cart");
// let cartsProducts = document.querySelector(".carts_products");

// if (shoppingCartIcon && cartsProducts) {
//   shoppingCartIcon.addEventListener("click", opencart);
// }

// function opencart() {
//   if (cartProductDiv && cartProductDiv.innerHTML !== "") {
//     if (cartsProducts.style.display == "block") {
//       cartsProducts.style.display = "none";
//     } else {
//       cartsProducts.style.display = "block";
//     }
//   }
// }



let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

if (localStorage.getItem("username")) {
  if (links) links.remove();
  if (userInfo && userD) {
    userInfo.style.display = "flex";
    userD.innerHTML = localStorage.getItem("username");
  }
}
let logOutBtn = document.querySelector("#logout");
logOutBtn.addEventListener("click", function () {
  localStorage.clear();
  setTimeout(() => {
    window.location = "login.html";
  }, 1500);
});

//////////////////////////////////////////////////////////////////////////
let allProducts = document.querySelector(".products");
let products = [
  { id: 1, title: "Whisper of Love", imageUrl: "images/f4.jpg", price: 50 },
  { id: 2, title: "Rosy Heart", imageUrl: "images/f1.jpg", price: 40 },
  { id: 3, title: "Morning Joy", imageUrl: "images/f2.jpg", price: 45 },
  { id: 4, title: "Romance Night", imageUrl: "images/y1.jpg", price: 60 },
  { id: 5, title: "Spring Breeze", imageUrl: "images/y2.jpg", price: 55 },
  { id: 6, title: "Scarlet Pulse", imageUrl: "images/i3.jpg", price: 70 },
  { id: 7, title: "Queen of the Dayt", imageUrl: "images/i1.jpg", price: 65 },
  { id: 8, title: "Jasmine Tale", imageUrl: "images/i2.jpg", price: 50 },
  { id: 9, title: "Surprise Bliss", imageUrl: "images/i4.jpg", price: 80 },
];

function drawItems() {




document.getElementById('search-btn').addEventListener('click', () => {
  const searchValue = document.getElementById('search-input').value.toLowerCase().trim();
  if (!searchValue) {
    // لو فاضي، عرض كل المنتجات
    drawItems();
    return;
  }
  
  const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchValue));
  drawFilteredItems(filteredProducts);
});

function drawFilteredItems(items) {
  let html = items.map(item => `
    <div class="product_item">
      <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
      <h2>${item.title}</h2>
      <p>Where beauty and Elegence meets perfection.</p>
      <span>Made with love</span>

      <div class="product_item_action">
        <i class="far fa-heart fav"></i>
        <button class="add_to_cart" onclick="addToCart(${item.id})">Add To Cart</button>
      </div>
    </div>
  `).join("");
  
  allProducts.innerHTML = html;
}































  let y = products.map((item) => {
    return `
        <div class="product_item">
            <img class="product_item_img" src="${item.imageUrl}" alt="">
            <h2>${item.title}</h2>
            <p>Where beauty and Elegence meets perfection.</p>
            <span>Made with love</span>
            <p>Price: $${item.price}</p>

            <div class="product_item_action">
                <i class="far fa-heart fav"></i>
                <button class="add_to_cart" onclick="addToCart(${item.id})">Add To Cart</button>
            </div>
        </div>
    `;
  });
  if (allProducts) allProducts.innerHTML = y.join("");
}
drawItems();

let badge = document.querySelector(".badge");

let addedItem = [];

if (localStorage.getItem("username")) {
  function addToCart(id) {
    let choosenItem = products.find((item) => item.id === id);
    if (cartProductDiv && choosenItem) {
      cartProductDiv.innerHTML += `<p>${choosenItem.title} - $${choosenItem.price}</p>`;
      addedItem = [...addedItem, choosenItem];
      localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));

      let cartProductsLength = document.querySelectorAll(".carts_products div p");
      badge.style.display = "block";
      badge.innerHTML = cartProductsLength.length;
    }
  }
} else {
  window.location = "login.html";
}

let cartProductDiv = document.querySelector(".carts_products div");

//////////////////////////////////////////////////////////////////////////
let shoppingCartIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");

if (shoppingCartIcon && cartsProducts) {
  shoppingCartIcon.addEventListener("click", opencart);
}

function opencart() {
  if (cartProductDiv && cartProductDiv.innerHTML !== "") {
    if (cartsProducts.style.display == "block") {
      cartsProducts.style.display = "none";
    } else {
      cartsProducts.style.display = "block";
    }
  }
}
document.querySelectorAll('.fav').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');  // يضيف/يشيل كلاس active عشان يغير اللون
  });
});
