const cartBtn = document.querySelectorAll('.add-to-cart');

cartBtn.forEach(button => {
    button.addEventListener("click", () => {

        // Get the product container
        const productCard = button.closest('.product');

        // Get product information
        const productId = productCard.dataset.productId;

        const productName = productCard.querySelector('.product-name').textContent;

        const productPrice = Number(
            productCard.querySelector('.product-price').dataset.price
        );

        const productSize = productCard.querySelector('select[name="size"]').value;

        const productQuantity = Number(
            productCard.querySelector('input[name="quantity"]').value
        );

        const cartItem = {
            id: productId,
            name: productName,
            price: productPrice,
            size: productSize,
            quantity: productQuantity
        };

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(item =>
            item.id === cartItem.id && item.size === cartItem.size
        );

        if (existingItem) {
            existingItem.quantity += productQuantity;
        } else {
            cart.push(cartItem);
        }
        
        localStorage.setItem("cart", JSON.stringify(cart));

    });
});

function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartContainer = document.querySelector("#cart-items")

    if (cart.length === 0) {
        cartContainer.innerHTML = "Your cart is empty";
        return 
    }

    let grandTotal = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity
        
        cartContainer.innerHTML += `
            <p>Product: ${item.name}</p>
            <p>Size: ${item.size}</p>
            <p>Price: ${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Item Total: ${itemTotal}</p>
        `;

        grandTotal += itemTotal;
    })

    cartContainer.innerHTML += `
        <p>Total Price: ${grandTotal}</p>
    `;
    
}

displayCart();