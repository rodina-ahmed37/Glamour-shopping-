const prices = JSON.parse(localStorage.getItem("glamour_prices")) || {};

document.querySelectorAll(".product").forEach(card => {
  const name = card.querySelector(".productname")?.textContent.trim();
  if (!name) return;
  if (prices[name] !== undefined) {
    card.querySelector(".price").textContent =
      Number(prices[name]).toLocaleString() + " EGP";
  }
});
    function save() {
      const name = document.getElementById("productName").value.trim();
      const price = Number(document.getElementById("newPrice").value);
      if (!name || !price || price <= 0) {
        document.getElementById("error").textContent = " enter the product name correctly";
        return;
      }
      const prices = JSON.parse(localStorage.getItem("glamour_prices")) || {};
      prices[name] = price;
      localStorage.setItem("glamour_prices", JSON.stringify(prices));
      document.getElementById("error").textContent = "save" + name + " with price" + price + " EGP";
    }
