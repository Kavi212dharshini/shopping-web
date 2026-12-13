const products = [
    {
        id: 1,
        name: "Floral Summer Dress",
        price: 899,
        category: "Women",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=700"
    },
    {
        id: 2,
        name: "Casual Men's Shirt",
        price: 699,
        category: "Men",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 3,
        name: "Classic Nude Heels",
        price: 1299,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=700"
    },
    {
        id: 4,
        name: "Everyday Handbag",
        price: 999,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
    },
    {
        id: 5,
        name: "Women's Casual Outfit",
        price: 1099,
        category: "Women",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700"
    },
    {
        id: 6,
        name: "Men's Fashion Jacket",
        price: 1499,
        category: "Men",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
    },
    {
        id: 7,
        name: "Classic Sneakers",
        price: 1599,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 8,
        name: "Retro Sunglasses",
        price: 499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
    },
    {
        id: 9,
        name: "Kids' Everyday T-shirt",
        price: 399,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=700"
    },
    {
        id: 10,
        name: "Kids' Cozy Hoodie",
        price: 799,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=700"
    },
    {
        id: 11,
        name: "Classic Denim Jeans",
        price: 1199,
        category: "Men",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    },
    {
        id: 12,
        name: "Casual Cotton T-shirt",
        price: 499,
        category: "Men",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 13,
        name: "Lightweight Bomber Jacket",
        price: 1799,
        category: "Men",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
    },
    {
        id: 14,
        name: "Soft Knit Cardigan",
        price: 1399,
        category: "Women",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700"
    },
    {
        id: 15,
        name: "Everyday Wide-Leg Trousers",
        price: 1199,
        category: "Women",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=700"
    },
    {
        id: 16,
        name: "Weekend Denim Jacket",
        price: 1699,
        category: "Women",
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?w=700"
    },
    {
        id: 17,
        name: "Kids' Playtime Overalls",
        price: 899,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=700"
    },
    {
        id: 18,
        name: "Kids' Colourful Sneakers",
        price: 999,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=700"
    },
    {
        id: 19,
        name: "Kids' Printed Dress",
        price: 749,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=700"
    },
    {
        id: 20,
        name: "Minimalist Wristwatch",
        price: 1299,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
    },
    {
        id: 21,
        name: "Everyday Crossbody Bag",
        price: 1199,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"
    },
    {
        id: 22,
        name: "Classic Leather Belt",
        price: 599,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    },
    {
        id: 23,
        name: "Men's Linen Polo",
        price: 899,
        category: "Men",
        image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=700"
    },
    {
        id: 24,
        name: "Men's Everyday Chinos",
        price: 1099,
        category: "Men",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700"
    },
    {
        id: 25,
        name: "Women's Satin Blouse",
        price: 999,
        category: "Women",
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=700"
    },
    {
        id: 26,
        name: "Women's Everyday Skirt",
        price: 899,
        category: "Women",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700"
    },
    {
        id: 27,
        name: "Kids' Colourblock Sweatshirt",
        price: 699,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=700"
    },
    {
        id: 28,
        name: "Kids' Weekend Outfit",
        price: 849,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=700"
    },
    {
        id: 29,
        name: "Everyday Tote Bag",
        price: 899,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=700"
    },
    {
        id: 30,
        name: "Classic Hoop Earrings",
        price: 399,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700"
    },
    {
        id: 31,
        name: "Men's Classic Linen Shirt",
        price: 999,
        category: "Men",
        image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700"
    },
    {
        id: 32,
        name: "Men's Relaxed Sweatshirt",
        price: 1199,
        category: "Men",
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=700"
    },
    {
        id: 33,
        name: "Men's Smart Casual Blazer",
        price: 2199,
        category: "Men",
        image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=700"
    },
    {
        id: 34,
        name: "Women's Midi Wrap Dress",
        price: 1499,
        category: "Women",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700"
    },
    {
        id: 35,
        name: "Women's Cropped Knit Top",
        price: 799,
        category: "Women",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700"
    },
    {
        id: 36,
        name: "Women's Tailored Blazer",
        price: 1899,
        category: "Women",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=700"
    },
    {
        id: 37,
        name: "Kids' Rain Jacket",
        price: 1099,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1522771930-78848d9293e8?w=700"
    },
    {
        id: 38,
        name: "Kids' Graphic T-shirt",
        price: 499,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1537655780520-1e392ead81f2?w=700"
    },
    {
        id: 39,
        name: "Kids' Party Outfit",
        price: 1199,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=700"
    },
    {
        id: 40,
        name: "Slim Leather Wallet",
        price: 699,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=700"
    },
    {
        id: 41,
        name: "Gold Pendant Necklace",
        price: 799,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=700"
    },
    {
        id: 42,
        name: "Everyday Travel Backpack",
        price: 1499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=700"
    },
    {
        id: 43,
        name: "Textured Ceramic Vase",
        price: 899,
        category: "Home",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=700"
    },
    {
        id: 44,
        name: "Soft Cotton Cushion Cover",
        price: 599,
        category: "Home",
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700"
    },
    {
        id: 45,
        name: "Scented Soy Candle",
        price: 499,
        category: "Home",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=700"
    },
    {
        id: 46,
        name: "Woven Table Runner",
        price: 749,
        category: "Home",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700"
    },
    {
        id: 47,
        name: "Daily Glow Face Serum",
        price: 699,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
    },
    {
        id: 48,
        name: "Velvet Matte Lipstick",
        price: 399,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=700"
    },
    {
        id: 49,
        name: "Hydrating Face Cream",
        price: 549,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"
    },
    {
        id: 50,
        name: "Everyday Makeup Brush Set",
        price: 799,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=700"
    },
    {
        id: 51,
        name: "Gemstone Cocktail Ring",
        price: 999,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700"
    },
    {
        id: 52,
        name: "Engraved Silver Cuff Bracelet",
        price: 499,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700"
    },
    {
        id: 53,
        name: "Traditional Kundan Anklet",
        price: 699,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=700"
    },
    {
        id: 54,
        name: "Floral Statement Brooch",
        price: 599,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700"
    },
    {
        id: 55,
        name: "Relaxed Fit Hoodie",
        price: 1299,
        category: "Men",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 56,
        name: "Textured Casual Shirt",
        price: 1099,
        category: "Men",
        image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=700"
    },
    {
        id: 57,
        name: "Women's Evening Dress",
        price: 1799,
        category: "Women",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=700"
    },
    {
        id: 58,
        name: "Women's Casual Jumpsuit",
        price: 1499,
        category: "Women",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700"
    },
    {
        id: 59,
        name: "Kids' Quilted Jacket",
        price: 1199,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1566004100631-35d015d6a491?w=700"
    },
    {
        id: 60,
        name: "Kids' Soft Knit Sweater",
        price: 799,
        category: "Kids",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=700"
    },
    {
        id: 61,
        name: "Minimalist Silver Watch",
        price: 1499,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700"
    },
    {
        id: 62,
        name: "Gold-Tone Pendant",
        price: 699,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
    },
    {
        id: 63,
        name: "Everyday Running Shoes",
        price: 1799,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=700"
    },
    {
        id: 64,
        name: "Classic Low-Top Shoes",
        price: 1499,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=700"
    },
    {
        id: 65,
        name: "Modern Living Room Decor",
        price: 2499,
        category: "Home",
        image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700"
    },
    {
        id: 66,
        name: "Contemporary Home Accent",
        price: 1299,
        category: "Home",
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
    },
    {
        id: 67,
        name: "Nourishing Skincare Set",
        price: 999,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=700"
    },
    {
        id: 68,
        name: "Daily Hydration Moisturizer",
        price: 649,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=700"
    },
    {
        id: 69,
        name: "Layered Gold Necklace",
        price: 1199,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=700"
    },
    {
        id: 70,
        name: "Everyday Silver Jewellery Set",
        price: 899,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700"
    },
    {
        id: 71,
        name: "Neutral Living Room Throw",
        price: 1199,
        category: "Home",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700"
    },
    {
        id: 72,
        name: "Modern Accent Chair",
        price: 4999,
        category: "Home",
        image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=700"
    },
    {
        id: 73,
        name: "Gentle Facial Cleanser",
        price: 499,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700"
    },
    {
        id: 74,
        name: "Nourishing Body Lotion",
        price: 599,
        category: "Beauty",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
    },
    {
        id: 75,
        name: "Pearl Drop Earrings",
        price: 799,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700"
    },
    {
        id: 76,
        name: "Minimalist Ring Set",
        price: 899,
        category: "Jewellery",
        image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=700"
    }
];

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem("shoppyCart") || "[]");

        if (!Array.isArray(savedCart)) {
            return [];
        }

        return savedCart.filter(item =>
            item &&
            Number.isInteger(item.id) &&
            products.some(product => product.id === item.id) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    } catch (error) {
        console.error("Could not read the saved cart.", error);
        return [];
    }
}

