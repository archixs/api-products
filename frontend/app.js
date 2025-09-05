document.addEventListener('DOMContentLoaded', function () {
    const apiUrl = 'http://127.0.0.1:8000/api/products';  // Pievieno savu Laravel API URL
    const productList = document.getElementById('productList');
    const productName = document.getElementById('productName');
    const productDescription = document.getElementById('productDescription');
    const productPrice = document.getElementById('productPrice');
    const productStatus = document.getElementById('productStatus');
    const saveButton = document.getElementById('saveButton');

    // Function to fetch and display products
    function fetchProducts() {
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                productList.innerHTML = '';  // Clear the list
                data.forEach(product => {
                    const productItem = document.createElement('div');
                    productItem.classList.add('product-item');
                    productItem.innerHTML = `
                        <strong>${product.name}</strong><br>
                        Description: ${product.description}<br>
                        Price: $${product.price}<br>
                        Status: ${product.status}<br>
                        <button onclick="editProduct(${product.id})">Edit</button>
                        <button onclick="deleteProduct(${product.id})">Delete</button>
                    `;
                    productList.appendChild(productItem);
                });
            })
            .catch(error => console.error('Error fetching products:', error));
    }

    // Fetch products when the page loads
    fetchProducts();

    // Function to save or update a product
    saveButton.addEventListener('click', function () {
        const productData = {
            name: productName.value,
            description: productDescription.value,
            price: productPrice.value,
            status: productStatus.value,
        };

        // If we have an ID, it's an update, else it's a create
        const productId = saveButton.dataset.productId;

        if (productId) {
            // Update product
            fetch(`${apiUrl}/${productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            })
            .then(response => response.json())
            .then(() => {
                fetchProducts();  // Refresh the list
                resetForm();  // Clear the form
            })
            .catch(error => console.error('Error updating product:', error));
        } else {
            // Create new product
            fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            })
            .then(response => response.json())
            .then(() => {
                fetchProducts();  // Refresh the list
                resetForm();  // Clear the form
            })
            .catch(error => console.error('Error creating product:', error));
        }
    });

    // Function to edit a product
    window.editProduct = function (id) {
        fetch(`${apiUrl}/${id}`)
            .then(response => response.json())
            .then(product => {
                productName.value = product.name;
                productDescription.value = product.description;
                productPrice.value = product.price;
                productStatus.value = product.status;
                saveButton.dataset.productId = product.id;  // Save product ID in the button
                saveButton.textContent = 'Update Product';  // Change button text
            })
            .catch(error => console.error('Error fetching product for editing:', error));
    };

    // Function to delete a product
    window.deleteProduct = function (id) {
        if (confirm('Are you sure you want to delete this product?')) {
            fetch(`${apiUrl}/${id}`, {
                method: 'DELETE',
            })
            .then(() => {
                fetchProducts();  // Refresh the list
            })
            .catch(error => console.error('Error deleting product:', error));
        }
    };

    // Reset form after save
    function resetForm() {
        productName.value = '';
        productDescription.value = '';
        productPrice.value = '';
        productStatus.value = 'available';
        saveButton.removeAttribute('data-product-id');
        saveButton.textContent = 'Save Product';
    }
});
