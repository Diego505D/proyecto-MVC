function showProducts() {
    const container = document.getElementById("products");

    products.forEach(product => {
        const productElement = document.createElement("div");

        productElement.innerHTML = `
            <h3>${product.name}</h3>
            <p>Categoría: ${product.category}</p>
            <p>Precio: $${product.price.toLocaleString()}</p>
        `;

        container.appendChild(productElement);
    });
}