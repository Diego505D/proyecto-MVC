function showProducts() {
    const container = document.getElementById("products");

    container.innerHTML = "";

    products.forEach(product => {
        const productElement = document.createElement("div");

        productElement.innerHTML = `
            <h3>${product.name}</h3>
            <p>Categoría: ${product.category}</p>
            <p>Precio: $${product.price.toLocaleString()}</p>
            <button onclick="deleteProduct(${product.id})">
                Eliminar
            </button>
        `;

        container.appendChild(productElement);
    });
}

function deleteProduct(id) {
    const index = products.findIndex(product => product.id === id);

    if (index !== -1) {
        products.splice(index, 1);
        showProducts();
    }
}

showProducts();