let cart = loadCart();

function loadWishlist() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("shoppyWishlist") || "[]"
        );

        if (!Array.isArray(saved)) return [];

        return saved.filter(id =>
            Number.isInteger(id) &&
            products.some(product => product.id === id)
        );
    } catch (error) {
        console.error("Could not read the saved wishlist.", error);
        return [];
    }
}

let wishlist = loadWishlist();

function saveWishlist() {
    try {
        localStorage.setItem("shoppyWishlist", JSON.stringify(wishlist));
    } catch (error) {
        console.error("Could not save the wishlist.", error);
    }
}

function toggleWishlist(id) {
    id = Number(id);

    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
    } else {
        wishlist.push(id);
    }

    saveWishlist();
    renderProducts();
    renderWishlist();
}


function saveCart() {
    try {
        localStorage.setItem("shoppyCart", JSON.stringify(cart));
    } catch (error) {
        console.error("Could not save the cart.", error);
    }
}

function money(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
}

function productCartControl(product) {
    const cartItem = cart.find(item => item.id === product.id);
    const quantity = cartItem ? cartItem.quantity : 0;

    if (quantity === 0) {
        return `
            <button class="add-btn" type="button"
                onclick="addToCart(${product.id})">Add to Cart</button>
        `;
    }

    return `
        <div class="product-cart-control">
            <span>In cart</span>
            <div class="quantity product-quantity"
                aria-label="Quantity of ${product.name} in cart">
                <button type="button" aria-label="Remove one ${product.name}"
                    onclick="changeQuantity(${product.id}, -1)">−</button>
                <span>${quantity}</span>
                <button type="button" aria-label="Add one ${product.name}"
                    onclick="changeQuantity(${product.id}, 1)">+</button>
            </div>
        </div>
    `;
}

