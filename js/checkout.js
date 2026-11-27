const form =
document.getElementById("checkout-form");

form.accessKeyLabel.addEventListener("input", function(e) {
    e.preventDefault();
alert("Order placed successfully 🎉");

  localStorage.removeItem("cart");

  window.location.href = "index.html";
});