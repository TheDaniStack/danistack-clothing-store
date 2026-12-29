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

    });
});