function getProductDescription(product) {
    const categoryDescriptions = {
        Men: "An easy-to-style wardrobe pick for everyday looks.",
        Women: "A versatile addition to your wardrobe for everyday wear or special plans.",
        Kids: "A playful everyday pick for little wardrobes and busy days.",
        Accessories: "A finishing touch to pair with your favourite looks.",
        Shoes: "A versatile footwear pick for everyday outfits.",
        Home: "A thoughtful accent to bring warmth and personality to your space.",
        Beauty: "A beauty essential for a simple, feel-good routine.",
        Jewellery: "A polished finishing touch for everyday wear or special occasions."
    };
    const description = categoryDescriptions[product.category] ||
        "A considered pick from the Shoppy collection.";
    return `${product.name} is part of our ${product.category} collection. ${description}`;
}

function productCard(product) {
    return `


    <article class="product-card">
        <div class="product-image-wrap">
            <button class="product-image-trigger" type="button"
                aria-label="View details for ${product.name}"
                onclick="showProductDetails(${product.id})">
                <img src="${product.image}" alt="">
            </button>

            <span class="product-tag">${product.category}</span>

            <button class="wishlist-btn"
                type="button"
                aria-label="${wishlist.includes(product.id) ? "Remove" : "Add"} ${product.name} ${wishlist.includes(product.id) ? "from" : "to"} wishlist"
                aria-pressed="${wishlist.includes(product.id)}"
                onclick="toggleWishlist(${product.id})">
                ${wishlist.includes(product.id) ? "❤️" : "♡"}
            </button>

        </div>

        <div class="product-info">
            <h3>
                <button class="product-name-trigger" type="button"
                    onclick="showProductDetails(${product.id})">${product.name}</button>
            </h3>
            <p class="price">${money(product.price)}</p>
            <button class="details-btn" type="button"
                onclick="showProductDetails(${product.id})">View details</button>
            ${productCartControl(product)}
        </div>
    </article>
    `;

}

