let cart = [];
const cartList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const item = button.dataset.item;
    const price = parseFloat(button.dataset.price);

    cart.push({ item, price });
    updateCart();
  });
});

function updateCart() {
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(entry => {
    total += entry.price;

    const li = document.createElement("li");
    li.textContent = `${entry.item} - $${entry.price.toFixed(2)}`;
    cartList.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
}