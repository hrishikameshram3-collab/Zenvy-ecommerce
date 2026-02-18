// ================= HOME PAGE SLIDER =================
document.addEventListener("DOMContentLoaded", function () {

  // ===== HERO SLIDER =====
  const heroTrack = document.getElementById("heroSlider");

  if (heroTrack) {
    let heroIndex = 0;
    const heroSlides = heroTrack.children;
    const heroCount = heroSlides.length;

    setInterval(() => {
      heroIndex = (heroIndex + 1) % heroCount;
      heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;
    }, 2000);
  }


  // ===== NEW ARRIVAL SLIDER =====
  const arrivalTrack = document.getElementById("arrivalslider");

  if (arrivalTrack) {
    const slides = arrivalTrack.children;
    const slideWidth = 340; // image + margin
    const totalSlides = slides.length;

    let index = 0;

    setInterval(() => {
      index++;

      if (index >= totalSlides - 3) {
        index = 0;
      }

      arrivalTrack.style.transform =
        `translateX(-${index * slideWidth}px)`;

    }, 2000);
  }

});


//MEN SECTION//
//MEN DATA//
const products = {

  men: {
    categories: {

      tshirts: [
        { id: 1, name: "Basic Black T-Shirt", price: 799, img: "assets/men-tshirt1.jpeg" },
        { id: 2, name: "Printed T-Shirt", price: 899, img: "assets/men-tshirt2.jpeg" },
        { id: 3, name: "Oversized T-Shirt", price: 999, img: "assets/men-tshirt3.jpeg" },
        { id: 4, name: "Polo T-Shirt", price: 1099, img: "assets/men-tshirt4.jpeg" }
      ],

      shirts: [
        { id: 5, name: "Formal Shirt", price: 1299, img: "assets/men-shirt1.jpeg" },
        { id: 6, name: "Casual Shirt", price: 1199, img: "assets/men-shirt2.jpeg" },
        { id: 7, name: "Checked Shirt", price: 1399, img: "assets/men-shirt3.jpeg" },
        { id: 8, name: "Denim Shirt", price: 1499, img: "assets/men-shirt4.jpeg" }
      ],

      jeans: [
        { id: 9, name: "Slim Fit Jeans", price: 1599, img: "assets/men-jean1.jpeg" },
        { id: 10, name: "Regular Fit Jeans", price: 1499, img: "assets/men-jean2.jpeg" },
        { id: 11, name: "Blue Denim Jeans", price: 1699, img: "assets/men-jean3.jpeg" },
        { id: 12, name: "Black Jeans", price: 1799, img: "assets/men-jean4.jpeg" }
      ],

      jackets: [
        { id: 13, name: "Leather Jacket", price: 3499, img: "assets/men-jacket1.jpeg" },
        { id: 14, name: "Denim Jacket", price: 2499, img: "assets/men-jacket2.jpeg" },
        { id: 15, name: "Winter Jacket", price: 2999, img: "assets/men-jacket3.jpeg" },
        { id: 16, name: "Hooded Jacket", price: 2699, img: "assets/men-jacket4.jpeg" }
      ],

      socks: [
        { id: 17, name: "Ankle Socks", price: 299, img: "assets/men-sock1.jpeg" },
        { id: 18, name: "Crew Socks", price: 349, img: "assets/men-sock2.jpeg" },
        { id: 19, name: "Sports Socks", price: 399, img: "assets/men-sock3.jpeg" },
        { id: 20, name: "Winter Socks", price: 499, img: "assets/men-sock4.jpeg" }
      ],

      shoes: {

        casual: [
          { id: 21, name: "Casual Sneaker", price: 1799, img: "assets/menshoe1.jpeg" },
          { id: 22, name: "Canvas Shoes", price: 1699, img: "assets/menshoe2.jpeg" },
          { id: 23, name: "Slip-on Shoes", price: 1499, img: "assets/menshoe3.jpeg" },
          { id: 24, name: "Loafers", price: 1899, img: "assets/menshoe4.jpeg" }
        ],

        running: [
          { id: 25, name: "Running Pro", price: 2199, img: "assets/menshoe5.jpeg" },
          { id: 26, name: "Gym Shoes", price: 1999, img: "assets/menshoe6.jpeg" },
          { id: 27, name: "Lightweight Runner", price: 1899, img: "assets/men-shoes7.jpeg" },
          { id: 28, name: "Track Shoes", price: 2099, img: "assets/men-shoes8.jpg" }
        ],

        formal: [
          { id: 29, name: "Oxford Shoes", price: 2499, img: "assets/menshoe9.jpeg" },
          { id: 30, name: "Derby Shoes", price: 2399, img: "assets/menshoe10.jpeg" },
          { id: 31, name: "Brogue Shoes", price: 2599, img: "assets/menshoe11.jpeg" },
          { id: 32, name: "Office Formal Shoes", price: 2299, img: "assets/menshoe12.jpeg" }
        ],

        boots: [
          { id: 33, name: "Leather Boots", price: 2999, img: "assets/menshoe13.jpeg" },
          { id: 34, name: "Chelsea Boots", price: 3199, img: "assets/menshoe14.jpeg" },
          { id: 35, name: "Ankle Boots", price: 2799, img: "assets/menshoe15.jpeg" },
          { id: 36, name: "Snow Boots", price: 3499, img: "assets/menshoe16.jpeg" }
        ],

        slippers: [
          { id: 37, name: "Daily Slippers", price: 699, img: "assets/menshoe17.jpeg" },
          { id: 38, name: "Comfort Slides", price: 799, img: "assets/menshoe18.jpeg" },
          { id: 39, name: "Rubber Slippers", price: 599, img: "assets/menshoe19.jpeg" },
          { id: 40, name: "Home Wear Slippers", price: 899, img: "assets/menshoe20.jpeg" }
        ]
      }

    }   
},

// ================= WOMEN ======================//
women: {
  categories: { 
  /* -------- CLOTHING -------- */

  tshirts: [
    { name: "Basic Cotton T-Shirt", price: 599, img: "assets/womentshirt1.jpeg" },
    { name: "Printed Tee", price: 699, img: "assets/womentshirt2.jpeg" },
    { name: "Oversized T-Shirt", price: 799, img: "assets/womentshirt3.jpeg" },
    { name: "V-Neck T-Shirt", price: 649, img: "assets/womentshirt4.jpeg" }
  ],

  tops: [
    { name: "atop", price: 899, img: "assets/womentop5.jpeg" },
    { name: "btop", price: 799, img: "assets/womentop6.jpeg" },
    { name: "ctop", price: 999, img: "assets/womentop7.jpeg" },
    { name: "dtop", price: 950, img: "assets/womentop8.jpeg" }
  ],

  jeans: [
    { name: "Fit Jeans", price: 1199, img: "assets/womenjean9.jpeg" },
    { name: "High Waist Jeans", price: 1299, img: "assets/womenjean10.jpeg" },
    { name: "Straight Fit Jeans", price: 1099, img: "assets/womenjean11.jpeg" },
    { name: "Ripped Jeans", price: 1399, img: "assets/womenjean12.jpeg" }
  ],

  jackets: [
    { name: "Denim Jacket", price: 1499, img: "assets/womenjacket13.jpeg" },
    { name: "Leather Jacket", price: 2499, img: "assets/womenjacket14.jpeg" },
    { name: "Winter Jacket", price: 1999, img: "assets/womenjacket15.jpeg" },
    { name: "Hooded Jacket", price: 1699, img: "assets/womenjacket16.jpeg" }
  ],

  dresses: [
    { name: "Floral Dress", price: 999, img: "assets/womendress17.jpeg" },
    { name: "Maxi Dress", price: 1299, img: "assets/womendress18.jpeg" },
    { name: "Party Dress", price: 1499, img: "assets/womendress19.jpeg" },
    { name: "Summer Dress", price: 899, img: "assets/womendress20.jpeg" }
  ],
 
  /* -------- FOOTWEAR -------- */

  casual: [
    { name: "Casual Sneakers", price: 1599, img: "assets/womenproduct21.jpeg" },
    { name: "Canvas Shoes", price: 1499, img: "assets/womenproduct22.jpeg" },
    { name: "Slip-on Shoes", price: 1399, img: "assets/womenproduct23.jpeg" },
    { name: "Loafers", price: 1699, img: "assets/womenproduct24.jpeg" }
  ],

  running: [
    { name: "Running Shoes", price: 1999, img: "assets/womenproduct25.jpeg" },
    { name: "Gym Shoes", price: 1899, img: "assets/womenproduct26.jpeg" },
    { name: "Sports Runner", price: 1799, img: "assets/womenproduct27.jpeg" },
    { name: "Lightweight Shoes", price: 2099, img: "assets/womenproduct28.jpeg" }
  ],

  sandals: [
    { name: "Flat Sandals", price: 899, img: "assets/womenproduct29.jpeg" },
    { name: "Heeled Sandals", price: 1299, img: "assets/womenproduct30.jpeg" },
    { name: "Party Sandals", price: 1499, img: "assets/womenproduct31.jpeg" },
    { name: "Daily Wear Sandals", price: 799, img: "assets/womenproduct32.jpeg" }
  ],

  boots: [
    { name: "Leather Boots", price: 2499, img: "assets/womenproduct33.jpeg" },
    { name: "Ankle Boots", price: 1999, img: "assets/womenproduct34.jpeg" },
    { name: "Winter Boots", price: 2299, img: "assets/womenproduct35.jpeg" },
    { name: "Chelsea Boots", price: 2599, img: "assets/womenproduct36.jpeg" }
  ],

  slippers: [
    { name: "Daily Slippers", price: 599, img: "assets/womenproduct37.jpeg" },
    { name: "Comfort Slides", price: 699, img: "assets/womenproduct38.jpeg" },
    { name: "Home Slippers", price: 549, img: "assets/womenproduct39.jpeg" },
    { name: "Soft Slippers", price: 799, img: "assets/womenproduct40.jpeg" }
  ]

      }
   },

//------------- KIDS SECTION ------------------//

kids: {

  boys: {

  tshirts: [
    { name: "Cartoon T-Shirt", price: 499, img: "../assets/boy1.jpeg" },
    { name: "Sports T-Shirt", price: 599, img: "../assets/boy2.jpeg" },
    { name: "Printed T-Shirt", price: 549, img: "../assets/boy3.jpeg" },
    { name: "Cotton T-Shirt", price: 450, img: "../assets/boy4.jpeg" }
  ],

  shirts: [
    { name: "Checked Shirt", price: 799, img: "../assets/boy5.jpeg" },
    { name: "Denim Shirt", price: 899, img: "../assets/boy6.jpeg" },
    { name: "Party Shirt", price: 999, img: "../assets/boy7.jpeg" },
    { name: "Casual Shirt", price: 750, img: "../assets/boy8.jpeg" }
  ],

  jeans: [
    { name: "Blue Jeans", price: 899, img: "../assets/boy9.jpeg" },
    { name: "Slim Fit Jeans", price: 999, img: "../assets/boy10.jpeg" },
    { name: "Casual Jeans", price: 950, img: "../assets/boy11.jpeg" },
    { name: "Stretch Jeans", price: 1050, img: "../assets/boy12.jpeg" }
  ],

  jackets: [
    { name: "Winter Jacket", price: 1199, img: "../assets/boy13.jpeg" },
    { name: "Denim Jacket", price: 1099, img: "../assets/boy14.jpeg" },
    { name: "Hooded Jacket", price: 999, img: "../assets/boy15.jpeg" },
    { name: "Hoodie", price: 950, img: "../assets/boy16.jpeg" }
  ],

  socks: [
    { name: "Ankle Socks", price: 199, img: "../assets/boy17.jpeg" },
    { name: "Sports Socks", price: 249, img: "../assets/boy18.jpeg" },
    { name: "Cotton Socks", price: 150, img: "../assets/boy19.jpeg" },
    { name: "Winter Socks", price: 299, img: "../assets/boy20.jpeg" }
  ]
},

// ------------------- GIRL SECTION -------------//

girls: {
 
  tshirts: [
    { name: "Printed T-Shirt", price: 499, img: "../assets/girl1.jpeg" },
    { name: "Cute Graphic Tee", price: 549, img: "../assets/girl2.jpeg" },
    { name: "Pink Cotton T-Shirt", price: 450, img: "../assets/girl3.jpeg" },
    { name: "Summer T-Shirt", price: 520, img: "../assets/girl4.jpeg" }
  ],

  dresses: [
    { name: "Floral Party Dress", price: 899, img: "../assets/girl5.jpeg" },
    { name: "Pink Frock", price: 799, img: "../assets/girl6.jpeg" },
    { name: "Princess Dress", price: 999, img: "../assets/girl7.jpeg" },
    { name: "Casual Summer Dress", price: 850, img: "../assets/girl8.jpeg" }
  ],

  tops: [
    { name: "Crop Top", price: 499, img: "../assets/girl9.jpeg" },
    { name: "Sleeveless Top", price: 599, img: "../assets/girl10.jpeg" },
    { name: "Printed Top", price: 549, img: "../assets/girl11.jpeg" },
    { name: "Casual Top", price: 520, img: "../assets/girl12.jpeg" }
  ],

  jeans: [
    { name: "Blue Jeans", price: 899, img: "../assets/girl13.jpeg" },
    { name: "Slim Fit Jeans", price: 999, img: "../assets/girl14.jpeg" },
    { name: "Black Jeans", price: 950, img: "../assets/girl15.jpeg" },
    { name: "Casual Jeans", price: 920, img: "../assets/girl16.jpeg" }
  ],

  coordset: [
    { name: "Floral Co-ord Set", price: 1099, img: "../assets/girl17.jpeg" },
    { name: "Printed Co-ord Set", price: 999, img: "../assets/girl18.jpeg" },
    { name: "Summer Co-ord Set", price: 950, img: "../assets/girl19.jpeg" },
    { name: "Casual Co-ord Set", price: 899, img: "../assets/girl20.jpeg" }
  ]
}
},

//-------------------BEAUTY SECTION----------------------//

beauty: {
  categories: { 

  makeup: [
    { id: 1, name: "Matte Lipstick", price: 499, img: "assets/makeup1.jpeg" },
    { id: 2, name: "Liquid Foundation", price: 799, img: "assets/makeup2.jpeg" },
    { id: 3, name: "Compact Powder", price: 399, img: "assets/makeup3.jpeg" },
    { id: 4, name: "Eyeliner", price: 299, img: "assets/makeup4.jpeg" },
    { id: 5, name: "Mascara", price: 349, img: "assets/makeup5.jpeg" }
  ],

  skincare: [
    { id: 6, name: "Face Wash", price: 299, img: "assets/skincare1.jpeg" },
    { id: 7, name: "Moisturizer", price: 499, img: "assets/skincare2.jpeg" },
    { id: 8, name: "Sunscreen SPF 50", price: 599, img: "assets/skincare3.jpeg" },
    { id: 9, name: "Night Cream", price: 699, img: "assets/skincare4.jpeg" },
    { id: 10, name: "Serum", price: 899, img: "assets/skincare5.jpeg" }
  ],

  haircare: [
    { id: 11, name: "Shampoo", price: 399, img: "assets/hair1.jpeg" },
    { id: 12, name: "Conditioner", price: 349, img: "assets/hair2.jpeg" },
    { id: 13, name: "Hair Oil", price: 299, img: "assets/hair3.jpeg" },
    { id: 14, name: "Hair Mask", price: 499, img: "assets/hair4.jpeg" },
    { id: 15, name: "Hair Serum", price: 450, img: "assets/hair5.jpeg" }
  ],

  fragrance: [
    { id: 16, name: "Floral Perfume", price: 999, img: "assets/fragrance1.jpeg" },
    { id: 17, name: "Body Mist", price: 599, img: "assets/fragrance2.jpeg" },
    { id: 18, name: "Deodorant", price: 249, img: "assets/fragrance3.jpeg" },
    { id: 19, name: "Luxury Perfume", price: 1499, img: "assets/fragrance4.jpeg" }
  ],

  purse: [
    { id: 20, name: "Leather Handbag", price: 1299, img: "assets/purse1.jpeg" },
    { id: 21, name: "Clutch", price: 699, img: "assets/purse2.jpeg" },
    { id: 22, name: "Sling Bag", price: 899, img: "assets/purse3.jpeg" },
    { id: 23, name: "Tote Bag", price: 999, img: "assets/purse4.jpeg" }
  ],

  jwellary: [
    { id: 24, name: "Gold Necklace", price: 1999, img: "assets/jwellary1.jpeg" },
    { id: 25, name: "Earrings", price: 499, img: "assets/jwellary2.jpeg" },
    { id: 26, name: "Bracelet", price: 599, img: "assets/jwellary3.jpeg" },
    { id: 27, name: "Ring", price: 399, img: "assets/jwellary4.jpeg" }
  ],

  nails: [
    { id: 28, name: "Nail Polish", price: 199, img: "assets/nails1.jpeg" },
    { id: 29, name: "Gel Nail Polish", price: 299, img: "assets/nails2.jpeg" },
    { id: 30, name: "Nail Art Kit", price: 499, img: "assets/nails3.jpeg" },
    { id: 31, name: "Nail Remover", price: 99, img: "assets/nails4.jpeg" },
    { id: 32, name: "Nail Extension Set", price: 799, img: "assets/nails5.jpeg" }
  ]

}
}
};