function initializeProductDetailsDialog() {
    const existingDialog = document.getElementById("product-details-dialog");
    if (existingDialog) {
        return;
    }

    const dialog = document.createElement("dialog");
    dialog.id = "product-details-dialog";
    dialog.className = "product-details-dialog";
    dialog.setAttribute("aria-labelledby", "product-details-name");
    dialog.innerHTML = `
        <button class="product-details-close" type="button" aria-label="Close product details">×</button>
        <div class="product-details-layout">
            <img class="product-details-image" id="product-details-image" alt="">
            <div class="product-details-copy">
                <p class="product-details-category" id="product-details-category"></p>
                <h2 id="product-details-name"></h2>
                <p class="product-details-price" id="product-details-price"></p>
                <p class="product-details-offer" id="product-details-offer" hidden></p>
                <p class="product-details-rating" id="product-details-rating" role="img"></p>
                <p class="product-details-description" id="product-details-description"></p>
                <button class="add-btn product-details-add" id="product-details-add" type="button">Add to Cart</button>
            </div>
        </div>
    `;
    document.body.appendChild(dialog);

    dialog.querySelector(".product-details-close").addEventListener("click", () => {
        dialog.close();
    });
    dialog.querySelector("#product-details-add").addEventListener("click", () => {
        addToCart(Number(dialog.dataset.productId));
        dialog.close();
    });
    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

function showProductDetails(id) {
    const product = products.find(item => item.id === Number(id));
    const dialog = document.getElementById("product-details-dialog");
    if (!product || !dialog) {
        console.error(`Could not open product details for product ${id}.`);
        return;
    }

    if (dialog.open) {
        dialog.close();
    }

    dialog.dataset.productId = product.id;
    const image = dialog.querySelector("#product-details-image");
    image.src = product.image;
    image.alt = product.name;
    dialog.querySelector("#product-details-category").textContent = product.category;
    dialog.querySelector("#product-details-name").textContent = product.name;
    dialog.querySelector("#product-details-price").textContent = money(product.price);
    const offerElement = dialog.querySelector("#product-details-offer");
    const offers = {
        Beauty: "20% OFF — Save 20% on beauty and cosmetics favourites.",
        Accessories: "BUY 1, GET 1 — Buy 1 Get 1 on accessories."
    };
    offerElement.textContent = offers[product.category] || "";
    offerElement.hidden = !offers[product.category];
    const ratingElement = dialog.querySelector("#product-details-rating");
    const hasRating = Number.isFinite(product.rating);
    const rating = hasRating ? product.rating : 4.5;
    ratingElement.textContent = `★★★★½ ${rating.toFixed(1)}/5${hasRating ? "" : " · sample"}`;
    ratingElement.setAttribute(
        "aria-label",
        `${hasRating ? "Rating" : "Sample rating"} ${rating.toFixed(1)} out of 5`
    );
    dialog.querySelector("#product-details-description").textContent = getProductDescription(product);
    dialog.showModal();
}

function getCartCount() {
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCartCount() {
    const count = document.getElementById("cart-count");
    if (count) {
        count.textContent = getCartCount();
    }
}

function addToCart(id) {
    const product = products.find(item => item.id === Number(id));
    if (!product) {
        console.error(`Cannot add unknown product ${id} to the cart.`);
        return;
    }

    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: product.id, quantity: 1 });
    }

    saveCart();
    renderCartCount();
    renderProducts();
    renderCart();
    renderWishlist();
}

