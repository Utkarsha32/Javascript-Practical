 let total = 0;

    function addToCart(productName, price) {
      const cartItems = document.getElementById("cart-items");
      const newItem = document.createElement("li");
      newItem.textContent = `${productName} - ₹${price}`;
      cartItems.appendChild(newItem);

      total += price;
      document.getElementById("total").textContent = total;
    }
