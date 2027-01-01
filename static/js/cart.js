
const cartBtn = document.querySelectorAll('.add-to-cart');

// ADD TO CART
cartBtn.forEach(button => {
    button.addEventListener("click", () => {
        const productCard = button.closest('.product');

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


// DISPLAY CART
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartContainer = document.querySelector("#cart-items");

    if (!cartContainer) return;

    // SELECT CART BUTTONS
    const clearCart = document.querySelector("#clear-cart");
    const whatsappCheckout = document.querySelector("#whatsapp-checkout");

    cartContainer.innerHTML = "";

    // CHECK IF CART IS EMPTY
    if (cart.length === 0) {
        cartContainer.innerHTML = "Your cart is empty";

        clearCart.style.display = "none";
        whatsappCheckout.style.display = "none";

        return;
    }

    // SHOW BUTTONS WHEN CART HAS PRODUCTS
    clearCart.style.display = "inline-block";
    whatsappCheckout.style.display = "inline-block";

    let grandTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;

        cartContainer.innerHTML += `
            <p>Product: ${item.name}</p>
            <p>Size: ${item.size}</p>
            <p>Price: ₦${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Item Total: ₦${itemTotal}</p>

            <button class="remove-item" type="button">Remove</button>
        `;

        grandTotal += itemTotal;
    });

    cartContainer.innerHTML += `
        <p>Total Price: ₦${grandTotal}</p>
    `;

    // REMOVE ITEM
    const removeButtons = document.querySelectorAll(".remove-item");

    removeButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();
        });
    });
}


// CLEAR CART
const clearCart = document.querySelector("#clear-cart");

if (clearCart) {
    clearCart.addEventListener("click", () => {
        localStorage.removeItem("cart");
        displayCart();
    });
}


// WHATSAPP CHECKOUT
const whatsappBtn = document.querySelector("#whatsapp-checkout");

if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        if (cart.length === 0) {
            return;
        }

        let message = "Hello, I would like to place an order:";
        let grandTotal = 0;

        cart.forEach(item => {
            message += `\n\nProduct: ${item.name}`;
            message += `\nSize: ${item.size}`;
            message += `\nPrice: ₦${item.price}`;
            message += `\nQuantity: ${item.quantity}`;

            const itemTotal = item.price * item.quantity;

            message += `\nItem Total: ₦${itemTotal}`;
            message += `\n`;

            grandTotal += itemTotal;
        });

        message += `\nGrand Total: ₦${grandTotal}`;

        const encodedMessage = encodeURIComponent(message);

        const whatsappURL = `https://wa.me/2348149149027?text=${encodedMessage}`;

        window.open(whatsappURL, "_blank");
    });
}


// INITIAL DISPLAY
displayCart();