function changeQuantity(id, amount) {
    const item = cart.find(entry => entry.id === Number(id));
    if (!item) {
        return;
    }

    item.quantity += amount;
    if (item.quantity <= 0) {
        cart = cart.filter(entry => entry.id !== Number(id));
    }

    saveCart();
    renderProducts();
    renderCart();
    renderWishlist();
}

function removeCartItem(id) {
    cart = cart.filter(item => item.id !== Number(id));
    saveCart();
    renderProducts();
    renderCart();
    renderWishlist();
}

function renderCart() {
    renderCartCount();
    const itemsContainer = document.getElementById("cart-items");
    if (!itemsContainer) {
        return;
    }
    


    


    const cartProducts = cart.map(item => {
        const product = products.find(entry => entry.id === item.id);
        return product ? { ...product, quantity: item.quantity } : null;
    }).filter(Boolean);

    if (!cartProducts.length) {
        itemsContainer.innerHTML = `
            <div class="empty-cart">
                <span class="empty-cart-icon" aria-hidden="true">🛍️</span>
                <h2>Your cart is waiting for something lovely</h2>
                <p>Explore the collection and add a favourite to get started.</p>
                <a class="shop-btn" href="index.html">Continue shopping</a>
            </div>
        `;
    } else {
        itemsContainer.innerHTML = cartProducts.map(item => `
            <article class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-details">
                    <h3>${item.name}</h3>
                    <p>${money(item.price)} <span>each</span></p>
                    <div class="quantity" aria-label="Quantity for ${item.name}">
                        <button type="button" aria-label="Decrease ${item.name} quantity"
                            onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button type="button" aria-label="Increase ${item.name} quantity"
                            onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="cart-item-total">
                    <strong>${money(item.price * item.quantity)}</strong>
                    <button class="remove-btn" type="button"
                        onclick="removeCartItem(${item.id})">Remove</button>
                </div>
            </article>
        `).join("");
    }

    const subtotal = cartProducts.reduce((total, item) =>
        total + item.price * item.quantity, 0);
    const delivery = subtotal === 0 || subtotal > 999 ? 0 : 99;
    const subtotalElement = document.getElementById("subtotal");
    const deliveryElement = document.getElementById("delivery");
    const totalElement = document.getElementById("total");
    const checkoutButton = document.getElementById("checkout-btn");

    if (subtotalElement) subtotalElement.textContent = money(subtotal);
    if (deliveryElement) {
        deliveryElement.textContent = delivery === 0 && subtotal > 0
            ? "Free"
            : money(delivery);
    }
    if (totalElement) totalElement.textContent = money(subtotal + delivery);
    if (checkoutButton) checkoutButton.disabled = cartProducts.length === 0;
    renderProductSearch();
}

function renderProductSearch() {
    const searchInput = document.getElementById("product-search");
    const resultsContainer = document.getElementById("product-search-results");
    const status = document.getElementById("product-search-status");
    if (!searchInput || !resultsContainer || !status) {
        return;
    }

    const query = searchInput.value.trim().toLocaleLowerCase();
    if (!query) {
        resultsContainer.hidden = true;
        resultsContainer.innerHTML = "";
        status.textContent = "";
        return;
    }

    const matches = products.filter(product =>
        `${product.name} ${product.category}`.toLocaleLowerCase().includes(query)
    );
    resultsContainer.innerHTML = matches.map(productCard).join("");
    resultsContainer.hidden = matches.length === 0;
    status.textContent = matches.length
        ? `${matches.length} product${matches.length === 1 ? "" : "s"} found`
        : "No products found. Try another search.";
}

function checkout() {
    if (!cart.length) {
        return;
    }

    alert("Thank you for shopping with Shoppy! Checkout is a demo.");
    cart = [];
    saveCart();
    renderProducts();
    renderCart();
    renderWishlist();
}