// ================= URL PARAM READ =================

const params = new URLSearchParams(window.location.search);

const section = params.get("section");
const category = params.get("category");
const gender = params.get("gender");

const productGrid = document.getElementById("productGrid");
const categoryTitle = document.getElementById("categoryTitle");


// ================= PRODUCT LIST RENDER =================

if (productGrid && section && category) {

  let items = [];

  // ===== MEN / WOMEN =====
  if (products[section] && products[section].categories) {

    const categories = products[section].categories;

    // Normal category
    if (categories[category]) {
      items = categories[category];
    }

    // Shoes subcategory (men only)
    else if (
      categories.shoes &&
      categories.shoes[category]
    ) {
      items = categories.shoes[category];
    }
  }


  // ===== KIDS =====
  else if (section === "kids" && gender) {

    if (
      products.kids &&
      products.kids[gender] &&
      products.kids[gender][category]
    ) {
      items = products.kids[gender][category];
    }
  }


  // ===== BEAUTY =====
  else if (section === "beauty") {

    if (
      products.beauty &&
      products.beauty.categories &&
      products.beauty.categories[category]
    ) {
      items = products.beauty.categories[category];
    }
  }


  // ===== DISPLAY =====
  productGrid.innerHTML = "";

  if (items.length > 0) {

    categoryTitle.innerText = category.toUpperCase();
    productGrid.innerHTML = "";

    items.forEach((item, index) => {

      productGrid.innerHTML += `
        <div class="product-card">
          <img src="../${item.img}" alt="${item.name}">
          <p>${item.name}</p>
          <span>₹${item.price}</span>

          <div class="product-actions">
            <button onclick="addToCart(${item.id || index}, '${item.name}', ${item.price})">🛒</button>
            <button onclick="buyNow(${item.id || index}, '${item.name}', ${item.price})">💳</button>
          </div>
        </div>
      `;
    });

  } else {
    productGrid.innerHTML = "<p>No products found</p>";
  }
}

