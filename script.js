let icon = document.querySelector(".icon");
let ul = document.querySelector("ul");

icon.addEventListener("click", ()=>{
    ul.classList.toggle("showdata");
    
    if(ul.className == "showdata"){
        document.getElementById("bar").className="fa-solid fa-xmark";
    }else {
        document.getElementById("bar").className="fa-solid fa-bars";
    }
})

// navbar

let shops = document.getElementById("shops");
let reviews = document.getElementById("reviews");
let blogs = document.getElementById("blogs");
let contacts = document.getElementById("contacts");

shops.addEventListener("click", ()=>{
    shops.style.color="rgb(4, 219, 219)";
    reviews.style.color="white";
    blogs.style.color="white";
    contacts.style.color="white";
})

reviews.addEventListener("click", ()=>{
    reviews.style.color="rgb(4, 219, 219)";
    shops.style.color="white";
    blogs.style.color="white";
    contacts.style.color="white";
})

blogs.addEventListener("click", ()=>{
    blogs.style.color="rgb(4, 219, 219)";
    reviews.style.color="white";
    shops.style.color="white";
    contacts.style.color="white";
})

contacts.addEventListener("click", ()=>{
    contacts.style.color="rgb(4, 219, 219)";
    reviews.style.color="white";
    blogs.style.color="white";
    shops.style.color="white";
})


//card js
let crd = document.querySelectorAll(".crd");
let itemPage = document.querySelector(".itemPage");
let container = document.querySelector(".container");
let itemImg = document.querySelector(".itemImg");


console.log(crd);

    crd.forEach(function(curValue){
        curValue.addEventListener("click", function(){
            itemPage.style.display="flex";
            container.style.display="none";

            let imgSrc = curValue.firstElementChild.src ;
            itemImg.src=imgSrc;

        })   
    })




    // shop section
    // script.js
const products = [
    { id: 1, name: "Product 1", price: 25.00, image: "file:///C:/Bhawna%20Mam%20Website/2025/January-2025/04-01-2025/Ecommerce%20Fashion%20Page/Images/01.jpg" },
    { id: 2, name: "Product 2", price: 40.00, image: "img2.jpg" },
    { id: 3, name: "Product 3", price: 15.00, image: "img3.jpg" },
    { id: 4, name: "Product 4", price: 30.00, image: "img4.jpg" }
];

let cart = [];

const productGrid = document.querySelector('.product-grid');
const cartButton = document.getElementById('cartButton');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartCount = document.getElementById('cartCount');

// Load products dynamically
function loadProducts() {
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

// Update cart display
function updateCart() {
    cartItems.innerHTML = '';
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} - $${item.price.toFixed(2)} x ${item.quantity}
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(li);
    });
    cartSubtotal.textContent = subtotal.toFixed(2);
    cartCount.textContent = cart.length;
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle cart modal visibility
cartButton.addEventListener('click', () => {
    cartModal.classList.toggle('hidden');
});

// Clear cart
document.getElementById('clearCartButton').addEventListener('click', () => {
    cart = [];
    updateCart();
});

loadProducts();