function renderProducts() {
    const homeCollections = {
        "featured-products": [1, 2, 3, 4, 7, 9, 43, 47],
        "new-arrivals": [71, 72, 73, 74, 75, 76],
        "best-sellers": [1, 2, 7, 9, 20, 41, 43, 47]
    };
    Object.entries(homeCollections).forEach(([containerId, productIds]) => {
        const container = document.getElementById(containerId);
        if (container) {
            const collection = products.filter(product => productIds.includes(product.id));
            container.innerHTML = collection.map(productCard).join("");
        }
    });

    const productList = document.getElementById("product-list");
    if (!productList) {
        return;
    }

    const page = document.body.dataset.page;
    const categories = {
        men: ["Men"],
        women: ["Women"],
        kids: ["Kids"],
        accessories: ["Accessories", "Shoes"],
        lifestyle: ["Home", "Beauty", "Jewellery"]
    };
    const requestedCategory = new URLSearchParams(window.location.search).get("category");
    const beautyOffer = document.getElementById("beauty-offer");
    if (beautyOffer) {
        beautyOffer.hidden = requestedCategory !== "Beauty";
    }

    const selectedCategories = page === "lifestyle" && categories.lifestyle.includes(requestedCategory)
        ? [requestedCategory]
        : categories[page];
    const categoryProducts = selectedCategories
        ? products.filter(product => selectedCategories.includes(product.category))
        : products;
    const searchInput = document.getElementById("product-search");
    const searchStatus = document.getElementById("product-search-status");
    const query = searchInput ? searchInput.value.trim().toLocaleLowerCase() : "";
    const visibleProducts = query
        ? categoryProducts.filter(product =>
            `${product.name} ${product.category}`.toLocaleLowerCase().includes(query)
        )
        : categoryProducts;

    productList.innerHTML = visibleProducts.length
        ? visibleProducts.map(productCard).join("")
        : `<p class="empty-category">${query ? "No products match your search." : "New styles are on the way. Check back soon!"}</p>`;
    if (searchStatus) {
        searchStatus.textContent = query
            ? `${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"} found`
            : "";
    }

    if (page === "accessories") {
        const heading = document.getElementById("page-heading");
        if (heading) heading.textContent = "Accessories & Shoes";
    }

    if (page === "lifestyle") {
        const heading = document.getElementById("page-heading");
        const categoryNames = {
            Home: "Home & Living",
            Beauty: "Beauty & Cosmetics",
            Jewellery: "Jewellery"
        };
        if (heading) {
            heading.textContent = categoryNames[requestedCategory] || "Home, Beauty & Jewellery";
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    initializeProductDetailsDialog();
    renderCartCount();
    renderProducts();
    renderCart();
    renderWishlist();

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();
            const message = document.getElementById("form-message");
            if (message) {
                message.textContent = "Thanks for getting in touch! Your message has been received.";
            } else {
                alert("Thanks for getting in touch! Your message has been received.");
            }
            contactForm.reset();
        });
    }

    const checkoutButton = document.getElementById("checkout-btn");
    if (checkoutButton) {
        checkoutButton.addEventListener("click", checkout);
    }

    const productSearch = document.getElementById("product-search");
    if (productSearch) {
        productSearch.addEventListener("input", () => {
            if (document.getElementById("product-list")) {
                renderProducts();
            } else {
                renderProductSearch();
            }
        });
    }
});

function renderWishlist() {
    const container = document.getElementById("wishlist-items");

    if (!container) return;

    const savedProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    if (savedProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-cart wishlist-empty">
                <span class="empty-cart-icon" aria-hidden="true">❤️</span>
                <h2>Your wishlist is empty</h2>
                <p>Save the styles you love and they will be waiting here.</p>
                <a class="shop-btn" href="index.html">Explore products</a>
            </div>
        `;
        return;
    }

    container.innerHTML = savedProducts.map(productCard).join("");
}


















