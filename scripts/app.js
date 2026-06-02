document.addEventListener("DOMContentLoaded", () => {

    const productGrid = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const wishlistCount = document.getElementById("wishlistCount");
    const cartCount = document.querySelector(".cart-count");

    let cart = [];
    let wishlist = 0;

    // ================= PRODUCTS =================
    const products = [
        {
            name:"Gaming Laptop",
            price:75000,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
            desc:"High performance gaming laptop",
            rating:"⭐⭐⭐⭐⭐"
        },
        {
            name:"DSLR Camera",
            price:55000,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
            desc:"Professional camera",
            rating:"⭐⭐⭐⭐"
        },
        {
            name:"Gaming Console",
            price:45000,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
            desc:"Next gen gaming console",
            rating:"⭐⭐⭐⭐⭐"
        },
        {
            name:"Headphones",
            price:2999,
            category:"accessories",
            img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
            desc:"Noise cancelling headphones",
            rating:"⭐⭐⭐⭐"
        },
        {
            name:"Smart Watch",
            price:5999,
            category:"accessories",
            img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30",
            desc:"Fitness tracking watch",
            rating:"⭐⭐⭐⭐⭐"
        },
        {
            name:"Tablet",
            price:25000,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1585790050230-5dd28404ccb9",
            desc:"Portable tablet for work",
            rating:"⭐⭐⭐⭐"
        },
        {
            name:"Smartphone",
            price:35000,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5",
            desc:"Latest smartphone",
            rating:"⭐⭐⭐⭐⭐"
        },
        {
            name:"Keyboard",
            price:2500,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1587829741301-dc798b83add3",
            desc:"Mechanical keyboard",
            rating:"⭐⭐⭐⭐"
        },
        {
            name:"Mouse",
            price:1500,
            category:"electronics",
            img:"https://images.unsplash.com/photo-1527814050087-3793815479db",
            desc:"Gaming mouse",
            rating:"⭐⭐⭐⭐"
        }
    ];

    // CART
    function updateCart(){
        cartCount.textContent = cart.length;
    }

    // RENDER
    function render(list){

        productGrid.innerHTML = "";

        list.forEach(p => {

            const card = document.createElement("div");
            card.classList.add("product-card");

            card.innerHTML = `
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <div class="rating">${p.rating}</div>
                <p class="desc">${p.desc}</p>
                <p class="price">₹${p.price}</p>

                <button class="add">Add to Cart</button>
                <button class="wish">❤️ Wishlist</button>
            `;

            card.querySelector(".add").addEventListener("click", () => {
                cart.push(p);
                updateCart();
            });

            card.querySelector(".wish").addEventListener("click", () => {
                wishlist++;
                wishlistCount.textContent = wishlist;
            });

            productGrid.appendChild(card);
        });
    }

    // FILTER + SEARCH
    function applyFilters(){

        const text = searchInput.value.toLowerCase();
        const cat = categoryFilter.value;

        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(text) &&
            (cat === "all" || p.category === cat)
        );

        render(filtered);
    }

    searchInput.addEventListener("input", applyFilters);
    categoryFilter.addEventListener("change", applyFilters);

    // INIT
    render(products);
});