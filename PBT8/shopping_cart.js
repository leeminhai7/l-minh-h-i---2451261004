function createCart() {
    let items = [];
    let discount = 0;
    let shippingDiscount = 0;

    return {
        addItem(product, quantity = 1) {
            const existing = items.find(i => i.id === product.id);

            if (existing) {
                existing.quantity += quantity;
            } else {
                items.push({ ...product, quantity });
            }
        },

        removeItem(productId) {
            items = items.filter(i => i.id !== productId);
        },

        updateQuantity(productId, newQuantity) {
            const item = items.find(i => i.id === productId);

            if (item) {
                item.quantity = newQuantity;
            }
        },

        getTotal() {
            const subtotal = items.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );

            return subtotal - subtotal * discount - shippingDiscount;
        },

        applyDiscount(code) {
            if (code === "SALE10") discount = 0.1;
            else if (code === "SALE20") discount = 0.2;
            else if (code === "FREESHIP") shippingDiscount = 30000;
        },

        printCart() {
            console.table(
                items.map(item => ({
                    "Sản phẩm": item.name,
                    "SL": item.quantity,
                    "Đơn giá": item.price.toLocaleString() + "đ",
                    "Tổng": (item.price * item.quantity).toLocaleString() + "đ"
                }))
            );

            console.log(
                "Tổng cộng:",
                this.getTotal().toLocaleString() + "đ"
            );
        },

        getItemCount() {
            return items.reduce((sum, item) => sum + item.quantity, 0);
        },

        clearCart() {
            items = [];
            discount = 0;
            shippingDiscount = 0;
        }
    };
}

// TEST
const cart = createCart();

cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);
cart.addItem({ id: 3, name: "AirPods Pro", price: 6990000 }, 2);
cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);

cart.printCart();

cart.applyDiscount("SALE10");
cart.printCart();

console.log("Số SP:", cart.getItemCount());

cart.removeItem(3);

console.log("Sau xóa:", cart.getItemCount());