// ================= CART FUNCTIONS =================

function addToCart(id, name, price) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: id,
      name: name,
      price: price,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();  
  alert(name + " added to cart 🛒");
}


document.addEventListener("DOMContentLoaded", function () {
  displayCart();
  updateCartCount();
});

// ================= BUY NOW =================

function buyNow(id, name, price) {

  let item = [{
    id: id,
    name: name,
    price: price,
    quantity: 1
  }];

  localStorage.setItem("buyNowItem", JSON.stringify(item));

  window.location.href = "../checkout.html";
}


// ================= REMOVE ITEM =================

function removeItem(id) {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.filter(item => item.id !== id);

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
}


// ================= DISPLAY CART =================

function displayCart() {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let cartContainer = document.getElementById("cart-items");

  let subtotal = 0;

  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
    document.getElementById("subtotal").innerText = 0;
    document.getElementById("total").innerText = 0;
    return;
  }

  cart.forEach(item => {

    let itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <p>${item.name}</p>
        <p>₹${item.price} × ${item.quantity}</p>
        <p>Total: ₹${itemTotal}</p>
        <button onclick="removeItem(${item.id})">❌ Remove</button>
      </div>
    `;
  });

  document.getElementById("subtotal").innerText = subtotal;
  document.getElementById("total").innerText = subtotal + 50;
}
