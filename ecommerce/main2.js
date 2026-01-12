async function fetchCart() {
  try {
    // Get cart items from localStorage
    const localCart = JSON.parse(localStorage.getItem("elryan_cart")) || [];

    // Get cart container
    const cartContainer = document.getElementById("cart-items");

    // Clear the container (removes current API/mock contents)
    cartContainer.innerHTML = "";

    if (localCart.length === 0) {
      cartContainer.innerHTML = "<p class='empty-cart'>Your cart is empty.</p>";
      return;
    }

    let totalPrice = 0;

    // Loop through local cart items
    for (let i = 0; i < localCart.length; i++) {
      const item = localCart[i];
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
          <button class="remove-item-btn" data-id="${
            item.productId
          }">Remove</button>
        </div>
      `;

      cartContainer.innerHTML += cartHTML;
    }

    // Add total
    cartContainer.innerHTML += `
      <div class="cart-total">
        Total: ${totalPrice.toLocaleString()} IQD
      </div>
    `;

    // Add Clear Cart Button
    cartContainer.innerHTML += `
      <button id="clear-cart-btn" class="clear-cart">Clear Entire Cart</button>
    `;
  } catch (error) {
    console.error("Error displaying cart:", error);
  }
}

// Event listener for removal and clearing
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("remove-item-btn")) {
    const productId = e.target.getAttribute("data-id");
    let localCart = JSON.parse(localStorage.getItem("elryan_cart")) || [];
    localCart = localCart.filter((item) => item.productId !== productId);
    localStorage.setItem("elryan_cart", JSON.stringify(localCart));
    fetchCart();
  }

  if (e.target.id === "clear-cart-btn") {
    if (confirm("Are you sure you want to clear the entire cart?")) {
      localStorage.removeItem("elryan_cart");
      fetchCart();
    }
  }
});

// Initial run
fetchCart();
