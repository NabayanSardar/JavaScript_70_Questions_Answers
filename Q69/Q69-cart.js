let cart = [];

export function addToCart(product) {
    cart.push(product);
}

export function removeFromCart(id) {
    cart = cart.filter(function(product) {
        return product.id !== id;
    });
}

export function getTotal() {
    let total = 0;

    cart.forEach(function(product) {
        total += product.price;
    });

    return total;
}