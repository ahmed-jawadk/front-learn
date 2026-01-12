// Fetch products from Fake Store API and display them
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();

    // Get the containers for each section
    const clothesContainer = document.getElementById("clothes-products");
    const jewelryContainer = document.getElementById("jewelry-products");
    const storageContainer = document.getElementById("storage-products");

    // We will show 12 products total: 4 per section
    // Products 0-3 go to Clothes, 4-7 go to Jewelry, 8-11 go to Storage
const productCount = Math.min(products.length, 12);

for (let i = 0; i < productCount; i++) {
  const product = products[i];


      const productHTML = `
                <div class="category-item">
                    <img src="${product.image}" alt="${product.title}">
                    <p class="phone-name">${product.title}</p>
                    <p class="price">$${product.price}</p>
                    <button class="add-to-cart-btn" 
                      data-id="${product.id}" 
                      data-title="${product.title}"
                      data-price="${product.price}"
                      data-image="${product.image}">Add to Cart</button>
                </div>
            `;


      // Add to the appropriate container based on index
      if (i < 4) {
        clothesContainer.innerHTML += productHTML;
      } else if (i < 8) {
        jewelryContainer.innerHTML += productHTML;
      } else {
        storageContainer.innerHTML += productHTML;
      }
    }
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// Call the function when the page loads
fetchProducts();

// Fetch and display cart from localStorage
async function fetchCart() {
  try {
    const localCart = JSON.parse(localStorage.getItem("elryan_cart")) || [];
    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (localCart.length === 0) {
      cartContainer.innerHTML = "<p class='empty-cart'>Your cart is empty.</p>";
      return;
    }

    let totalPrice = 0;

    for (const item of localCart) {
      const itemTotal = item.price * item.quantity;
      totalPrice += itemTotal;

      const cartHTML = `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}">
          <div class="cart-item-details">
            <p class="cart-item-title">${item.title}</p>
            <p class="cart-item-qty">Quantity: ${item.quantity}</p>
            <p class="cart-item-price">${itemTotal.toLocaleString()} IQD</p>
          </div>
        </div>
      `;
      cartContainer.innerHTML += cartHTML;
    }

    cartContainer.innerHTML += `<div class="cart-total">Total: ${totalPrice.toLocaleString()} IQD</div>`;
  } catch (error) {
    console.error("Error displaying cart:", error);
  }
}

// Call fetchCart when page loads
fetchCart();

// Event listener for "Add to Cart" buttons
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart-btn")) {
    const productId = e.target.getAttribute("data-id");
    const productTitle = e.target.getAttribute("data-title");
    const productPrice = e.target.getAttribute("data-price");
    const productImage = e.target.getAttribute("data-image");

    // Get current cart from localStorage
    let localCart = JSON.parse(localStorage.getItem("elryan_cart")) || [];

    // Check if item already exists
    const existingItem = localCart.find((item) => item.productId === productId);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      localCart.push({
        productId: productId,
        title: productTitle,
        price: parseFloat(productPrice.replace(/,/g, "")), // Handle 1,300,000 IQD as number
        image: productImage,
        quantity: 1,
      });
    }

    // Save back to localStorage
    localStorage.setItem("elryan_cart", JSON.stringify(localCart));

    // Update UI immediately
    fetchCart();

    // Feedback to user
    alert(`${productTitle} has been added to your cart!`);
  }
});
