document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".product");

    function filterCards() {
        const value = searchInput.value.trim().toLowerCase();

        cards.forEach(product => {
            const titleElement = product.querySelector("p");
            if (!titleElement) return;

            const title = titleElement.textContent.toLowerCase();

            if (title.includes(value) || value === "") {
                product.style.display = "";
            } else {
                product.style.display = "none";
            }
        });
    }
    searchInput.addEventListener("input", filterCards);

});